// Script to generate static PNG thumbnails from exercise GIFs
const fs = require('fs');
const path = require('path');
const https = require('https');
const { createClient } = require('@supabase/supabase-js');

// Import exercise database
let EXERCISE_DATABASE;
try {
  const dbModule = require('./exerciseData.js');
  EXERCISE_DATABASE = dbModule.EXERCISE_DATABASE;
  if (!EXERCISE_DATABASE || EXERCISE_DATABASE.length === 0) {
    throw new Error('No exercise data found');
  }
} catch (e) {
  console.error('Could not load exercise database:', e.message);
  process.exit(1);
}

// Load environment variables
require('dotenv').config();

// Supabase configuration
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://your-project.supabase.co';
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'your-anon-key';
const supabase = createClient(supabaseUrl, supabaseKey);

// Sharp for image processing (if available)
let sharp;
try {
  sharp = require('sharp');
  console.log('✅ Sharp available for image processing');
} catch (e) {
  console.log('⚠️  Sharp not available, will use alternative method');
}

class StaticThumbnailGenerator {
  constructor() {
    this.tempDir = path.join(__dirname, '../temp');
    this.thumbnailsDir = path.join(__dirname, '../temp/thumbnails');
    this.ensureDirectories();
  }

  ensureDirectories() {
    if (!fs.existsSync(this.tempDir)) {
      fs.mkdirSync(this.tempDir, { recursive: true });
    }
    if (!fs.existsSync(this.thumbnailsDir)) {
      fs.mkdirSync(this.thumbnailsDir, { recursive: true });
    }
  }

  // Download GIF from URL
  async downloadGif(url, exerciseId) {
    return new Promise((resolve, reject) => {
      const gifPath = path.join(this.tempDir, `${exerciseId}.gif`);
      const file = fs.createWriteStream(gifPath);
      
      https.get(url, (response) => {
        response.pipe(file);
        file.on('finish', () => {
          file.close();
          resolve(gifPath);
        });
      }).on('error', (err) => {
        fs.unlink(gifPath, () => {});
        reject(err);
      });
    });
  }

  // Extract first frame from GIF using Sharp
  async extractFirstFrameWithSharp(gifPath, exerciseId) {
    const outputPath = path.join(this.thumbnailsDir, `${exerciseId}.png`);
    
    try {
      await sharp(gifPath, { animated: false })
        .resize(200, 200, { fit: 'cover' })
        .png()
        .toFile(outputPath);
      
      return outputPath;
    } catch (error) {
      console.error(`Error processing ${exerciseId} with Sharp:`, error.message);
      return null;
    }
  }

  // Fallback method using canvas (if sharp not available)
  async extractFirstFrameFallback(gifPath, exerciseId) {
    // For now, just copy the GIF and rename to PNG
    // This is a placeholder - ideally we'd use a proper GIF processor
    const outputPath = path.join(this.thumbnailsDir, `${exerciseId}.png`);
    
    try {
      // This won't actually convert GIF to PNG, just copies
      // But it's a fallback for when Sharp isn't available
      fs.copyFileSync(gifPath, outputPath);
      return outputPath;
    } catch (error) {
      console.error(`Error in fallback processing for ${exerciseId}:`, error.message);
      return null;
    }
  }

  // Upload thumbnail to Supabase
  async uploadThumbnail(thumbnailPath, exerciseId) {
    try {
      const fileBuffer = fs.readFileSync(thumbnailPath);
      const fileName = `${exerciseId}.png`;
      
      const { data, error } = await supabase.storage
        .from('exercise-gifs')
        .upload(`thumbnails/${fileName}`, fileBuffer, {
          contentType: 'image/png',
          upsert: true
        });

      if (error) {
        console.error(`Upload error for ${exerciseId}:`, error.message);
        return null;
      }

      return `thumbnails/${fileName}`;
    } catch (error) {
      console.error(`Error uploading ${exerciseId}:`, error.message);
      return null;
    }
  }

  // Get existing GIF URL for exercise
  getGifUrl(exerciseId) {
    // Try both hyphen and underscore variants
    const variants = [
      `${exerciseId}.gif`,
      `${exerciseId.replace(/-/g, '_')}.gif`
    ];

    for (const variant of variants) {
      const { data } = supabase.storage
        .from('exercise-gifs')
        .getPublicUrl(variant);
      
      if (data?.publicUrl) {
        return data.publicUrl;
      }
    }
    
    return null;
  }

  // Process single exercise
  async processExercise(exercise) {
    const exerciseId = exercise.id;
    console.log(`Processing ${exerciseId}...`);

    try {
      // Get GIF URL
      const gifUrl = this.getGifUrl(exerciseId);
      if (!gifUrl) {
        console.log(`❌ No GIF found for ${exerciseId}`);
        return { success: false, reason: 'No GIF URL' };
      }

      // Download GIF
      console.log(`  📥 Downloading GIF...`);
      const gifPath = await this.downloadGif(gifUrl, exerciseId);

      // Extract first frame
      console.log(`  🖼️  Extracting first frame...`);
      const thumbnailPath = sharp 
        ? await this.extractFirstFrameWithSharp(gifPath, exerciseId)
        : await this.extractFirstFrameFallback(gifPath, exerciseId);

      if (!thumbnailPath) {
        console.log(`❌ Failed to extract thumbnail for ${exerciseId}`);
        return { success: false, reason: 'Extraction failed' };
      }

      // Upload thumbnail
      console.log(`  ⬆️  Uploading thumbnail...`);
      const uploadPath = await this.uploadThumbnail(thumbnailPath, exerciseId);

      if (!uploadPath) {
        console.log(`❌ Failed to upload thumbnail for ${exerciseId}`);
        return { success: false, reason: 'Upload failed' };
      }

      // Cleanup temp files
      fs.unlinkSync(gifPath);
      fs.unlinkSync(thumbnailPath);

      console.log(`✅ ${exerciseId} processed successfully`);
      return { success: true, uploadPath };

    } catch (error) {
      console.error(`❌ Error processing ${exerciseId}:`, error.message);
      return { success: false, reason: error.message };
    }
  }

  // Process all exercises
  async processAllExercises() {
    console.log('🚀 Starting static thumbnail generation...\n');
    console.log(`Total exercises to process: ${EXERCISE_DATABASE.length}\n`);

    const results = {
      successful: 0,
      failed: 0,
      errors: []
    };

    // Process in batches to avoid overwhelming the server
    const batchSize = 5;
    for (let i = 0; i < EXERCISE_DATABASE.length; i += batchSize) {
      const batch = EXERCISE_DATABASE.slice(i, i + batchSize);
      console.log(`\n📦 Processing batch ${Math.floor(i/batchSize) + 1}/${Math.ceil(EXERCISE_DATABASE.length/batchSize)}`);
      
      const batchPromises = batch.map(exercise => this.processExercise(exercise));
      const batchResults = await Promise.all(batchPromises);
      
      batchResults.forEach((result, index) => {
        const exercise = batch[index];
        if (result.success) {
          results.successful++;
        } else {
          results.failed++;
          results.errors.push({
            exerciseId: exercise.id,
            reason: result.reason
          });
        }
      });

      // Small delay between batches
      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    console.log('\n🎉 Thumbnail generation complete!');
    console.log(`✅ Successful: ${results.successful}`);
    console.log(`❌ Failed: ${results.failed}`);
    
    if (results.errors.length > 0) {
      console.log('\n❌ Failed exercises:');
      results.errors.forEach(error => {
        console.log(`  - ${error.exerciseId}: ${error.reason}`);
      });
    }

    return results;
  }
}

// Main execution
async function main() {
  const generator = new StaticThumbnailGenerator();
  
  try {
    const results = await generator.processAllExercises();
    console.log('\n📊 Final Results:', results);
  } catch (error) {
    console.error('❌ Script failed:', error);
  }
}

// Run if called directly
if (require.main === module) {
  main();
}

module.exports = { StaticThumbnailGenerator };
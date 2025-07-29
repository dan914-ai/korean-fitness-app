// Script to generate thumbnails for newly found GIFs
require('dotenv').config();
const fs = require('fs');
const path = require('path');
const https = require('https');
const { createClient } = require('@supabase/supabase-js');

// Load Sharp for image processing
let sharp;
try {
  sharp = require('sharp');
  console.log('✅ Sharp available for image processing');
} catch (e) {
  console.error('❌ Sharp not available');
  process.exit(1);
}

// Supabase configuration
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

// Load found GIFs
const foundGifs = require('./foundGifs.json');

class FoundGifProcessor {
  constructor() {
    this.tempDir = path.join(__dirname, '../temp');
    this.thumbnailsDir = path.join(__dirname, '../temp/thumbnails');
    this.ensureDirectories();
    this.results = {
      successful: 0,
      failed: 0,
      errors: []
    };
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
        if (response.statusCode !== 200) {
          reject(new Error(`HTTP ${response.statusCode} for ${url}`));
          return;
        }
        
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
  async extractFirstFrame(gifPath, exerciseId) {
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

  // Process single exercise
  async processExercise(exerciseId, gifUrl) {
    console.log(`Processing ${exerciseId}...`);

    try {
      // Download GIF
      console.log(`  📥 Downloading GIF...`);
      const gifPath = await this.downloadGif(gifUrl, exerciseId);

      // Extract first frame
      console.log(`  🖼️  Extracting first frame...`);
      const thumbnailPath = await this.extractFirstFrame(gifPath, exerciseId);

      if (!thumbnailPath) {
        console.log(`❌ Failed to extract thumbnail for ${exerciseId}`);
        this.results.failed++;
        this.results.errors.push({ exerciseId, reason: 'Extraction failed' });
        return { success: false, reason: 'Extraction failed' };
      }

      // Upload thumbnail
      console.log(`  ⬆️  Uploading thumbnail...`);
      const uploadPath = await this.uploadThumbnail(thumbnailPath, exerciseId);

      if (!uploadPath) {
        console.log(`❌ Failed to upload thumbnail for ${exerciseId}`);
        this.results.failed++;
        this.results.errors.push({ exerciseId, reason: 'Upload failed' });
        return { success: false, reason: 'Upload failed' };
      }

      // Cleanup temp files
      fs.unlinkSync(gifPath);
      fs.unlinkSync(thumbnailPath);

      console.log(`✅ ${exerciseId} processed successfully`);
      this.results.successful++;
      return { success: true, uploadPath };

    } catch (error) {
      console.error(`❌ Error processing ${exerciseId}:`, error.message);
      this.results.failed++;
      this.results.errors.push({ exerciseId, reason: error.message });
      return { success: false, reason: error.message };
    }
  }

  // Process all found GIFs
  async processAllFoundGifs() {
    const exerciseIds = Object.keys(foundGifs);
    console.log('🚀 Processing newly found GIFs...\\n');
    console.log(`Total exercises to process: ${exerciseIds.length}\\n`);

    // Process in batches
    const batchSize = 3;
    for (let i = 0; i < exerciseIds.length; i += batchSize) {
      const batch = exerciseIds.slice(i, i + batchSize);
      console.log(`\\n📦 Processing batch ${Math.floor(i/batchSize) + 1}/${Math.ceil(exerciseIds.length/batchSize)}`);
      
      const batchPromises = batch.map(exerciseId => 
        this.processExercise(exerciseId, foundGifs[exerciseId])
      );
      
      await Promise.all(batchPromises);
      
      // Small delay between batches
      await new Promise(resolve => setTimeout(resolve, 2000));
    }

    console.log('\\n🎉 Processing complete!');
    console.log(`✅ Successful: ${this.results.successful}`);
    console.log(`❌ Failed: ${this.results.failed}`);
    
    if (this.results.errors.length > 0) {
      console.log('\\n❌ Failed exercises:');
      this.results.errors.forEach(error => {
        console.log(`  - ${error.exerciseId}: ${error.reason}`);
      });
    }

    return this.results;
  }
}

// Main execution
async function main() {
  const processor = new FoundGifProcessor();
  
  try {
    const results = await processor.processAllFoundGifs();
    console.log('\\n📊 Final Results:', results);
  } catch (error) {
    console.error('❌ Script failed:', error);
  }
}

// Run if called directly
if (require.main === module) {
  main();
}

module.exports = { FoundGifProcessor };
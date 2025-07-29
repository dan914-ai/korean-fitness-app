// Script to find GIFs for missing exercises using various naming patterns
require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');
const https = require('https');

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

// Load missing exercises
const missingThumbnails = require('./missingThumbnails.json');

class MissingGifFinder {
  constructor() {
    this.baseUrl = `${supabaseUrl}/storage/v1/object/public/exercise-gifs/`;
    this.foundGifs = {};
    this.stillMissing = [];
  }

  // Generate possible filename variations for an exercise ID
  generateFilenameVariations(exerciseId) {
    const variations = [
      // Original patterns
      `${exerciseId}.gif`,
      `${exerciseId.replace(/-/g, '_')}.gif`,
      
      // Underscore variations
      `${exerciseId.replace(/-/g, '')}.gif`,
      `${exerciseId.toLowerCase()}.gif`,
      `${exerciseId.toUpperCase()}.gif`,
      
      // Common naming patterns
      `${exerciseId.replace(/_/g, '-')}.gif`,
      `${exerciseId.replace(/[_-]/g, '')}.gif`,
      
      // Alternative spellings for common exercises
      ...(exerciseId.includes('deadlift') ? [`${exerciseId.replace('deadlift', 'dl')}.gif`] : []),
      ...(exerciseId.includes('squat') ? [`${exerciseId.replace('squat', 'sq')}.gif`] : []),
      ...(exerciseId.includes('press') ? [`${exerciseId.replace('press', 'pr')}.gif`] : []),
      ...(exerciseId.includes('curl') ? [`${exerciseId.replace('curl', 'cr')}.gif`] : []),
      
      // Handle compound words
      ...(exerciseId.includes('pushup') ? [`${exerciseId.replace('pushup', 'push-up')}.gif`] : []),
      ...(exerciseId.includes('push-up') ? [`${exerciseId.replace('push-up', 'pushup')}.gif`] : []),
      ...(exerciseId.includes('pullup') ? [`${exerciseId.replace('pullup', 'pull-up')}.gif`] : []),
      ...(exerciseId.includes('pull-up') ? [`${exerciseId.replace('pull-up', 'pullup')}.gif`] : []),
    ];

    // Remove duplicates
    return [...new Set(variations)];
  }

  // Test if URL exists
  async urlExists(url) {
    return new Promise((resolve) => {
      const request = https.get(url, (res) => {
        resolve(res.statusCode === 200);
      });
      request.on('error', () => resolve(false));
      request.setTimeout(5000, () => {
        request.destroy();
        resolve(false);
      });
    });
  }

  // Find GIF for a specific exercise
  async findGifForExercise(exercise) {
    const exerciseId = exercise.id;
    const variations = this.generateFilenameVariations(exerciseId);
    
    console.log(`🔍 Searching for: ${exerciseId} (${exercise.name})`);
    
    for (const filename of variations) {
      const url = this.baseUrl + filename;
      const exists = await this.urlExists(url);
      
      if (exists) {
        console.log(`  ✅ Found: ${filename}`);
        this.foundGifs[exerciseId] = url;
        return url;
      }
    }
    
    console.log(`  ❌ Not found: ${exerciseId}`);
    this.stillMissing.push(exercise);
    return null;
  }

  // Process all missing exercises
  async processAllMissingExercises() {
    console.log(`🚀 Searching for ${missingThumbnails.length} missing GIFs...\n`);
    
    // Process in smaller batches to avoid overwhelming the server
    const batchSize = 5;
    for (let i = 0; i < missingThumbnails.length; i += batchSize) {
      const batch = missingThumbnails.slice(i, i + batchSize);
      const batchNum = Math.floor(i / batchSize) + 1;
      const totalBatches = Math.ceil(missingThumbnails.length / batchSize);
      
      console.log(`📦 Batch ${batchNum}/${totalBatches}`);
      
      // Process batch concurrently
      await Promise.all(batch.map(exercise => this.findGifForExercise(exercise)));
      
      // Small delay between batches
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
    
    console.log('\n🎉 Search complete!');
    console.log(`✅ Found GIFs: ${Object.keys(this.foundGifs).length}`);
    console.log(`❌ Still missing: ${this.stillMissing.length}`);
    
    return {
      found: this.foundGifs,
      stillMissing: this.stillMissing
    };
  }

  // Save results
  saveResults(results) {
    const fs = require('fs');
    const path = require('path');
    
    // Save found GIFs mapping
    const foundPath = path.join(__dirname, 'foundGifs.json');
    fs.writeFileSync(foundPath, JSON.stringify(results.found, null, 2));
    console.log(`💾 Saved found GIFs to: ${foundPath}`);
    
    // Save still missing exercises
    const stillMissingPath = path.join(__dirname, 'stillMissingGifs.json');
    fs.writeFileSync(stillMissingPath, JSON.stringify(results.stillMissing, null, 2));
    console.log(`💾 Saved still missing to: ${stillMissingPath}`);
    
    return results;
  }
}

// Main execution
async function main() {
  const finder = new MissingGifFinder();
  
  try {
    const results = await finder.processAllMissingExercises();
    finder.saveResults(results);
    
    console.log('\n📊 Summary:');
    console.log(`- Original missing: ${missingThumbnails.length}`);
    console.log(`- Found with alternative names: ${Object.keys(results.found).length}`);
    console.log(`- Still missing: ${results.stillMissing.length}`);
    console.log(`- Recovery rate: ${((Object.keys(results.found).length / missingThumbnails.length) * 100).toFixed(1)}%`);
    
    if (Object.keys(results.found).length > 0) {
      console.log('\n✨ Next step: Run thumbnail generation for newly found exercises');
    }
    
  } catch (error) {
    console.error('❌ Search failed:', error);
  }
}

// Run if called directly
if (require.main === module) {
  main();
}

module.exports = { MissingGifFinder };
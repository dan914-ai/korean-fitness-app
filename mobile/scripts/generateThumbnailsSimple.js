// Simple script to generate static thumbnails using HTML5 Canvas approach
const fs = require('fs');
const path = require('path');
const https = require('https');
const { createClient } = require('@supabase/supabase-js');

// Load environment variables
require('dotenv').config();

// Import exercise database  
let EXERCISE_DATABASE;
try {
  const dbModule = require('../src/data/exerciseDatabase');
  EXERCISE_DATABASE = dbModule.EXERCISE_DATABASE || dbModule.default;
} catch (e) {
  console.error('Could not load exercise database:', e.message);
  process.exit(1);
}

// Supabase configuration
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Missing Supabase environment variables');
  console.error('Please add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

console.log('🎯 Simple Static Thumbnail Generator');
console.log('=====================================\n');

// Simple approach: Create a mapping file for thumbnails
class ThumbnailMappingGenerator {
  constructor() {
    this.thumbnailMapping = {};
    this.processedCount = 0;
    this.failedCount = 0;
  }

  // Get GIF URL from Supabase
  getGifUrl(exerciseId) {
    const baseUrl = `${supabaseUrl}/storage/v1/object/public/exercise-gifs/`;
    
    // Try both variants
    const variants = [
      `${exerciseId}.gif`,
      `${exerciseId.replace(/-/g, '_')}.gif`
    ];

    return variants.map(variant => baseUrl + variant);
  }

  // Test if URL exists
  async urlExists(url) {
    return new Promise((resolve) => {
      https.get(url, (res) => {
        resolve(res.statusCode === 200);
      }).on('error', () => {
        resolve(false);
      });
    });
  }

  // Process single exercise
  async processExercise(exercise) {
    const exerciseId = exercise.id;
    const gifUrls = this.getGifUrl(exerciseId);
    
    // Test which URL works
    for (const url of gifUrls) {
      const exists = await this.urlExists(url);
      if (exists) {
        // For now, we'll use the same GIF URL but mark it for thumbnail conversion
        // In a real implementation, this would be converted to PNG
        this.thumbnailMapping[exerciseId] = {
          originalGif: url,
          thumbnailUrl: url, // Temporary: same as GIF
          needsConversion: true,
          koreanName: exercise.name.korean,
          muscleGroup: exercise.category
        };
        this.processedCount++;
        console.log(`✅ ${exerciseId}: ${exercise.name.korean}`);
        return true;
      }
    }
    
    console.log(`❌ ${exerciseId}: No GIF found`);
    this.failedCount++;
    return false;
  }

  // Process all exercises
  async processAllExercises() {
    console.log(`📊 Processing ${EXERCISE_DATABASE.length} exercises...\n`);
    
    // Process in smaller batches
    const batchSize = 10;
    for (let i = 0; i < EXERCISE_DATABASE.length; i += batchSize) {
      const batch = EXERCISE_DATABASE.slice(i, i + batchSize);
      const batchNum = Math.floor(i / batchSize) + 1;
      const totalBatches = Math.ceil(EXERCISE_DATABASE.length / batchSize);
      
      console.log(`\n📦 Batch ${batchNum}/${totalBatches}`);
      
      // Process batch concurrently
      await Promise.all(batch.map(exercise => this.processExercise(exercise)));
      
      // Small delay between batches
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    
    console.log('\n🎉 Processing complete!');
    console.log(`✅ Found GIFs: ${this.processedCount}`);
    console.log(`❌ Missing GIFs: ${this.failedCount}`);
    
    return this.thumbnailMapping;
  }

  // Save mapping to file
  async saveMappingFile(mapping) {
    const outputPath = path.join(__dirname, '../src/data/thumbnailMapping.json');
    
    const mappingData = {
      generatedAt: new Date().toISOString(),
      totalExercises: Object.keys(mapping).length,
      exercises: mapping,
      note: "This file maps exercise IDs to their thumbnail URLs. Currently using GIF URLs - needs conversion to static PNG."
    };
    
    fs.writeFileSync(outputPath, JSON.stringify(mappingData, null, 2));
    console.log(`\n💾 Thumbnail mapping saved to: ${outputPath}`);
    
    return outputPath;
  }
}

// Create updated thumbnail service
function generateThumbnailService(mapping) {
  const serviceContent = `// Updated thumbnail service with actual mappings
import { gifService } from './gif.service';

// Thumbnail mapping data
const THUMBNAIL_MAPPING = ${JSON.stringify(mapping, null, 2)};

class ThumbnailService {
  // Get static thumbnail URL for exercise
  getStaticThumbnailUrl(exerciseId: string): string {
    const mapping = THUMBNAIL_MAPPING[exerciseId];
    if (mapping) {
      // For now, return the GIF URL
      // TODO: Replace with actual PNG thumbnail URL once converted
      return mapping.thumbnailUrl;
    }
    
    // Fallback to gif service
    const gifUrls = gifService.getGifUrlWithFallback(exerciseId);
    return gifUrls[0] || '';
  }

  // Get multiple thumbnail options for fallback
  getThumbnailUrls(exerciseId: string): string[] {
    const staticUrl = this.getStaticThumbnailUrl(exerciseId);
    if (staticUrl) {
      return [staticUrl];
    }
    
    // Fallback to gif service
    return gifService.getGifUrlWithFallback(exerciseId);
  }

  // Check if we have a thumbnail for this exercise
  hasThumbnail(exerciseId: string): boolean {
    return !!THUMBNAIL_MAPPING[exerciseId] || gifService.getGifUrlWithFallback(exerciseId).length > 0;
  }

  // Get appropriate placeholder for exercises without thumbnails
  getPlaceholderIcon(muscleGroup: string): string {
    const iconMap: Record<string, string> = {
      '가슴': 'airline-seat-flat',
      '등': 'rowing',
      '어깨': 'accessibility', 
      '팔': 'fitness-center',
      '다리': 'directions-run',
      '복근': 'pregnant-woman',
      '전신': 'accessibility-new',
      '엉덩이': 'directions-walk',
    };
    return iconMap[muscleGroup] || 'fitness-center';
  }

  // Get thumbnail statistics
  getStats() {
    return {
      totalMapped: Object.keys(THUMBNAIL_MAPPING).length,
      needsConversion: Object.values(THUMBNAIL_MAPPING).filter((m: any) => m.needsConversion).length
    };
  }
}

export const thumbnailService = new ThumbnailService();`;

  const servicePath = path.join(__dirname, '../src/services/thumbnail.service.ts');
  fs.writeFileSync(servicePath, serviceContent);
  console.log(`📝 Updated thumbnail service: ${servicePath}`);
}

// Main execution
async function main() {
  console.log('🚀 Starting thumbnail mapping generation...\n');
  
  const generator = new ThumbnailMappingGenerator();
  
  try {
    // Generate mapping
    const mapping = await generator.processAllExercises();
    
    // Save mapping file
    await generator.saveMappingFile(mapping);
    
    // Generate updated service
    generateThumbnailService(mapping);
    
    console.log('\n✨ Next Steps:');
    console.log('1. The app will now use existing GIF URLs');
    console.log('2. To get true static thumbnails, run a PNG conversion script');
    console.log('3. For now, this provides a working solution with fallbacks');
    
    const stats = generator;
    console.log(`\n📈 Summary:`);
    console.log(`- Exercises with GIFs: ${stats.processedCount}`);
    console.log(`- Missing GIFs: ${stats.failedCount}`);
    console.log(`- Success rate: ${((stats.processedCount / EXERCISE_DATABASE.length) * 100).toFixed(1)}%`);
    
  } catch (error) {
    console.error('❌ Script failed:', error);
  }
}

// Run if called directly
if (require.main === module) {
  main();
}

module.exports = { ThumbnailMappingGenerator };
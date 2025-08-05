const fs = require('fs');
const path = require('path');

console.log('🔧 Updating thumbnail URLs to use proper thumbnail bucket...\n');

// Read the database file
const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
let content = fs.readFileSync(dbPath, 'utf8');

// Count replacements
let replacements = 0;

// Pattern to find supabaseThumbnailUrl pointing to GIF files
const thumbnailGifPattern = /supabaseThumbnailUrl:\s*'https:\/\/nwpyliujuimufkfjolsj\.supabase\.co\/storage\/v1\/object\/public\/exercise-gifs\/([^']+)\.gif'/g;

// Replace with proper thumbnail URL
content = content.replace(thumbnailGifPattern, (match, path) => {
  replacements++;
  // Change from exercise-gifs bucket to exercise-thumbnails bucket and .gif to .jpg
  return `supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/${path}.jpg'`;
});

// Also check for cases where thumbnailUrl might be missing the supabase version
const mediaBlockPattern = /media:\s*\{([^}]+)\}/g;
let mediaReplacements = 0;

content = content.replace(mediaBlockPattern, (match, mediaContent) => {
  // Check if it has supabaseGifUrl but no supabaseThumbnailUrl
  if (mediaContent.includes('supabaseGifUrl') && !mediaContent.includes('supabaseThumbnailUrl')) {
    // Extract the path from supabaseGifUrl
    const gifUrlMatch = mediaContent.match(/supabaseGifUrl:\s*'https:\/\/[^']+\/exercise-gifs\/([^']+)\.gif'/);
    if (gifUrlMatch) {
      const exercisePath = gifUrlMatch[1];
      mediaReplacements++;
      // Add supabaseThumbnailUrl
      return match.replace(
        '},',
        `,\n      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/${exercisePath}.jpg'\n    },`
      );
    }
  }
  return match;
});

// Write the updated content
fs.writeFileSync(dbPath, content, 'utf8');

console.log(`✅ Updated ${replacements} thumbnail URLs from GIF to JPG format`);
console.log(`✅ Added ${mediaReplacements} missing supabaseThumbnailUrl entries`);
console.log('\n📝 Note: The thumbnails need to be uploaded to Supabase storage in the exercise-thumbnails bucket');
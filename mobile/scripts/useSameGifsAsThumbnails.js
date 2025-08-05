const fs = require('fs');
const path = require('path');

console.log('🔧 Updating thumbnails to use the same GIFs...\n');

// Read the database file
const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
let content = fs.readFileSync(dbPath, 'utf8');

// Count replacements
let replacements = 0;

// Pattern to find supabaseThumbnailUrl pointing to non-existent JPG files
const thumbnailJpgPattern = /supabaseThumbnailUrl:\s*'https:\/\/nwpyliujuimufkfjolsj\.supabase\.co\/storage\/v1\/object\/public\/exercise-thumbnails\/([^']+)\.jpg'/g;

// Replace with GIF URL from exercise-gifs bucket
content = content.replace(thumbnailJpgPattern, (match, path) => {
  replacements++;
  // Change back to exercise-gifs bucket and .jpg to .gif
  return `supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/${path}.gif'`;
});

// Write the updated content
fs.writeFileSync(dbPath, content, 'utf8');

console.log(`✅ Updated ${replacements} thumbnail URLs to use GIFs`);
console.log('\n📝 Thumbnails will now load immediately using the same GIF files.');
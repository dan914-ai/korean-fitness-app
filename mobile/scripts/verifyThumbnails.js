const fs = require('fs');
const path = require('path');

// Read the exercise database
const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
const dbContent = fs.readFileSync(dbPath, 'utf8');

console.log('🔍 Verifying thumbnail URLs in exercise database...\n');

// Extract exercises with IDs from mock routines
const mockRoutineIds = ['204', '229', '46', '19', '142', '1', '2', '3', '4', '5', '6'];

console.log('📌 Checking exercises used in mock routines:');
for (const id of mockRoutineIds) {
  const idPattern = new RegExp(`"id":\\s*${id},([\\s\\S]*?)"imageUrl":\\s*"([^"]+)"`, 'm');
  const match = dbContent.match(idPattern);
  
  if (match) {
    const imageUrl = match[2];
    const thumbnailUrl = imageUrl.replace('.gif', '-thumb.jpg');
    
    console.log(`\nID ${id}:`);
    console.log(`  GIF: ${imageUrl}`);
    console.log(`  Thumbnail: ${thumbnailUrl}`);
    
    // Check if it's a valid Supabase URL
    if (imageUrl.includes('supabase.co')) {
      console.log(`  ✅ Valid Supabase URL`);
    } else {
      console.log(`  ❌ Invalid URL`);
    }
  } else {
    console.log(`\nID ${id}: ❌ NOT FOUND in database`);
  }
}

console.log('\n\n📊 Summary:');
console.log('The thumbnail service should convert GIF URLs to thumbnail URLs by replacing .gif with -thumb.jpg');
console.log('Example:');
console.log('  FROM: .../exercise-gifs/pectorals/barbell-bench-press.gif');
console.log('  TO:   .../exercise-gifs/pectorals/barbell-bench-press-thumb.jpg');
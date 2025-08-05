const fs = require('fs');
const path = require('path');

// Read the database file
const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
const content = fs.readFileSync(dbPath, 'utf8');

// Count occurrences of media fields
const supabaseGifUrls = (content.match(/supabaseGifUrl:/g) || []).length;
const supabaseThumbnailUrls = (content.match(/supabaseThumbnailUrl:/g) || []).length;
const totalExercises = (content.match(/id: ['"]/g) || []).length;

console.log('📊 Quick Media Analysis:\n');
console.log(`📁 Total exercises: ${totalExercises}`);
console.log(`🎬 Exercises with supabaseGifUrl: ${supabaseGifUrls}`);
console.log(`🖼️  Exercises with supabaseThumbnailUrl: ${supabaseThumbnailUrls}`);

// Check if URLs are the same (using exercise-gifs bucket for thumbnails)
const thumbnailsUsingGifsBucket = (content.match(/supabaseThumbnailUrl:.*exercise-gifs/g) || []).length;
const thumbnailsUsingThumbsBucket = (content.match(/supabaseThumbnailUrl:.*exercise-thumbnails/g) || []).length;

console.log('\n🔍 Thumbnail URL Analysis:');
console.log(`   Using exercise-gifs bucket: ${thumbnailsUsingGifsBucket}`);
console.log(`   Using exercise-thumbnails bucket: ${thumbnailsUsingThumbsBucket}`);

// Find exercises without media
console.log('\n📋 Coverage:');
console.log(`   Exercises with GIF URLs: ${(supabaseGifUrls / totalExercises * 100).toFixed(1)}%`);
console.log(`   Exercises with Thumbnail URLs: ${(supabaseThumbnailUrls / totalExercises * 100).toFixed(1)}%`);

if (supabaseGifUrls < totalExercises || supabaseThumbnailUrls < totalExercises) {
  console.log(`\n⚠️  ${totalExercises - supabaseGifUrls} exercises missing GIF URLs`);
  console.log(`⚠️  ${totalExercises - supabaseThumbnailUrls} exercises missing Thumbnail URLs`);
}
const fs = require('fs');
const path = require('path');

// Read the database file
const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
const content = fs.readFileSync(dbPath, 'utf8');

// Extract the exercises array
const exercisesMatch = content.match(/export const EXERCISE_DATABASE: ExerciseData\[\] = \[([\s\S]*?)\];/);
if (!exercisesMatch) {
  console.log('❌ Could not find exercises array');
  process.exit(1);
}

// Count exercises with different media configurations
let totalExercises = 0;
let withBothUrls = 0;
let withGifOnly = 0;
let withThumbnailOnly = 0;
let withNeither = 0;
let sameUrlForBoth = 0;

// Parse exercises more carefully - using 'id' field instead of 'exerciseId'
const exercisePattern = /\{[^{}]*id:\s*['"]([^'"]+)['"][^{}]*(?:media:\s*\{([^}]*)\})?[^{}]*\}/g;
let match;

while ((match = exercisePattern.exec(exercisesMatch[1])) !== null) {
  totalExercises++;
  const exerciseId = match[1];
  const mediaContent = match[2] || '';
  
  const hasSupabaseGif = mediaContent.includes('supabaseGifUrl:');
  const hasSupabaseThumbnail = mediaContent.includes('supabaseThumbnailUrl:');
  
  if (hasSupabaseGif && hasSupabaseThumbnail) {
    withBothUrls++;
    
    // Check if they're the same URL
    const gifUrlMatch = mediaContent.match(/supabaseGifUrl:\s*'([^']+)'/);
    const thumbnailUrlMatch = mediaContent.match(/supabaseThumbnailUrl:\s*'([^']+)'/);
    
    if (gifUrlMatch && thumbnailUrlMatch && gifUrlMatch[1] === thumbnailUrlMatch[1]) {
      sameUrlForBoth++;
    }
  } else if (hasSupabaseGif && !hasSupabaseThumbnail) {
    withGifOnly++;
    console.log(`  Missing thumbnail: ${exerciseId}`);
  } else if (!hasSupabaseGif && hasSupabaseThumbnail) {
    withThumbnailOnly++;
    console.log(`  Missing GIF: ${exerciseId}`);
  } else {
    withNeither++;
    console.log(`  Missing both: ${exerciseId}`);
  }
}

console.log('\n📊 Exercise Media Analysis:\n');
console.log(`📁 Total exercises: ${totalExercises}`);
console.log(`✅ With both GIF and thumbnail URLs: ${withBothUrls}`);
console.log(`   └─ Using same URL for both: ${sameUrlForBoth}`);
console.log(`🎬 With GIF URL only: ${withGifOnly}`);
console.log(`🖼️  With thumbnail URL only: ${withThumbnailOnly}`);
console.log(`❌ With neither: ${withNeither}`);

// Analyze URL patterns
console.log('\n🔍 URL Pattern Analysis:');
const gifUrls = content.match(/supabaseGifUrl:\s*'([^']+)'/g) || [];
const thumbnailUrls = content.match(/supabaseThumbnailUrl:\s*'([^']+)'/g) || [];

if (gifUrls.length > 0) {
  const gifBuckets = new Set();
  gifUrls.forEach(url => {
    if (url.includes('exercise-gifs')) gifBuckets.add('exercise-gifs');
    if (url.includes('exercise-thumbnails')) gifBuckets.add('exercise-thumbnails');
  });
  console.log(`GIF URLs use buckets: ${Array.from(gifBuckets).join(', ')}`);
}

if (thumbnailUrls.length > 0) {
  const thumbBuckets = new Set();
  thumbnailUrls.forEach(url => {
    if (url.includes('exercise-gifs')) thumbBuckets.add('exercise-gifs');
    if (url.includes('exercise-thumbnails')) thumbBuckets.add('exercise-thumbnails');
  });
  console.log(`Thumbnail URLs use buckets: ${Array.from(thumbBuckets).join(', ')}`);
}
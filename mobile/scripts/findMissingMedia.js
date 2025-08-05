const fs = require('fs');
const path = require('path');

// Read the database file
const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
const content = fs.readFileSync(dbPath, 'utf8');

// Split by exercise entries
const exercises = content.split(/\},\s*\{/).map((ex, index, arr) => {
  // Add back the braces
  if (index === 0) return ex + '}';
  if (index === arr.length - 1) return '{' + ex;
  return '{' + ex + '}';
});

console.log('🔍 Finding exercises without media URLs...\n');

let missingCount = 0;
exercises.forEach((exerciseText, index) => {
  // Extract ID and name
  const idMatch = exerciseText.match(/id:\s*['"]([^'"]+)['"]/);
  const englishNameMatch = exerciseText.match(/english:\s*['"]([^'"]+)['"]/);
  const koreanNameMatch = exerciseText.match(/korean:\s*['"]([^'"]+)['"]/);
  
  // Check for media URLs
  const hasSupabaseGif = exerciseText.includes('supabaseGifUrl:');
  const hasSupabaseThumbnail = exerciseText.includes('supabaseThumbnailUrl:');
  
  if (!hasSupabaseGif || !hasSupabaseThumbnail) {
    missingCount++;
    const id = idMatch ? idMatch[1] : 'unknown';
    const englishName = englishNameMatch ? englishNameMatch[1] : 'unknown';
    const koreanName = koreanNameMatch ? koreanNameMatch[1] : 'unknown';
    
    console.log(`Exercise #${index + 1}:`);
    console.log(`  ID: ${id}`);
    console.log(`  English: ${englishName}`);
    console.log(`  Korean: ${koreanName}`);
    console.log(`  Missing: ${!hasSupabaseGif ? 'GIF' : ''} ${!hasSupabaseThumbnail ? 'Thumbnail' : ''}`);
    console.log('');
  }
});

console.log(`\n📊 Total exercises missing media: ${missingCount}`);

// Also check for exercises with local gifUrl but no supabase URLs
console.log('\n🔍 Checking for exercises with local gifUrl but no supabase URLs...\n');

let localOnlyCount = 0;
exercises.forEach((exerciseText, index) => {
  const hasLocalGif = exerciseText.includes('gifUrl:') && !exerciseText.includes('supabaseGifUrl:');
  
  if (hasLocalGif) {
    localOnlyCount++;
    const idMatch = exerciseText.match(/id:\s*['"]([^'"]+)['"]/);
    const englishNameMatch = exerciseText.match(/english:\s*['"]([^'"]+)['"]/);
    const localGifMatch = exerciseText.match(/gifUrl:\s*['"]([^'"]+)['"]/);
    
    console.log(`Exercise with local GIF only:`);
    console.log(`  ID: ${idMatch ? idMatch[1] : 'unknown'}`);
    console.log(`  English: ${englishNameMatch ? englishNameMatch[1] : 'unknown'}`);
    console.log(`  Local GIF: ${localGifMatch ? localGifMatch[1] : 'unknown'}`);
    console.log('');
  }
});

if (localOnlyCount === 0) {
  console.log('✅ No exercises found with only local GIF URLs');
}
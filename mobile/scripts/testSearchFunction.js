// Test how the search function will work in the app
const fs = require('fs');
const path = require('path');

// Read the database file
const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
const dbContent = fs.readFileSync(dbPath, 'utf8');

// Extract exercises array (simplified parsing)
const exercisesMatch = dbContent.match(/const EXERCISE_DATABASE: ExerciseData\[\] = (\[[\s\S]*?\]);/);
const exercisesCode = exercisesMatch[1];

// Count exercises
const exerciseCount = (exercisesCode.match(/\{[^}]+name:/g) || []).length;

// Extract exercise names and URLs
const nameMatches = [...exercisesCode.matchAll(/name: '([^']+)'/g)];
const imageUrlMatches = [...exercisesCode.matchAll(/imageUrl: '([^']+)'/g)];

const exercises = nameMatches.map((match, index) => ({
  name: match[1],
  imageUrl: imageUrlMatches[index] ? imageUrlMatches[index][1] : ''
}));

console.log('🔍 Testing search functionality...\n');

const searchTerms = [
  '벤치 프레스',
  '스쿼트',
  '데드리프트',
  '풀다운',
  '컬',
  '푸시업',
  '플랭크',
  '런지',
  '레그 프레스',
  '로우'
];

searchTerms.forEach(term => {
  // Simulate the search function
  const results = exercises.filter(ex => ex.name.includes(term));
  
  console.log(`🔍 "${term}": Found ${results.length} matches`);
  if (results.length > 0) {
    results.slice(0, 3).forEach(ex => {
      console.log(`   ✅ ${ex.name}`);
      console.log(`      ${ex.imageUrl ? '🖼️ Has thumbnail' : '❌ No thumbnail'}`);
    });
    if (results.length > 3) {
      console.log(`   ... and ${results.length - 3} more`);
    }
  }
  console.log('');
});

console.log('📊 Summary:');
console.log(`Total exercises: ${exercises.length}`);
console.log(`Exercises with thumbnails: ${exercises.filter(ex => ex.imageUrl).length}`);
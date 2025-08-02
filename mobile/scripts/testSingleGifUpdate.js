const fs = require('fs');
const path = require('path');

// Test with a single exercise first
const testExercise = {
  exerciseId: 'barbell_bench_press',
  gif: '바벨 벤치프레스.gif',
  category: 'chest'
};

console.log('Testing single exercise update...');

// 1. Check if exercise exists
const databasePath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
const content = fs.readFileSync(databasePath, 'utf-8');

if (!content.includes(`id: '${testExercise.exerciseId}'`)) {
  console.error('❌ Exercise not found:', testExercise.exerciseId);
  process.exit(1);
}

console.log('✅ Exercise found');

// 2. Check if GIF exists
const sourcePath = `/mnt/c/Users/danny/Downloads/${testExercise.category} exercises/${testExercise.gif}`;
if (!fs.existsSync(sourcePath)) {
  console.error('❌ GIF not found:', sourcePath);
  process.exit(1);
}

console.log('✅ GIF file exists');

// 3. Test path encoding
try {
  const encoded = encodeURIComponent(testExercise.gif);
  console.log('✅ Path encoding works:', encoded);
} catch (error) {
  console.error('❌ Path encoding failed:', error.message);
  process.exit(1);
}

console.log('\n✅ All tests passed! Safe to proceed with implementation.');

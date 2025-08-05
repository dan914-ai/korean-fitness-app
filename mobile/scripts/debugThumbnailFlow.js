// Debug the thumbnail flow
const fs = require('fs');
const path = require('path');

console.log('🔍 Debugging Thumbnail Flow\n');

// 1. Check if database has exercises
const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
const dbContent = fs.readFileSync(dbPath, 'utf8');
const exerciseCount = (dbContent.match(/"name":/g) || []).length;
console.log(`✅ Database has ${exerciseCount} exercises\n`);

// 2. Check a few exercise names and URLs
console.log('📋 Sample exercises from database:');
const nameMatches = dbContent.match(/"name": "([^"]+)"/g);
const urlMatches = dbContent.match(/"imageUrl": "([^"]+)"/g);

for (let i = 0; i < 5 && i < nameMatches.length; i++) {
  const name = nameMatches[i].replace(/"name": "/, '').replace(/"/, '');
  const url = urlMatches[i].replace(/"imageUrl": "/, '').replace(/"/, '');
  console.log(`  ${i+1}. ${name}`);
  console.log(`     URL: ${url}\n`);
}

// 3. Check what the workout service might return
console.log('⚠️  Potential Issues:');
console.log('1. API might return different exercise names than database');
console.log('2. getExerciseThumbnail uses getAllExercises() which returns Exercise type');
console.log('3. Need to check if exerciseName property matches between API and DB');

// 4. Check the actual service mapping
const serviceContent = fs.readFileSync(path.join(__dirname, '../src/services/exerciseDatabase.service.ts'), 'utf8');
const mapToApiMatch = serviceContent.match(/mapToApiExercise[\s\S]*?return {[\s\S]*?}/);
if (mapToApiMatch) {
  console.log('\n📍 mapToApiExercise returns:');
  console.log(mapToApiMatch[0]);
}

// 5. Check if there's a mismatch in property names
console.log('\n🔍 Checking property mappings:');
console.log('- Database has: name (Korean)');
console.log('- mapToApiExercise maps to: exerciseName');
console.log('- This should work correctly');

// 6. Simulate the search
console.log('\n🧪 Simulating exercise search:');
const testNames = ['벤치 프레스', '바벨 벤치 프레스', '스쿼트', '바벨 스쿼트'];
testNames.forEach(testName => {
  const regex = new RegExp(`"name": "${testName}"`, 'g');
  const found = dbContent.match(regex);
  console.log(`  "${testName}": ${found ? 'FOUND' : 'NOT FOUND'}`);
});
const fs = require('fs');
const path = require('path');

async function removeDuplicates() {
  console.log('🔍 Removing duplicate exercises by Korean name...\n');
  
  const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
  let content = fs.readFileSync(dbPath, 'utf8');
  
  // Find the EXERCISE_DATABASE array
  const startIndex = content.indexOf('export const EXERCISE_DATABASE: ExerciseData[] = [');
  const endIndex = content.lastIndexOf('];');
  
  if (startIndex === -1 || endIndex === -1) {
    console.error('Could not find EXERCISE_DATABASE array');
    return;
  }
  
  const beforeArray = content.substring(0, startIndex);
  const afterArray = content.substring(endIndex + 2);
  const arrayContent = content.substring(startIndex, endIndex + 2);
  
  // Extract all exercise objects
  const exerciseRegex = /\{[^{}]*(?:\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\}[^{}]*)*\}/g;
  const exercises = [];
  let match;
  
  while ((match = exerciseRegex.exec(arrayContent)) !== null) {
    if (match[0].includes('"id"') && match[0].includes('"korean"')) {
      exercises.push(match[0]);
    }
  }
  
  console.log(`Found ${exercises.length} exercises in database`);
  
  // Parse exercises to find unique ones by Korean name
  const uniqueExercises = new Map();
  const duplicateCount = new Map();
  
  exercises.forEach(exerciseStr => {
    // Extract Korean name
    const koreanMatch = exerciseStr.match(/"korean":\s*"([^"]+)"/);
    if (koreanMatch) {
      const koreanName = koreanMatch[1];
      
      // Skip descriptions (they contain Korean text too)
      if (koreanName.includes('을(를) 타겟으로') || koreanName.includes('효과적인 운동입니다')) {
        return;
      }
      
      // Count duplicates
      if (duplicateCount.has(koreanName)) {
        duplicateCount.set(koreanName, duplicateCount.get(koreanName) + 1);
      } else {
        duplicateCount.set(koreanName, 1);
      }
      
      // Keep only the first occurrence
      if (!uniqueExercises.has(koreanName)) {
        uniqueExercises.set(koreanName, exerciseStr);
      }
    }
  });
  
  // Show duplicate counts
  console.log('\n❌ Exercises appearing multiple times:');
  let totalDuplicates = 0;
  duplicateCount.forEach((count, name) => {
    if (count > 1) {
      console.log(`   "${name}": ${count} times`);
      totalDuplicates += count - 1;
    }
  });
  
  console.log(`\n📊 Summary:`);
  console.log(`   - Total exercises: ${exercises.length}`);
  console.log(`   - Unique exercises: ${uniqueExercises.size}`);
  console.log(`   - Duplicates to remove: ${totalDuplicates}`);
  
  // Rebuild the array with unique exercises
  const uniqueArray = Array.from(uniqueExercises.values()).join(',\n  ');
  const newArrayContent = `export const EXERCISE_DATABASE: ExerciseData[] = [
  ${uniqueArray}
];`;
  
  // Update EXERCISE_COUNT
  let newContent = beforeArray + newArrayContent + afterArray;
  newContent = newContent.replace(
    /export const EXERCISE_COUNT = \d+;/,
    `export const EXERCISE_COUNT = ${uniqueExercises.size};`
  );
  
  // Write the file
  fs.writeFileSync(dbPath, newContent, 'utf8');
  
  console.log('\n✅ Duplicates removed successfully!');
}

removeDuplicates().catch(console.error);
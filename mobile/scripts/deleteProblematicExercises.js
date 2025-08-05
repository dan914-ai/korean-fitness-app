const fs = require('fs');
const path = require('path');

// IDs of problematic exercises to delete
const exercisesToDelete = [279, 283, 305, 307, 106, 108];

// Read the current database
const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
const dbContent = fs.readFileSync(dbPath, 'utf8');

// Use a more direct approach - search for each exercise by ID and remove the entire object
let exercises = [];
let currentContent = dbContent;

// Extract all exercise objects
const exerciseMatches = [...dbContent.matchAll(/\{\s*"id":\s*(\d+),[\s\S]*?\}/g)];

for (const match of exerciseMatches) {
  try {
    const exerciseObj = JSON.parse(match[0]);
    exercises.push(exerciseObj);
  } catch (e) {
    console.warn('Could not parse exercise:', match[0].substring(0, 100) + '...');
  }
}

console.log('🗑️  Deleting problematic exercises...\n');

// Filter out the problematic exercises
const originalCount = exercises.length;
const filteredExercises = exercises.filter(exercise => {
  const shouldDelete = exercisesToDelete.includes(exercise.id);
  if (shouldDelete) {
    console.log(`❌ Deleting ID ${exercise.id}: "${exercise.name}" (${exercise.englishName})`);
  }
  return !shouldDelete;
});

const deletedCount = originalCount - filteredExercises.length;

console.log(`\n📊 SUMMARY:`);
console.log(`Original exercises: ${originalCount}`);
console.log(`Deleted exercises: ${deletedCount}`);
console.log(`Remaining exercises: ${filteredExercises.length}`);

// Remove the problematic exercises from the original content by text replacement
let newContent = dbContent;

for (const id of exercisesToDelete) {
  // Find the exercise object in the content and remove it
  const regex = new RegExp(`\s*\{\s*"id":\s*${id},[\s\S]*?\}(?=\s*,|\s*\])`, 'g');
  newContent = newContent.replace(regex, '');
  
  // Clean up any double commas
  newContent = newContent.replace(/,\s*,/g, ',');
  newContent = newContent.replace(/\[\s*,/g, '[');
}

// Write the updated database
fs.writeFileSync(dbPath, newContent, 'utf8');

console.log(`\n✅ Successfully updated exerciseDatabase.ts`);
console.log(`Deleted exercises with IDs: ${exercisesToDelete.join(', ')}`);

// Show which exercises remain (for the ones that had duplicates)
console.log('\n🔍 Checking for remaining similar exercises:');
const trapBarExercises = filteredExercises.filter(ex => ex.name.includes('트랩바') || ex.englishName.toLowerCase().includes('trap bar'));
if (trapBarExercises.length > 0) {
  console.log('✅ Remaining Trap Bar Deadlift exercises:');
  trapBarExercises.forEach(ex => console.log(`   ID ${ex.id}: ${ex.name} (${ex.englishName})`));
}
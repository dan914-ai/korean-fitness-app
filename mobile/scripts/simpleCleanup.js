const fs = require('fs');
const path = require('path');

// Import the database
const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
const backupPath = path.join(__dirname, '../src/data/exerciseDatabase.backup2.ts');

// First make a backup
fs.copyFileSync(dbPath, backupPath);
console.log('✅ Backup created at exerciseDatabase.backup2.ts\n');

// Read the TypeScript file and convert to JavaScript temporarily
let content = fs.readFileSync(dbPath, 'utf8');

// Remove TypeScript-specific syntax temporarily
const tempContent = content
  .replace(/export interface[\s\S]*?}/g, '')
  .replace(/: ExerciseData\[\]/g, '')
  .replace(/export const/g, 'const');

// Evaluate to get the actual data
eval(tempContent);

console.log(`📊 Found ${EXERCISE_DATABASE.length} exercises in database\n`);

// Find and remove duplicates
const seen = new Map();
const uniqueExercises = [];

EXERCISE_DATABASE.forEach(exercise => {
  const koreanName = exercise.name.korean;
  
  if (!seen.has(koreanName)) {
    seen.set(koreanName, exercise);
    uniqueExercises.push(exercise);
    console.log(`✅ Keeping: ${koreanName}`);
  } else {
    console.log(`🗑️  Removing duplicate: ${koreanName}`);
  }
});

console.log(`\n📊 Result: ${uniqueExercises.length} unique exercises`);

// Now rebuild the TypeScript file with unique exercises
const exerciseStrings = uniqueExercises.map(ex => {
  return JSON.stringify(ex, null, 2)
    .replace(/"([^"]+)":/g, '$1:') // Remove quotes from keys
    .replace(/"/g, "'"); // Use single quotes
});

// Get the original file structure
const beforeDatabase = content.substring(0, content.indexOf('export const EXERCISE_DATABASE'));
const afterDatabase = content.substring(content.indexOf('export const EXERCISE_COUNT'));

// Build new content
const newContent = beforeDatabase + 
  `export const EXERCISE_DATABASE: ExerciseData[] = [\n  ${exerciseStrings.join(',\n  ')}\n];\n\n` +
  afterDatabase.replace(/export const EXERCISE_COUNT = \d+;/, `export const EXERCISE_COUNT = ${uniqueExercises.length};`);

// Write the cleaned file
fs.writeFileSync(dbPath, newContent, 'utf8');

console.log('\n✅ Simple cleanup complete!');
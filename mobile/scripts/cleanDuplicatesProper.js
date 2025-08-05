const fs = require('fs');
const path = require('path');

// Read the TypeScript file
const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
const content = fs.readFileSync(dbPath, 'utf8');

console.log('🧹 Cleaning duplicates properly...\n');

// Extract the EXERCISE_DATABASE array content
const startMatch = content.indexOf('export const EXERCISE_DATABASE: ExerciseData[] = [');
const endMatch = content.lastIndexOf('];');

if (startMatch === -1 || endMatch === -1) {
  console.error('Could not find EXERCISE_DATABASE array');
  process.exit(1);
}

const beforeArray = content.substring(0, startMatch);
const afterArray = content.substring(endMatch + 2);
const arrayStart = content.substring(startMatch, content.indexOf('[', startMatch) + 1);

// Extract exercises as individual strings
const arrayContent = content.substring(content.indexOf('[', startMatch) + 1, endMatch);

// Split by exercise objects - more careful parsing
const exercises = [];
let currentExercise = '';
let braceCount = 0;
let inString = false;
let escapeNext = false;

for (let i = 0; i < arrayContent.length; i++) {
  const char = arrayContent[i];
  
  if (escapeNext) {
    currentExercise += char;
    escapeNext = false;
    continue;
  }
  
  if (char === '\\') {
    escapeNext = true;
    currentExercise += char;
    continue;
  }
  
  if (char === '"' && !inString) {
    inString = true;
  } else if (char === '"' && inString) {
    inString = false;
  }
  
  if (!inString) {
    if (char === '{') {
      braceCount++;
    } else if (char === '}') {
      braceCount--;
      if (braceCount === 0) {
        currentExercise += char;
        // We've completed an exercise object
        const trimmed = currentExercise.trim();
        if (trimmed.startsWith('{') && trimmed.endsWith('}')) {
          exercises.push(trimmed);
        }
        currentExercise = '';
        continue;
      }
    }
  }
  
  currentExercise += char;
}

console.log(`Found ${exercises.length} exercises in database`);

// Parse exercises to find Korean names
const uniqueExercises = new Map();
const duplicates = [];

exercises.forEach(exerciseStr => {
  const koreanMatch = exerciseStr.match(/"korean":\s*"([^"]+)"/);
  if (koreanMatch) {
    const koreanName = koreanMatch[1];
    
    // Skip descriptions
    if (!koreanName.includes('타겟으로') && !koreanName.includes('효과적인')) {
      if (uniqueExercises.has(koreanName)) {
        duplicates.push(koreanName);
        console.log(`🗑️  Duplicate found: ${koreanName}`);
      } else {
        uniqueExercises.set(koreanName, exerciseStr);
      }
    }
  }
});

console.log(`\n📊 Summary:`);
console.log(`   - Total exercises: ${exercises.length}`);
console.log(`   - Unique exercises: ${uniqueExercises.size}`);
console.log(`   - Duplicates to remove: ${duplicates.length}`);

// Rebuild the file
const uniqueExerciseArray = Array.from(uniqueExercises.values()).join(',\n  ');
const newContent = beforeArray + arrayStart + '\n  ' + uniqueExerciseArray + '\n];' + afterArray;

// Update EXERCISE_COUNT
const finalContent = newContent.replace(
  /export const EXERCISE_COUNT = \d+;/,
  `export const EXERCISE_COUNT = ${uniqueExercises.size};`
);

// Write the file
fs.writeFileSync(dbPath, finalContent, 'utf8');

console.log('\n✅ Database cleaned successfully!');
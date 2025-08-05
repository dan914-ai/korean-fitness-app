const fs = require('fs');
const path = require('path');

console.log('🔧 Safely fixing database duplicates...\n');

// Read the database file
const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
let content = fs.readFileSync(dbPath, 'utf8');

// First, let's analyze the structure
const dbStartIndex = content.indexOf('export const EXERCISE_DATABASE: ExerciseData[] = [');
const dbEndIndex = content.lastIndexOf('];');

if (dbStartIndex === -1 || dbEndIndex === -1) {
  console.error('Could not find EXERCISE_DATABASE array');
  process.exit(1);
}

// Extract the array content
const beforeArray = content.substring(0, dbStartIndex);
const afterArray = content.substring(dbEndIndex + 2);
const arrayDeclaration = 'export const EXERCISE_DATABASE: ExerciseData[] = [';

// Get just the exercises array content
const arrayContent = content.substring(
  content.indexOf('[', dbStartIndex) + 1,
  dbEndIndex
);

// Parse exercises more carefully
const exercises = [];
let currentExercise = '';
let depth = 0;
let inQuote = false;
let quoteChar = '';

for (let i = 0; i < arrayContent.length; i++) {
  const char = arrayContent[i];
  const prevChar = i > 0 ? arrayContent[i - 1] : '';
  
  // Handle string quotes
  if ((char === '"' || char === "'") && prevChar !== '\\') {
    if (!inQuote) {
      inQuote = true;
      quoteChar = char;
    } else if (char === quoteChar) {
      inQuote = false;
    }
  }
  
  // Track depth when not in quotes
  if (!inQuote) {
    if (char === '{') depth++;
    else if (char === '}') depth--;
  }
  
  currentExercise += char;
  
  // Complete exercise object
  if (depth === 0 && char === '}' && currentExercise.trim().length > 0) {
    exercises.push(currentExercise.trim());
    currentExercise = '';
    
    // Skip comma and whitespace
    while (i + 1 < arrayContent.length && 
           (arrayContent[i + 1] === ',' || arrayContent[i + 1] === ' ' || 
            arrayContent[i + 1] === '\n' || arrayContent[i + 1] === '\r' || 
            arrayContent[i + 1] === '\t')) {
      i++;
    }
  }
}

console.log(`Found ${exercises.length} exercises`);

// Parse Korean names and remove duplicates
const uniqueExercises = new Map();
const duplicateIds = [];

exercises.forEach(exerciseStr => {
  // Find Korean name
  const koreanMatch = exerciseStr.match(/"korean":\s*"([^"]+)"/);
  const idMatch = exerciseStr.match(/id:\s*['"]([^'"]+)['"]/);
  
  if (koreanMatch && idMatch) {
    const koreanName = koreanMatch[1];
    const id = idMatch[1];
    
    // Skip descriptions
    if (!koreanName.includes('타겟으로') && !koreanName.includes('효과적인')) {
      if (!uniqueExercises.has(koreanName)) {
        uniqueExercises.set(koreanName, exerciseStr);
      } else {
        duplicateIds.push(id);
        console.log(`🗑️  Duplicate: ${koreanName} (${id})`);
      }
    }
  }
});

console.log(`\n📊 Summary:`);
console.log(`   - Total exercises: ${exercises.length}`);
console.log(`   - Unique exercises: ${uniqueExercises.size}`);
console.log(`   - Duplicates removed: ${duplicateIds.length}`);

// Rebuild the file
const uniqueExercisesList = Array.from(uniqueExercises.values());
const newArrayContent = uniqueExercisesList.join(',\n  ');

// Build the complete file
let newContent = beforeArray + arrayDeclaration + '\n  ' + newArrayContent + '\n];' + afterArray;

// Update EXERCISE_COUNT
newContent = newContent.replace(
  /export const EXERCISE_COUNT = \d+;/,
  `export const EXERCISE_COUNT = ${uniqueExercises.size};`
);

// Update EXERCISES_BY_MUSCLE counts
const muscleCounts = {};
uniqueExercisesList.forEach(exerciseStr => {
  const primaryMatch = exerciseStr.match(/"primary":\s*\[\s*"([^"]+)"/);
  if (primaryMatch) {
    const muscle = primaryMatch[1];
    muscleCounts[muscle] = (muscleCounts[muscle] || 0) + 1;
  }
});

// Create new muscle counts object
const muscleCountsStr = Object.entries(muscleCounts)
  .map(([muscle, count]) => `  ${muscle}: ${count}`)
  .join(',\n');

newContent = newContent.replace(
  /export const EXERCISES_BY_MUSCLE = \{[^}]*\}/,
  `export const EXERCISES_BY_MUSCLE = {\n${muscleCountsStr}\n}`
);

// Write the file
fs.writeFileSync(dbPath, newContent, 'utf8');

console.log('\n✅ Database fixed successfully!');
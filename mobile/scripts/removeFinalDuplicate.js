const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
let content = fs.readFileSync(dbPath, 'utf8');

// Find and remove the second occurrence of 벤치 딥스
let foundFirst = false;
const lines = content.split('\n');
let inExercise = false;
let exerciseDepth = 0;
let shouldSkip = false;
const newLines = [];

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  
  // Track exercise boundaries
  if (line.includes('{')) exerciseDepth++;
  if (line.includes('}')) exerciseDepth--;
  
  // Check for 벤치 딥스
  if (line.includes('"korean": "벤치 딥스"')) {
    if (!foundFirst) {
      foundFirst = true;
    } else {
      console.log('Found duplicate at line', i + 1);
      shouldSkip = true;
    }
  }
  
  // Skip the entire exercise object
  if (shouldSkip) {
    if (exerciseDepth === 0 && line.includes('}')) {
      shouldSkip = false;
      continue; // Skip this line too
    }
    continue; // Skip this line
  }
  
  newLines.push(line);
}

// Join and clean up
let newContent = newLines.join('\n');
newContent = newContent.replace(/,\s*,/g, ',');
newContent = newContent.replace(/,\s*\]/g, ']');

// Update count
const finalCount = (newContent.match(/"id":\s*"/g) || []).length;
newContent = newContent.replace(
  /export const EXERCISE_COUNT = \d+;/,
  `export const EXERCISE_COUNT = ${finalCount};`
);

fs.writeFileSync(dbPath, newContent, 'utf8');
console.log(`✅ Removed duplicate. Final count: ${finalCount}`);
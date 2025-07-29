// Simple script to extract exercise data for thumbnail generation
const fs = require('fs');
const path = require('path');

// Read the TypeScript file as text and extract exercise data
function extractExerciseData() {
  const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
  const content = fs.readFileSync(dbPath, 'utf-8');
  
  // Find exercise objects using regex
  const exerciseRegex = /{\s*id:\s*'([^']+)'[\s\S]*?name:\s*{\s*[\s\S]*?korean:\s*'([^']+)'[\s\S]*?category:\s*'([^']+)'[\s\S]*?}/g;
  
  const exercises = [];
  let match;
  
  while ((match = exerciseRegex.exec(content)) !== null) {
    exercises.push({
      id: match[1],
      name: {
        korean: match[2],
      },
      category: match[3]
    });
  }
  
  console.log(`Extracted ${exercises.length} exercises`);
  
  // Save to a simple JS file
  const outputPath = path.join(__dirname, 'exerciseData.js');
  const exportContent = `// Extracted exercise data for thumbnail generation
module.exports = {
  EXERCISE_DATABASE: ${JSON.stringify(exercises, null, 2)}
};`;

  fs.writeFileSync(outputPath, exportContent);
  console.log(`Saved to ${outputPath}`);
  
  return exercises;
}

if (require.main === module) {
  extractExerciseData();
}

module.exports = { extractExerciseData };
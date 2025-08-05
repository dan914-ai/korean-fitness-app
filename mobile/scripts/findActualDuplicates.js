const fs = require('fs');
const path = require('path');

async function findActualDuplicates() {
  console.log('🔍 Finding exercises with duplicate Korean names...\n');
  
  // Read the database file
  const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
  const content = fs.readFileSync(dbPath, 'utf8');
  
  // Extract the EXERCISE_DATABASE array
  const dbMatch = content.match(/export const EXERCISE_DATABASE[^=]*=\s*\[([\s\S]*?)\];/);
  if (!dbMatch) {
    console.error('Could not find EXERCISE_DATABASE in file');
    return;
  }
  
  // Parse exercises to find Korean names
  const exercises = [];
  const exerciseRegex = /\{[^{}]*id:\s*['"]([^'"]+)['"][^{}]*name:\s*\{[^{}]*korean:\s*['"]([^'"]+)['"][^{}]*\}[^{}]*\}/g;
  
  let match;
  while ((match = exerciseRegex.exec(content)) !== null) {
    exercises.push({
      id: match[1],
      koreanName: match[2]
    });
  }
  
  console.log(`Found ${exercises.length} exercises in database\n`);
  
  // Find duplicates
  const nameCount = {};
  const duplicates = {};
  
  exercises.forEach(ex => {
    if (!nameCount[ex.koreanName]) {
      nameCount[ex.koreanName] = [];
    }
    nameCount[ex.koreanName].push(ex.id);
  });
  
  // Find names that appear more than once
  Object.entries(nameCount).forEach(([name, ids]) => {
    if (ids.length > 1) {
      duplicates[name] = ids;
    }
  });
  
  if (Object.keys(duplicates).length === 0) {
    console.log('✅ No duplicate Korean names found!');
  } else {
    console.log('❌ Found exercises with duplicate Korean names:\n');
    Object.entries(duplicates).forEach(([name, ids]) => {
      console.log(`   "${name}" appears ${ids.length} times:`);
      ids.forEach(id => console.log(`      - ${id}`));
      console.log('');
    });
  }
  
  // Also check for "Standard" in Korean names
  const standardNames = exercises.filter(ex => ex.koreanName.includes('Standard'));
  if (standardNames.length > 0) {
    console.log('\n❌ Found Korean names containing "Standard":');
    standardNames.forEach(ex => {
      console.log(`   - ${ex.id}: "${ex.koreanName}"`);
    });
  }
}

findActualDuplicates().catch(console.error);
const fs = require('fs');
const path = require('path');

function addAllExercisesToDatabase() {
  const databasePath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
  
  // Create backup
  const backupPath = databasePath.replace('.ts', `.backup-final-${new Date().toISOString().replace(/:/g, '-')}.ts`);
  fs.copyFileSync(databasePath, backupPath);
  console.log(`✅ Backup created: ${backupPath}`);
  
  // Read all the new exercise files
  const exerciseFiles = [
    'newTrapsRearDeltsExercises.ts',
    'newTricepExercises.ts', 
    'newCalfExercises.ts',
    'newCardioExercises.ts',
    'newBicepExercises.ts',
    'newLegsExercises.ts',
    'newGlutesExercises.ts'
  ];
  
  let allNewExercises = [];
  
  exerciseFiles.forEach(file => {
    const filePath = path.join(__dirname, file);
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf8');
      
      // Extract exercises array
      const match = content.match(/export const \w+ = \[([\s\S]*?)\];/);
      if (match) {
        try {
          // Clean up the content and evaluate
          let exercisesStr = match[1];
          // Remove TypeScript-specific syntax
          exercisesStr = exercisesStr.replace(/:\s*{[\s\S]*?}/g, '');
          
          // Parse exercises manually
          const exercises = [];
          const exerciseMatches = exercisesStr.matchAll(/\{\s*id:\s*'([^']+)'[\s\S]*?korean:\s*'([^']+)'[\s\S]*?category:\s*'([^']+)'[\s\S]*?equipment:\s*\[([^\]]+)\][\s\S]*?targetMuscles:\s*\[([^\]]+)\][\s\S]*?difficulty:\s*'([^']+)'[\s\S]*?gifUrl:\s*'([^']+)'[\s\S]*?supabaseGifUrl:\s*'([^']+)'/g);
          
          for (const m of exerciseMatches) {
            exercises.push({
              id: m[1],
              koreanName: m[2],
              category: m[3],
              equipment: m[4].replace(/'/g, '').split(',').map(e => e.trim()),
              targetMuscles: m[5].replace(/'/g, '').split(',').map(m => m.trim()),
              difficulty: m[6],
              gifUrl: m[7],
              supabaseGifUrl: m[8]
            });
          }
          
          console.log(`Found ${exercises.length} exercises in ${file}`);
          allNewExercises = allNewExercises.concat(exercises);
        } catch (error) {
          console.error(`Error parsing ${file}:`, error.message);
        }
      }
    }
  });
  
  console.log(`\nTotal exercises to add: ${allNewExercises.length}`);
  
  // Read current database
  let databaseContent = fs.readFileSync(databasePath, 'utf8');
  
  // Find the closing bracket of exercises array
  const exercisesEndIndex = databaseContent.lastIndexOf('];');
  
  if (exercisesEndIndex === -1) {
    console.error('❌ Could not find exercises array closing bracket');
    return;
  }
  
  // Format new exercises
  const newExercisesString = allNewExercises.map(exercise => {
    return `  {
    id: '${exercise.id}',
    name: {
      korean: '${exercise.koreanName}'
    },
    category: '${exercise.category}',
    equipment: [${exercise.equipment.map(e => `'${e}'`).join(', ')}],
    targetMuscles: [${exercise.targetMuscles.map(m => `'${m}'`).join(', ')}],
    difficulty: '${exercise.difficulty}',
    instructions: [
      '시작 자세를 취합니다',
      '동작을 수행합니다',
      '시작 자세로 돌아갑니다'
    ],
    tips: [
      '정확한 자세를 유지하세요',
      '호흡을 일정하게 유지하세요'
    ],
    commonMistakes: [
      '너무 빠른 동작',
      '불완전한 가동 범위'
    ],
    breathingPattern: '동작 시 호흡을 내쉬고, 돌아올 때 들이마십니다',
    media: {
      gifUrl: '${exercise.gifUrl}',
      supabaseGifUrl: '${exercise.supabaseGifUrl}'
    }
  }`;
  }).join(',\n');
  
  // Insert new exercises before the closing bracket
  const updatedContent = 
    databaseContent.slice(0, exercisesEndIndex) +
    ',\n' +
    newExercisesString +
    '\n' +
    databaseContent.slice(exercisesEndIndex);
  
  // Write updated database
  fs.writeFileSync(databasePath, updatedContent, 'utf8');
  
  console.log(`\n✅ Successfully added ${allNewExercises.length} exercises to database!`);
  
  // Summary
  const categoryCounts = {};
  allNewExercises.forEach(ex => {
    categoryCounts[ex.category] = (categoryCounts[ex.category] || 0) + 1;
  });
  
  console.log('\nExercises by category:');
  Object.entries(categoryCounts).forEach(([cat, count]) => {
    console.log(`- ${cat}: ${count}`);
  });
}

// Run the script
try {
  addAllExercisesToDatabase();
} catch (error) {
  console.error('❌ Error:', error);
}
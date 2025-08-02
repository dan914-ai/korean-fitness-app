const fs = require('fs');
const path = require('path');

function implementCardioExercises() {
  // Create backup
  const databasePath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupPath = path.join(__dirname, `../src/data/exerciseDatabase.backup-cardio-${timestamp}.ts`);
  
  try {
    fs.copyFileSync(databasePath, backupPath);
    console.log('✅ Backup created:', backupPath);
  } catch (error) {
    console.error('❌ Failed to create backup:', error.message);
    return;
  }

  // Copy GIF files
  const sourceDir = '/mnt/c/Users/danny/Downloads/cardio';
  const destDir = path.join(__dirname, '../assets/exercise-gifs/cardio');
  
  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }
  
  const exercises = [
  {
    "filename": "스텝 밀.gif",
    "id": "step_mill",
    "koreanName": "스텝 밀",
    "category": "cardio",
    "equipment": [
      "스텝 밀 머신"
    ]
  },
  {
    "filename": "싸이클.gif",
    "id": "stationary_bike",
    "koreanName": "싸이클",
    "category": "cardio",
    "equipment": [
      "실내 자전거"
    ]
  },
  {
    "filename": "일립티컬 머신.gif",
    "id": "elliptical_machine",
    "koreanName": "일립티컬 머신",
    "category": "cardio",
    "equipment": [
      "일립티컬 머신"
    ]
  },
  {
    "filename": "트레드밀 (런닝머신).gif",
    "id": "treadmill",
    "koreanName": "트레드밀",
    "category": "cardio",
    "equipment": [
      "트레드밀"
    ]
  }
];
  
  let copiedCount = 0;
  for (const exercise of exercises) {
    const sourcePath = path.join(sourceDir, exercise.filename);
    const destPath = path.join(destDir, exercise.filename);
    
    try {
      if (fs.existsSync(sourcePath)) {
        fs.copyFileSync(sourcePath, destPath);
        copiedCount++;
        console.log(`✅ Copied: ${exercise.filename}`);
      }
    } catch (error) {
      console.log(`❌ Failed to copy ${exercise.filename}: ${error.message}`);
    }
  }
  
  console.log(`\n✅ Copied ${copiedCount} cardio exercise GIFs`);
  console.log('\nNext: Add exercises to database using newCardioExercises.ts');
}

implementCardioExercises();

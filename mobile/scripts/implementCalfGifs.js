const fs = require('fs');
const path = require('path');

function implementCalfExercises() {
  // Create backup
  const databasePath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupPath = path.join(__dirname, `../src/data/exerciseDatabase.backup-calf-${timestamp}.ts`);
  
  try {
    fs.copyFileSync(databasePath, backupPath);
    console.log('✅ Backup created:', backupPath);
  } catch (error) {
    console.error('❌ Failed to create backup:', error.message);
    return;
  }

  // Copy GIF files
  const sourceDir = '/mnt/c/Users/danny/Downloads/calf exercises';
  const destDir = path.join(__dirname, '../assets/exercise-gifs/legs');
  
  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }
  
  const exercises = [
  {
    "filename": "레그 프레스 카프 레이즈.gif",
    "id": "leg_press_calf_raise",
    "koreanName": "레그 프레스 카프 레이즈",
    "category": "legs",
    "equipment": [
      "레그 프레스 머신"
    ]
  },
  {
    "filename": "스탠딩 카프 레이즈.gif",
    "id": "standing_calf_raise",
    "koreanName": "스탠딩 카프 레이즈",
    "category": "legs",
    "equipment": [
      "카프 레이즈 머신"
    ]
  },
  {
    "filename": "시티드 카프 레이즈.gif",
    "id": "seated_calf_raise",
    "koreanName": "시티드 카프 레이즈",
    "category": "legs",
    "equipment": [
      "시티드 카프 레이즈 머신"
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
  
  console.log(`\n✅ Copied ${copiedCount} calf exercise GIFs`);
  console.log('\nNext: Add exercises to database using newCalfExercises.ts');
}

implementCalfExercises();

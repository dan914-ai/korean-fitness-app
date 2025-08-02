const fs = require('fs');
const path = require('path');

function implementBicepExercises() {
  // Create backup
  const databasePath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupPath = path.join(__dirname, `../src/data/exerciseDatabase.backup-bicep-${timestamp}.ts`);
  
  try {
    fs.copyFileSync(databasePath, backupPath);
    console.log('✅ Backup created:', backupPath);
  } catch (error) {
    console.error('❌ Failed to create backup:', error.message);
    return;
  }

  // Copy GIF files
  const sourceDir = '/mnt/c/Users/danny/Downloads/bicep exercises';
  const destDir = path.join(__dirname, '../assets/exercise-gifs/arms');
  
  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }
  
  const exercises = [
  {
    "filename": "덤벨 바이셉 컬.gif",
    "id": "dumbbell_bicep_curl",
    "koreanName": "덤벨 바이셉 컬",
    "category": "arms",
    "equipment": [
      "덤벨"
    ]
  },
  {
    "filename": "덤벨 컨센트레이션 컬.gif",
    "id": "dumbbell_concentration_curl",
    "koreanName": "덤벨 컨센트레이션 컬",
    "category": "arms",
    "equipment": [
      "덤벨",
      "벤치"
    ]
  },
  {
    "filename": "덤벨 해머 컬.gif",
    "id": "dumbbell_hammer_curl",
    "koreanName": "덤벨 해머 컬",
    "category": "arms",
    "equipment": [
      "덤벨"
    ]
  },
  {
    "filename": "바벨 바이셉 컬.gif",
    "id": "barbell_bicep_curl",
    "koreanName": "바벨 바이셉 컬",
    "category": "arms",
    "equipment": [
      "바벨"
    ]
  },
  {
    "filename": "바벨 프리처 컬.gif",
    "id": "barbell_preacher_curl",
    "koreanName": "바벨 프리처 컬",
    "category": "arms",
    "equipment": [
      "바벨",
      "프리처 벤치"
    ]
  },
  {
    "filename": "스파이더 바이셉 컬.gif",
    "id": "spider_bicep_curl",
    "koreanName": "스파이더 바이셉 컬",
    "category": "arms",
    "equipment": [
      "바벨",
      "인클라인 벤치"
    ]
  },
  {
    "filename": "원 암 덤벨 프리처 컬.gif",
    "id": "one_arm_dumbbell_preacher_curl",
    "koreanName": "원 암 덤벨 프리처 컬",
    "category": "arms",
    "equipment": [
      "덤벨",
      "프리처 벤치"
    ]
  },
  {
    "filename": "원 암 케이블 바이셉 컬.gif",
    "id": "one_arm_cable_bicep_curl",
    "koreanName": "원 암 케이블 바이셉 컬",
    "category": "arms",
    "equipment": [
      "케이블 머신",
      "싱글 핸들"
    ]
  },
  {
    "filename": "이지 바 바이셉 컬.gif",
    "id": "ez_bar_bicep_curl",
    "koreanName": "이지 바 바이셉 컬",
    "category": "arms",
    "equipment": [
      "이지 바"
    ]
  },
  {
    "filename": "이지바 리버스 바이셉 컬.gif",
    "id": "ez_bar_reverse_bicep_curl",
    "koreanName": "이지바 리버스 바이셉 컬",
    "category": "arms",
    "equipment": [
      "이지 바"
    ]
  },
  {
    "filename": "케이블 더블 바이셉 컬.gif",
    "id": "cable_double_bicep_curl",
    "koreanName": "케이블 더블 바이셉 컬",
    "category": "arms",
    "equipment": [
      "케이블 머신",
      "더블 핸들"
    ]
  },
  {
    "filename": "케이블 로프 바이셉 컬.gif",
    "id": "cable_rope_bicep_curl",
    "koreanName": "케이블 로프 바이셉 컬",
    "category": "arms",
    "equipment": [
      "케이블 머신",
      "로프 핸들"
    ]
  },
  {
    "filename": "케이블 바이셉 컬.gif",
    "id": "cable_bicep_curl",
    "koreanName": "케이블 바이셉 컬",
    "category": "arms",
    "equipment": [
      "케이블 머신",
      "스트레이트 바"
    ]
  },
  {
    "filename": "클로즈 그립 랫 풀다운.gif",
    "id": "close_grip_lat_pulldown_bicep",
    "koreanName": "클로즈 그립 랫 풀다운",
    "category": "arms",
    "equipment": [
      "랫 풀다운 머신",
      "클로즈 그립 바"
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
  
  console.log(`\n✅ Copied ${copiedCount} bicep exercise GIFs`);
  console.log('\nNext: Add exercises to database using newBicepExercises.ts');
}

implementBicepExercises();

const fs = require('fs');
const path = require('path');

function implementTrapsRearDeltsExercises() {
  // Create backup
  const databasePath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupPath = path.join(__dirname, `../src/data/exerciseDatabase.backup-traps-rear-delts-${timestamp}.ts`);
  
  try {
    fs.copyFileSync(databasePath, backupPath);
    console.log('✅ Backup created:', backupPath);
  } catch (error) {
    console.error('❌ Failed to create backup:', error.message);
    return;
  }

  // Copy GIF files
  const sourceDir = '/mnt/c/Users/danny/Downloads/traps, rear delts';
  const destDir = path.join(__dirname, '../assets/exercise-gifs/shoulders');
  
  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }
  
  const exercises = [
  {
    "filename": "덤벨 리어 델트 레이즈.gif",
    "id": "dumbbell_rear_delt_raise",
    "koreanName": "덤벨 리어 델트 레이즈",
    "category": "shoulders",
    "equipment": [
      "덤벨"
    ],
    "targetMuscles": [
      "후면 삼각근",
      "승모근"
    ]
  },
  {
    "filename": "덤벨 슈러그.gif",
    "id": "dumbbell_shrug",
    "koreanName": "덤벨 슈러그",
    "category": "shoulders",
    "equipment": [
      "덤벨"
    ],
    "targetMuscles": [
      "승모근"
    ]
  },
  {
    "filename": "덤벨 업라이트 로우.gif",
    "id": "dumbbell_upright_row",
    "koreanName": "덤벨 업라이트 로우",
    "category": "shoulders",
    "equipment": [
      "덤벨"
    ],
    "targetMuscles": [
      "승모근",
      "삼각근"
    ]
  },
  {
    "filename": "바벨 슈러그.gif",
    "id": "barbell_shrug",
    "koreanName": "바벨 슈러그",
    "category": "shoulders",
    "equipment": [
      "바벨"
    ],
    "targetMuscles": [
      "승모근"
    ]
  },
  {
    "filename": "바벨 업라이트 로우.gif",
    "id": "barbell_upright_row",
    "koreanName": "바벨 업라이트 로우",
    "category": "shoulders",
    "equipment": [
      "바벨"
    ],
    "targetMuscles": [
      "승모근",
      "삼각근"
    ]
  },
  {
    "filename": "스미스 머신 슈러그.gif",
    "id": "smith_machine_shrug",
    "koreanName": "스미스 머신 슈러그",
    "category": "shoulders",
    "equipment": [
      "스미스 머신"
    ],
    "targetMuscles": [
      "승모근"
    ]
  },
  {
    "filename": "원 암 덤벨 업라이트 로우.gif",
    "id": "one_arm_dumbbell_upright_row",
    "koreanName": "원 암 덤벨 업라이트 로우",
    "category": "shoulders",
    "equipment": [
      "덤벨"
    ],
    "targetMuscles": [
      "승모근",
      "삼각근"
    ]
  },
  {
    "filename": "이지바 업라이트 로우.gif",
    "id": "ez_bar_upright_row",
    "koreanName": "이지바 업라이트 로우",
    "category": "shoulders",
    "equipment": [
      "이지 바"
    ],
    "targetMuscles": [
      "승모근",
      "삼각근"
    ]
  },
  {
    "filename": "체스트 서포티드 덤벨 슈러그.gif",
    "id": "chest_supported_dumbbell_shrug",
    "koreanName": "체스트 서포티드 덤벨 슈러그",
    "category": "shoulders",
    "equipment": [
      "덤벨",
      "인클라인 벤치"
    ],
    "targetMuscles": [
      "승모근"
    ]
  },
  {
    "filename": "케이블 슈러그.gif",
    "id": "cable_shrug",
    "koreanName": "케이블 슈러그",
    "category": "shoulders",
    "equipment": [
      "케이블 머신"
    ],
    "targetMuscles": [
      "승모근"
    ]
  },
  {
    "filename": "케이블 업라이트 로우.gif",
    "id": "cable_upright_row",
    "koreanName": "케이블 업라이트 로우",
    "category": "shoulders",
    "equipment": [
      "케이블 머신",
      "스트레이트 바"
    ],
    "targetMuscles": [
      "승모근",
      "삼각근"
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
  
  console.log(`\n✅ Copied ${copiedCount} traps/rear delts exercise GIFs`);
  console.log('\nNext: Add exercises to database using newTrapsRearDeltsExercises.ts');
}

implementTrapsRearDeltsExercises();

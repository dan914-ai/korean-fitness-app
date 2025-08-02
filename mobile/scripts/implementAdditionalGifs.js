const path = require('path');
const { SafeGifImplementation } = require('./safeGifImplementation.ts');

// Additional mappings found
const additionalMappings = [
  {
    "exerciseId": "cable-chest-fly",
    "gif": "덤벨 체스트 플라이.gif",
    "category": "chest"
  },
  {
    "exerciseId": "dumbbell-sumo-squat",
    "gif": "디클라인 덤벨 플라이.gif",
    "category": "chest"
  },
  {
    "exerciseId": "cable-chest-fly",
    "gif": "디클라인 케이블 플라이.gif",
    "category": "chest"
  },
  {
    "exerciseId": "cable-chest-fly",
    "gif": "머신 체스트 플라이.gif",
    "category": "chest"
  },
  {
    "exerciseId": "military-press",
    "gif": "스미스 벤치 프레스.gif",
    "category": "chest"
  },
  {
    "exerciseId": "dumbbell-sumo-squat",
    "gif": "인클라인 덤벨 플라이.gif",
    "category": "chest"
  },
  {
    "exerciseId": "chest-press-machine",
    "gif": "플레이트 체스트 프레스.gif",
    "category": "chest"
  },
  {
    "exerciseId": "close-grip-lat-pulldown",
    "gif": "랫 풀 다운.gif",
    "category": "back"
  },
  {
    "exerciseId": "machine-t-bar-row",
    "gif": "머신 시티드 로우.gif",
    "category": "back"
  },
  {
    "exerciseId": "barbell-row",
    "gif": "티 바 로우.gif",
    "category": "back"
  },
  {
    "exerciseId": "negative-pull-up",
    "gif": "풀업.gif",
    "category": "back"
  },
  {
    "exerciseId": "bent-over-dumbbell-row",
    "gif": "체스트 서포티드 덤벨 로우.gif",
    "category": "back"
  },
  {
    "exerciseId": "cable-chest-fly",
    "gif": "체스트 서포티드 바벨로우.gif",
    "category": "back"
  },
  {
    "exerciseId": "cable-row",
    "gif": "케이블 시티드 로우.gif",
    "category": "back"
  },
  {
    "exerciseId": "cable-crossover",
    "gif": "케이블 풀오버.gif",
    "category": "back"
  },
  {
    "exerciseId": "machine-lateral-raise",
    "gif": "머신 레터럴 레이즈.gif",
    "category": "shoulder"
  },
  {
    "exerciseId": "chest-press-machine",
    "gif": "머신 숄더 프레스.gif",
    "category": "shoulder"
  },
  {
    "exerciseId": "incline-barbell-bench-press",
    "gif": "시티드 바벨 숄더 프레스.gif",
    "category": "shoulder"
  },
  {
    "exerciseId": "dumbbell-close-grip-press",
    "gif": "원 암 덤벨 숄더 프레스.gif",
    "category": "shoulder"
  },
  {
    "exerciseId": "cable-crossover",
    "gif": "케이블 페이스 풀.gif",
    "category": "shoulder"
  }
];

async function implementAdditionalGifs() {
  const safe = new SafeGifImplementation();
  
  console.log(`Implementing ${additionalMappings.length} additional GIFs...`);
  
  if (!safe.createBackup()) {
    console.error('Failed to create backup.');
    return;
  }

  const successful = [];
  const failed = [];

  for (const mapping of additionalMappings) {
    const sourcePath = `/mnt/c/Users/danny/Downloads/${mapping.category} exercises/${mapping.gif}`;
    const destPath = `./assets/exercise-gifs/${mapping.category}/${mapping.gif}`;
    
    console.log(`\nProcessing: ${mapping.exerciseId} -> ${mapping.gif}`);
    
    // Check if already done
    const dbContent = require('fs').readFileSync(safe.databasePath, 'utf-8');
    if (dbContent.includes(`'${destPath}'`)) {
      console.log('  ⏭️  Already updated');
      continue;
    }
    
    if (!safe.verifyGifExists(sourcePath)) {
      console.log(`  ❌ Source not found`);
      failed.push(mapping);
      continue;
    }

    const absoluteDestPath = path.join(__dirname, '..', destPath);
    if (safe.copyGifFile(sourcePath, absoluteDestPath)) {
      console.log(`  ✅ Copied GIF`);
      
      if (safe.updateExerciseGif(mapping.exerciseId, destPath)) {
        console.log(`  ✅ Updated database`);
        successful.push(mapping);
      } else {
        console.log(`  ❌ Failed to update database`);
        failed.push(mapping);
      }
    } else {
      console.log(`  ❌ Failed to copy`);
      failed.push(mapping);
    }
  }

  console.log(`\n=== Summary ===`);
  console.log(`✅ Successful: ${successful.length}`);
  console.log(`❌ Failed: ${failed.length}`);
}

implementAdditionalGifs();

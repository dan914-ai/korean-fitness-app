const path = require('path');
const { SafeGifImplementation } = require('./safeGifImplementation.ts');

// Verified mappings
const gifMappings = [
  {
    "exerciseId": "barbell-decline-bench-press",
    "gif": "디클라인 바벨 벤치프레스.gif",
    "category": "chest"
  },
  {
    "exerciseId": "dips",
    "gif": "딥스.gif",
    "category": "chest"
  },
  {
    "exerciseId": "chest-press-machine",
    "gif": "머신 체스트 프레스.gif",
    "category": "chest"
  },
  {
    "exerciseId": "barbell_bench_press",
    "gif": "바벨 벤치프레스.gif",
    "category": "chest"
  },
  {
    "exerciseId": "incline-barbell-bench-press",
    "gif": "바벨 인클라인 벤치 프레스.gif",
    "category": "chest"
  },
  {
    "exerciseId": "cable-crossover",
    "gif": "케이블 크로스오버.gif",
    "category": "chest"
  },
  {
    "exerciseId": "bent-over-dumbbell-row",
    "gif": "덤벨 로우.gif",
    "category": "back"
  },
  {
    "exerciseId": "barbell-row",
    "gif": "바벨 로우.gif",
    "category": "back"
  },
  {
    "exerciseId": "cable-row",
    "gif": "케이블 로우.gif",
    "category": "back"
  },
  {
    "exerciseId": "dumbbell-lateral-raise",
    "gif": "덤벨 레터럴 레이즈.gif",
    "category": "shoulder"
  },
  {
    "exerciseId": "barbell-shoulder-press",
    "gif": "바벨 숄더프레스.gif",
    "category": "shoulder"
  },
  {
    "exerciseId": "barbell-front-raise",
    "gif": "바벨 프론트 레이즈.gif",
    "category": "shoulder"
  },
  {
    "exerciseId": "seated-dumbbell-shoulder-press",
    "gif": "시티드 덤벨 숄더 프레스.gif",
    "category": "shoulder"
  },
  {
    "exerciseId": "arnold-press",
    "gif": "아놀드 프레스.gif",
    "category": "shoulder"
  }
];

async function implementAllGifs() {
  const safe = new SafeGifImplementation();
  
  console.log(`Starting implementation of ${gifMappings.length} GIFs...`);
  
  // Create backup
  if (!safe.createBackup()) {
    console.error('Failed to create backup. Aborting.');
    return;
  }

  const successful = [];
  const failed = [];

  for (const mapping of gifMappings) {
    const sourcePath = `/mnt/c/Users/danny/Downloads/${mapping.category} exercises/${mapping.gif}`;
    const destPath = `./assets/exercise-gifs/${mapping.category}/${mapping.gif}`;
    
    console.log(`\nProcessing: ${mapping.exerciseId} -> ${mapping.gif}`);
    
    // Check if already processed
    const dbContent = require('fs').readFileSync(safe.databasePath, 'utf-8');
    if (dbContent.includes(`'${destPath}'`)) {
      console.log('  ⏭️  Already updated, skipping');
      continue;
    }
    
    // Verify source
    if (!safe.verifyGifExists(sourcePath)) {
      console.log(`  ❌ Source not found`);
      failed.push(mapping);
      continue;
    }

    // Copy file
    const absoluteDestPath = path.join(__dirname, '..', destPath);
    if (safe.copyGifFile(sourcePath, absoluteDestPath)) {
      console.log(`  ✅ Copied GIF`);
      
      // Update database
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

  // Summary
  console.log(`\n=== Final Summary ===`);
  console.log(`✅ Successful: ${successful.length}`);
  console.log(`❌ Failed: ${failed.length}`);
  
  if (successful.length > 0) {
    console.log(`\nSuccessfully implemented:`);
    successful.forEach(s => console.log(`  - ${s.exerciseId} -> ${s.gif}`));
  }
  
  if (failed.length > 0) {
    console.log(`\nFailed:`);
    failed.forEach(f => console.log(`  - ${f.exerciseId} -> ${f.gif}`));
  }
}

implementAllGifs();

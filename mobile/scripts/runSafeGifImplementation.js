const path = require('path');
const { SafeGifImplementation } = require('./safeGifImplementation.ts');

// Exercise to GIF mappings
const gifMappings = [
  { exerciseId: 'barbell_bench_press', gif: '바벨 벤치프레스.gif', category: 'chest' },
  { exerciseId: 'dumbbell_bench_press', gif: '덤벨 벤치프레스.gif', category: 'chest' },
  { exerciseId: 'dips', gif: '딥스.gif', category: 'chest' },
  { exerciseId: 'lat_pulldown', gif: '랫 풀다운.gif', category: 'back' },
  { exerciseId: 'barbell_row', gif: '바벨 로우.gif', category: 'back' },
  { exerciseId: 'deadlift', gif: '데드리프트.gif', category: 'back' },
  { exerciseId: 'shoulder_press', gif: '바벨 숄더프레스.gif', category: 'shoulders' },
  { exerciseId: 'lateral_raise', gif: '덤벨 레터럴 레이즈.gif', category: 'shoulders' },
  { exerciseId: 'arnold_press', gif: '아놀드 프레스.gif', category: 'shoulders' }
];

async function implementGifsSafely() {
  const safe = new SafeGifImplementation();
  
  // Create backup first
  if (!safe.createBackup()) {
    console.error('❌ Failed to create backup. Aborting.');
    return;
  }

  const successful = [];
  const failed = [];

  for (const mapping of gifMappings) {
    const sourcePath = `/mnt/c/Users/danny/Downloads/${mapping.category} exercises/${mapping.gif}`;
    const destPath = `./assets/exercise-gifs/${mapping.category}/${mapping.gif}`;
    
    console.log(`\nProcessing: ${mapping.exerciseId}`);
    
    // Verify source exists
    const sourceExists = safe.verifyGifExists(sourcePath);
    if (!sourceExists) {
      console.log(`  ⚠️  Source not found: ${mapping.gif}`);
      failed.push(mapping);
      continue;
    }

    // Copy GIF file
    const absoluteDestPath = path.join(__dirname, '..', destPath);
    if (safe.copyGifFile(sourcePath, absoluteDestPath)) {
      console.log(`  ✅ Copied GIF file`);
      
      // Update database
      if (safe.updateExerciseGif(mapping.exerciseId, destPath)) {
        console.log(`  ✅ Updated database`);
        successful.push(mapping);
      } else {
        console.log(`  ❌ Failed to update database`);
        failed.push(mapping);
      }
    } else {
      console.log(`  ❌ Failed to copy GIF`);
      failed.push(mapping);
    }
  }

  // Report results
  console.log(`\n=== Implementation Summary ===`);
  console.log(`✅ Successful: ${successful.length}`);
  console.log(`❌ Failed: ${failed.length}`);
  
  if (safe.errors.length > 0) {
    console.log(`\n⚠️  Errors:`);
    safe.errors.forEach(err => console.log(`  - ${err}`));
  }
  
  if (safe.warnings.length > 0) {
    console.log(`\n⚠️  Warnings:`);
    safe.warnings.forEach(warn => console.log(`  - ${warn}`));
  }

  // Ask for rollback if there were failures
  if (failed.length > 0) {
    console.log(`\n⚠️  Some operations failed. You can rollback by running:`);
    console.log(`  node scripts/rollbackDatabase.js`);
  }
}

// Run the implementation
implementGifsSafely();

const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  'https://nwpyliujuimufkfjolsj.supabase.co',
  process.env.SUPABASE_ANON_KEY
);

async function deleteCorruptedFiles() {
  console.log('🗑️  Deleting corrupted files from Supabase...\n');

  // List of corrupted files to delete
  const corruptedFiles = [
    // 69 byte files (JSON errors)
    'back/close-grip-pull-up.gif',
    'back/scapular-pull-up.gif',
    'calves/donkey-calf-raise.gif',
    'calves/leg-press-calf-raise.gif',
    'compound/barbell-power-clean.gif',
    'forearms/forearm-push-up.gif',
    'forearms/hercules_hold.gif',
    'forearms/reverse-curl.gif',
    'glutes/dumbbell-hip-thrust.gif',
    'hamstrings/dumbbell-sumo-deadlift.gif',
    'hamstrings/mixed_grip_deadlift.gif',
    'pectorals/assisted-push-up.gif',
    'pectorals/deck_of_cards_pushups.gif',
    'pectorals/negative-push-up.gif',
    'pectorals/suicide_grip_bench_press.gif',
    
    // 70-75KB files (HTML pages)
    'back/rack_pull.gif',
    'hamstrings/block_pull_deadlift.gif',
    'hamstrings/kettlebell_deadlift.gif',
    'hamstrings/sumo_deadlift.gif',
    'pectorals/barbell_bench_press.gif',
    'quadriceps/barbell_squat.gif',
    'quadriceps/hack_squat.gif',
    'quadriceps/sissy_squat.gif',
    'quadriceps/zercher_squat.gif'
  ];

  let successCount = 0;
  let errorCount = 0;
  const errors = [];

  console.log(`📋 Attempting to delete ${corruptedFiles.length} corrupted files...\n`);

  for (const filePath of corruptedFiles) {
    try {
      console.log(`🗑️  Deleting: ${filePath}`);
      
      const { error } = await supabase.storage
        .from('exercise-gifs')
        .remove([filePath]);

      if (error) {
        console.log(`❌ Failed to delete ${filePath}: ${error.message}`);
        errors.push({ file: filePath, error: error.message });
        errorCount++;
      } else {
        console.log(`✅ Successfully deleted: ${filePath}`);
        successCount++;
      }
      
      // Small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 100));
      
    } catch (exception) {
      console.log(`❌ Exception deleting ${filePath}: ${exception.message}`);
      errors.push({ file: filePath, error: exception.message });
      errorCount++;
    }
  }

  console.log(`\n📊 DELETION SUMMARY:`);
  console.log(`✅ Successfully deleted: ${successCount} files`);
  console.log(`❌ Failed to delete: ${errorCount} files`);
  
  if (errors.length > 0) {
    console.log(`\n❌ ERRORS:`);
    errors.forEach(err => {
      console.log(`   - ${err.file}: ${err.error}`);
    });
  }

  return { successCount, errorCount, errors };
}

if (require.main === module) {
  deleteCorruptedFiles()
    .then(results => {
      console.log('\n🎉 Corrupted file deletion complete!');
      process.exit(0);
    })
    .catch(error => {
      console.error('❌ Deletion failed:', error);
      process.exit(1);
    });
}

module.exports = { deleteCorruptedFiles };
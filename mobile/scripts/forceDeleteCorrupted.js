const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  'https://nwpyliujuimufkfjolsj.supabase.co',
  process.env.SUPABASE_ANON_KEY
);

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

async function forceDelete() {
  console.log('🗑️  Force deleting corrupted files from Supabase...\n');
  
  let successCount = 0;
  let errorCount = 0;
  const stillExists = [];
  
  for (const filePath of corruptedFiles) {
    console.log(`\nProcessing: ${filePath}`);
    
    try {
      // First, try to delete
      const { error: deleteError } = await supabase.storage
        .from('exercise-gifs')
        .remove([filePath]);
      
      if (deleteError) {
        console.log(`  ❌ Delete failed: ${deleteError.message}`);
        
        // Try alternative approach - delete with URL encoding
        const encodedPath = encodeURIComponent(filePath);
        const { error: retryError } = await supabase.storage
          .from('exercise-gifs')
          .remove([encodedPath]);
          
        if (retryError) {
          console.log(`  ❌ Retry failed: ${retryError.message}`);
          errorCount++;
        } else {
          console.log(`  ✅ Deleted with encoding`);
          successCount++;
        }
      } else {
        console.log(`  ✅ Deleted successfully`);
        successCount++;
      }
      
      // Verify deletion
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const [folder, filename] = filePath.split('/');
      const { data: checkFiles } = await supabase.storage
        .from('exercise-gifs')
        .list(folder, { search: filename });
      
      if (checkFiles && checkFiles.some(f => f.name === filename)) {
        console.log(`  ⚠️  File still exists after deletion!`);
        stillExists.push(filePath);
      } else {
        console.log(`  ✅ Verified: File is gone`);
      }
      
    } catch (err) {
      console.log(`  ❌ Exception: ${err.message}`);
      errorCount++;
    }
    
    // Rate limiting delay
    await new Promise(resolve => setTimeout(resolve, 200));
  }
  
  console.log('\n📊 FINAL RESULTS:');
  console.log(`  Attempted: ${corruptedFiles.length} files`);
  console.log(`  Successful: ${successCount}`);
  console.log(`  Failed: ${errorCount}`);
  console.log(`  Still exist: ${stillExists.length}`);
  
  if (stillExists.length > 0) {
    console.log('\n⚠️  Files that still exist:');
    stillExists.forEach(f => console.log(`  - ${f}`));
    
    console.log('\n💡 These files might be protected or require manual deletion in Supabase dashboard');
  }
}

forceDelete();
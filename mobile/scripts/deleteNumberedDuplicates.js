const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  'https://nwpyliujuimufkfjolsj.supabase.co',
  process.env.SUPABASE_ANON_KEY
);

async function deleteNumberedDuplicates() {
  console.log('🗑️  Deleting numbered duplicate files from Supabase...\n');

  // List of numbered duplicate files to delete
  const numberedDuplicates = [
    'biceps/dumbbell-bicep-curl-2.gif',
    'calves/seated-calf-raise-2.gif',
    'calves/leg-press-calf-raise-2.gif',
    'pectorals/cable-crossover-2.gif',
    'pectorals/dips-2.gif',
    'pectorals/incline-barbell-bench-press-2.gif',
    'quadriceps/bulgarian-split-squat-2.gif',
    'quadriceps/dumbbell-squat-2.gif',
    'quadriceps/landmine-squat-2.gif',
    'quadriceps/leg-extension-2.gif',
    'quadriceps/smith-machine-squat-2.gif',
    'quadriceps/smith-machine-squat-1754132897721.gif', // This weird numbered one too
    'traps/barbell-shrug-2.gif',
    'triceps/dumbbell-tricep-extension-2.gif',
    'triceps/dumbbell-tricep-kickback-2.gif',
    'triceps/machine-tricep-extension-2.gif'
  ];

  let successCount = 0;
  let errorCount = 0;
  const errors = [];

  console.log(`📋 Attempting to delete ${numberedDuplicates.length} numbered duplicate files...\n`);

  for (const filePath of numberedDuplicates) {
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

  // Calculate space saved (approximate)
  const avgFileSizeMB = 5; // Average GIF size
  const spaceSavedMB = successCount * avgFileSizeMB;
  console.log(`\n💾 Approximate space saved: ${spaceSavedMB}MB`);

  return { successCount, errorCount, errors };
}

if (require.main === module) {
  deleteNumberedDuplicates()
    .then(results => {
      console.log('\n🎉 Numbered duplicate deletion complete!');
      process.exit(0);
    })
    .catch(error => {
      console.error('❌ Deletion failed:', error);
      process.exit(1);
    });
}

module.exports = { deleteNumberedDuplicates };
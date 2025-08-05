const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');

const supabase = createClient(
  'https://nwpyliujuimufkfjolsj.supabase.co',
  process.env.SUPABASE_ANON_KEY
);

async function cleanupRootDirectory() {
  console.log('🧹 CLEANING UP ROOT DIRECTORY\n');
  console.log('================================\n');

  try {
    // Load the analysis results
    const analysisData = JSON.parse(fs.readFileSync('supabase-duplicates.json', 'utf8'));
    const { duplicates, uniqueToRoot } = analysisData;

    console.log(`📊 Found ${duplicates.length} duplicate files to delete from root`);
    console.log(`📊 Found ${uniqueToRoot.length} unique files to handle\n`);

    // First, handle the unique files that need to be moved
    console.log('🟡 HANDLING UNIQUE FILES:\n');
    
    const fileCategories = {
      'concentration-curl.gif': 'biceps',
      'diamond-pushup.gif': 'pectorals',
      'seated-calf-raise.gif': 'calves',
      'single-leg-calf-raise.gif': 'calves',
      'smith-machine-calf-raise.gif': 'calves',
      'test-barbell-squat.gif': null, // Delete this test file
      'upright_row.gif': 'deltoids'
    };

    for (const file of uniqueToRoot) {
      const targetFolder = fileCategories[file];
      
      if (targetFolder === null) {
        // Delete test file
        console.log(`🗑️  Deleting test file: ${file}`);
        const { error } = await supabase.storage
          .from('exercise-gifs')
          .remove([file]);
        
        if (error) {
          console.log(`   ❌ Error: ${error.message}`);
        } else {
          console.log(`   ✅ Deleted successfully`);
        }
      } else if (targetFolder) {
        // Move to appropriate folder
        console.log(`📦 Moving ${file} to ${targetFolder}/`);
        
        // First, download the file
        const { data: fileData, error: downloadError } = await supabase.storage
          .from('exercise-gifs')
          .download(file);
        
        if (downloadError) {
          console.log(`   ❌ Download error: ${downloadError.message}`);
          continue;
        }

        // Upload to the correct folder
        const { error: uploadError } = await supabase.storage
          .from('exercise-gifs')
          .upload(`${targetFolder}/${file}`, fileData, {
            contentType: 'image/gif',
            upsert: true
          });

        if (uploadError) {
          console.log(`   ❌ Upload error: ${uploadError.message}`);
          continue;
        }

        // Delete from root
        const { error: deleteError } = await supabase.storage
          .from('exercise-gifs')
          .remove([file]);

        if (deleteError) {
          console.log(`   ⚠️  Moved but couldn't delete from root: ${deleteError.message}`);
        } else {
          console.log(`   ✅ Moved successfully`);
        }
      }
    }

    // Now delete all duplicates from root
    console.log('\n🔴 DELETING DUPLICATE FILES FROM ROOT:\n');
    
    // Process in batches of 10
    const batchSize = 10;
    let deletedCount = 0;
    
    for (let i = 0; i < duplicates.length; i += batchSize) {
      const batch = duplicates.slice(i, i + batchSize);
      const filesToDelete = batch.map(item => item.file);
      
      console.log(`Deleting batch ${Math.floor(i/batchSize) + 1}/${Math.ceil(duplicates.length/batchSize)}...`);
      
      const { error } = await supabase.storage
        .from('exercise-gifs')
        .remove(filesToDelete);
      
      if (error) {
        console.log(`❌ Batch error: ${error.message}`);
        // Try individual deletion
        for (const item of batch) {
          const { error: singleError } = await supabase.storage
            .from('exercise-gifs')
            .remove([item.file]);
          
          if (!singleError) {
            deletedCount++;
          }
        }
      } else {
        deletedCount += batch.length;
        console.log(`✅ Batch deleted successfully`);
      }
      
      // Small delay between batches
      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    console.log(`\n✅ CLEANUP COMPLETE!`);
    console.log(`   - Deleted ${deletedCount}/${duplicates.length} duplicate files`);
    console.log(`   - Moved/handled ${uniqueToRoot.length} unique files`);
    console.log(`\n🎯 Root directory should now be clean!`);

  } catch (error) {
    console.error('Error:', error);
  }
}

// Add confirmation prompt
const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('⚠️  WARNING: This will delete 167 files from the root directory!');
console.log('These files already exist in organized folders.\n');

readline.question('Do you want to proceed? (yes/no): ', (answer) => {
  if (answer.toLowerCase() === 'yes') {
    cleanupRootDirectory().then(() => {
      readline.close();
    });
  } else {
    console.log('Operation cancelled.');
    readline.close();
  }
});
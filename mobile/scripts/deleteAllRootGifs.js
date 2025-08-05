const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  'https://nwpyliujuimufkfjolsj.supabase.co',
  process.env.SUPABASE_ANON_KEY
);

async function deleteAllRootGifs() {
  console.log('🗑️  DELETING ALL GIF FILES FROM ROOT DIRECTORY\n');
  console.log('============================================\n');

  try {
    // Get all items in root
    const { data: rootItems, error: listError } = await supabase.storage
      .from('exercise-gifs')
      .list('', { limit: 1000 });

    if (listError) {
      console.error('Error listing files:', listError);
      return;
    }

    // Filter only GIF files
    const gifFiles = rootItems.filter(item => item.name.endsWith('.gif'));
    
    console.log(`📊 Found ${gifFiles.length} GIF files to delete from root\n`);

    if (gifFiles.length === 0) {
      console.log('✅ Root directory is already clean!');
      return;
    }

    // Delete files one by one with progress tracking
    let successCount = 0;
    let failCount = 0;
    
    for (let i = 0; i < gifFiles.length; i++) {
      const file = gifFiles[i];
      process.stdout.write(`\rDeleting ${i + 1}/${gifFiles.length}: ${file.name.padEnd(40)}`);
      
      try {
        const { error } = await supabase.storage
          .from('exercise-gifs')
          .remove([file.name]);
        
        if (error) {
          failCount++;
          console.log(`\n❌ Failed to delete ${file.name}: ${error.message}`);
        } else {
          successCount++;
        }
      } catch (err) {
        failCount++;
        console.log(`\n❌ Exception deleting ${file.name}: ${err.message}`);
      }
      
      // Small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 100));
    }

    console.log('\n\n✅ CLEANUP COMPLETE!');
    console.log(`   - Successfully deleted: ${successCount} files`);
    console.log(`   - Failed to delete: ${failCount} files`);
    
    // Verify cleanup
    const { data: remainingItems } = await supabase.storage
      .from('exercise-gifs')
      .list('', { limit: 1000 });
    
    const remainingGifs = remainingItems.filter(item => item.name.endsWith('.gif'));
    console.log(`\n📊 Remaining GIF files in root: ${remainingGifs.length}`);

  } catch (error) {
    console.error('Error:', error);
  }
}

// Run the deletion
deleteAllRootGifs();
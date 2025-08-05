const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  'https://nwpyliujuimufkfjolsj.supabase.co',
  process.env.SUPABASE_ANON_KEY
);

async function checkThumbnailStructure() {
  console.log('🔍 Checking exercise-thumbnails bucket structure...\n');
  
  try {
    // List folders in thumbnails bucket
    const { data: folders, error: foldersError } = await supabase.storage
      .from('exercise-thumbnails')
      .list();
    
    if (foldersError) {
      console.error('❌ Error listing folders:', foldersError);
      return;
    }
    
    console.log('📁 Folders in exercise-thumbnails:', folders.map(f => f.name).join(', '));
    
    // Check a few folders
    for (const folder of folders.slice(0, 3)) {
      const { data: files, error } = await supabase.storage
        .from('exercise-thumbnails')
        .list(folder.name);
      
      if (!error && files) {
        console.log(`\n📁 ${folder.name}:`);
        console.log(`   Files: ${files.length}`);
        if (files.length > 0) {
          console.log(`   Examples: ${files.slice(0, 3).map(f => f.name).join(', ')}`);
        }
      }
    }
    
    // Check specific thumbnail
    console.log('\n🔍 Checking specific thumbnail:');
    const testUrl = 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/pectorals/barbell-bench-press-thumb.jpg';
    console.log('Test URL:', testUrl);
    
    // Try to download
    const { data, error } = await supabase.storage
      .from('exercise-thumbnails')
      .download('pectorals/barbell-bench-press-thumb.jpg');
    
    if (error) {
      console.log('❌ Download error:', error.message);
    } else {
      console.log('✅ Download successful, size:', data.size, 'bytes');
    }
    
  } catch (err) {
    console.error('❌ Exception:', err.message);
  }
}

checkThumbnailStructure();
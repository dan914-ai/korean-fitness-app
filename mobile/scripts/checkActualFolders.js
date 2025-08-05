const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  'https://nwpyliujuimufkfjolsj.supabase.co',
  process.env.SUPABASE_ANON_KEY
);

async function checkFolders() {
  console.log('🔍 Checking actual folder names in exercise-gifs bucket...\n');
  
  try {
    const { data: folders, error } = await supabase.storage
      .from('exercise-gifs')
      .list();
    
    if (error) {
      console.error('❌ Error:', error);
      return;
    }
    
    console.log('📁 Actual folders:', folders.map(f => f.name).join(', '));
    
    // Check if specific folders exist
    const testFolders = ['abdominals', 'abs'];
    for (const folder of testFolders) {
      const { data, error } = await supabase.storage
        .from('exercise-gifs')
        .list(folder);
      
      if (error) {
        console.log(`\n❌ Folder "${folder}": Does not exist or error`);
      } else {
        console.log(`\n✅ Folder "${folder}": Exists with ${data.length} files`);
        if (data.length > 0) {
          console.log(`   Examples: ${data.slice(0, 3).map(f => f.name).join(', ')}`);
        }
      }
    }
    
    // Check specific file
    console.log('\n🔍 Checking specific file with correct path:');
    const { data: absFiles, error: absError } = await supabase.storage
      .from('exercise-gifs')
      .list('abs');
    
    if (!absError && absFiles) {
      const hasThumbnail = absFiles.find(f => f.name === 'alternate-heel-touches-thumb.jpg');
      console.log('alternate-heel-touches-thumb.jpg exists in abs folder?', !!hasThumbnail);
      
      // List all thumbnail files
      const thumbnails = absFiles.filter(f => f.name.includes('-thumb.jpg'));
      console.log(`\nThumbnails in abs folder: ${thumbnails.length}`);
      if (thumbnails.length > 0) {
        console.log('Examples:', thumbnails.slice(0, 5).map(f => f.name).join(', '));
      }
    }
    
  } catch (err) {
    console.error('❌ Exception:', err.message);
  }
}

checkFolders();
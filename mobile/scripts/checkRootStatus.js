const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  'https://nwpyliujuimufkfjolsj.supabase.co',
  process.env.SUPABASE_ANON_KEY
);

async function checkRootStatus() {
  console.log('🔍 CHECKING ROOT DIRECTORY STATUS\n');
  
  try {
    const { data, error } = await supabase.storage
      .from('exercise-gifs')
      .list('', { limit: 1000 });
    
    if (error) {
      console.error('Error:', error);
      return;
    }
    
    const gifFiles = data.filter(item => item.name.endsWith('.gif'));
    const folders = data.filter(item => !item.name.endsWith('.gif'));
    
    console.log('📊 ROOT DIRECTORY SUMMARY:');
    console.log(`   - Folders: ${folders.length}`);
    console.log(`   - GIF files: ${gifFiles.length}`);
    
    if (gifFiles.length > 0) {
      console.log('\n📄 Remaining GIF files in root:');
      gifFiles.forEach(file => {
        console.log(`   - ${file.name}`);
      });
    } else {
      console.log('\n✅ Root directory is clean! No GIF files remain.');
    }
    
    console.log('\n📁 Folders in root:');
    folders.slice(0, 20).forEach(folder => {
      console.log(`   - ${folder.name}`);
    });
    
  } catch (error) {
    console.error('Error:', error);
  }
}

checkRootStatus();
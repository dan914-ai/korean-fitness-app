const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  'https://nwpyliujuimufkfjolsj.supabase.co',
  process.env.SUPABASE_ANON_KEY
);

async function checkThumbnails() {
  console.log('🔍 Checking created thumbnails...\n');
  
  let totalGifs = 0;
  let totalThumbnails = 0;
  
  try {
    const { data: folders, error } = await supabase.storage
      .from('exercise-gifs')
      .list();
    
    if (error) throw error;
    
    for (const folder of folders) {
      if (!folder.name || folder.name.includes('.')) continue;
      
      const { data: files } = await supabase.storage
        .from('exercise-gifs')
        .list(folder.name);
      
      if (!files) continue;
      
      const gifs = files.filter(f => f.name.endsWith('.gif'));
      const thumbnails = files.filter(f => f.name.endsWith('-thumb.jpg'));
      
      totalGifs += gifs.length;
      totalThumbnails += thumbnails.length;
      
      if (gifs.length > 0) {
        console.log(`${folder.name}: ${thumbnails.length}/${gifs.length} thumbnails (${Math.round(thumbnails.length/gifs.length*100)}%)`);
      }
    }
    
    console.log('\n📊 Total Summary:');
    console.log(`  GIF files: ${totalGifs}`);
    console.log(`  Thumbnails created: ${totalThumbnails}`);
    console.log(`  Coverage: ${Math.round(totalThumbnails/totalGifs*100)}%`);
    
  } catch (error) {
    console.error('❌ Error:', error);
  }
}

checkThumbnails();
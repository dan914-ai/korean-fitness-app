const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  'https://nwpyliujuimufkfjolsj.supabase.co',
  process.env.SUPABASE_ANON_KEY
);

async function findMissingThumbnails() {
  console.log('🔍 Finding exercises with valid GIFs but missing thumbnails...\n');
  
  const { data: folders } = await supabase.storage
    .from('exercise-gifs')
    .list();
  
  const missingThumbnails = [];
  let totalValid = 0;
  let totalThumbnails = 0;
  
  for (const folder of folders || []) {
    if (!folder.name || folder.name.includes('.')) continue;
    
    console.log(`📁 Processing ${folder.name}...`);
    
    const { data: files } = await supabase.storage
      .from('exercise-gifs')
      .list(folder.name);
    
    if (!files) continue;
    
    const gifs = files.filter(f => f.name.endsWith('.gif'));
    const thumbs = files.filter(f => f.name.endsWith('-thumb.jpg'));
    
    // Find valid GIFs (not corrupted)
    const validGifs = gifs.filter(gif => {
      const size = gif.metadata?.size || 0;
      return size > 75000 || (size > 100 && size < 70000); // Valid size ranges
    });
    
    totalValid += validGifs.length;
    totalThumbnails += thumbs.length;
    
    // Find GIFs without thumbnails
    const gifsWithoutThumbs = validGifs.filter(gif => {
      const expectedThumbName = gif.name.replace('.gif', '-thumb.jpg');
      return !thumbs.some(thumb => thumb.name === expectedThumbName);
    });
    
    if (gifsWithoutThumbs.length > 0) {
      console.log(`  Missing ${gifsWithoutThumbs.length} thumbnails:`);
      gifsWithoutThumbs.forEach(gif => {
        const sizeMB = ((gif.metadata?.size || 0) / 1024 / 1024).toFixed(2);
        console.log(`    - ${gif.name} (${sizeMB}MB)`);
        missingThumbnails.push({
          folder: folder.name,
          file: gif.name,
          size: gif.metadata?.size || 0,
          path: `${folder.name}/${gif.name}`
        });
      });
    } else {
      console.log(`  ✅ All thumbnails present`);
    }
  }
  
  console.log('\n📊 SUMMARY:');
  console.log(`  Total valid GIFs: ${totalValid}`);
  console.log(`  Existing thumbnails: ${totalThumbnails}`);
  console.log(`  Missing thumbnails: ${missingThumbnails.length}`);
  console.log(`  Current coverage: ${Math.round(totalThumbnails/totalValid*100)}%`);
  
  if (missingThumbnails.length > 0) {
    // Group by folder for easier processing
    const byFolder = {};
    missingThumbnails.forEach(item => {
      if (!byFolder[item.folder]) byFolder[item.folder] = [];
      byFolder[item.folder].push(item.file);
    });
    
    console.log('\n📋 Missing thumbnails by folder:');
    Object.entries(byFolder).forEach(([folder, files]) => {
      console.log(`  ${folder}: ${files.length} files`);
    });
    
    // Save list for thumbnail generation
    require('fs').writeFileSync(
      './scripts/exercises-needing-thumbnails.json',
      JSON.stringify(missingThumbnails, null, 2)
    );
    
    console.log('\n✅ Saved list to exercises-needing-thumbnails.json');
  }
  
  return missingThumbnails;
}

findMissingThumbnails();
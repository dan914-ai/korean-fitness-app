const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  'https://nwpyliujuimufkfjolsj.supabase.co',
  process.env.SUPABASE_ANON_KEY
);

async function countSmallFiles() {
  console.log('📊 Analyzing file sizes in exercise-gifs bucket...\n');
  
  const { data: folders } = await supabase.storage
    .from('exercise-gifs')
    .list();
  
  let sizeCategories = {
    '69 bytes exactly': [],
    '1-100 bytes': [],
    '70-75 KB': [],
    '1-10 KB': [],
    '10-100 KB': [],
    '100-500 KB': [],
    '500KB-1MB': [],
    '1MB+': []
  };
  
  let totalGifs = 0;
  
  for (const folder of folders) {
    if (!folder.name || folder.name.includes('.')) continue;
    
    const { data: files } = await supabase.storage
      .from('exercise-gifs')
      .list(folder.name);
    
    if (!files) continue;
    
    for (const file of files) {
      if (!file.name.endsWith('.gif')) continue;
      
      totalGifs++;
      const size = file.metadata?.size || 0;
      const path = `${folder.name}/${file.name}`;
      
      // Categorize by size
      if (size === 69) {
        sizeCategories['69 bytes exactly'].push(path);
      }
      if (size <= 100) {
        sizeCategories['1-100 bytes'].push(path);
      } else if (size >= 70000 && size <= 75000) {
        sizeCategories['70-75 KB'].push(path);
      } else if (size < 10000) {
        sizeCategories['1-10 KB'].push(path);
      } else if (size < 100000) {
        sizeCategories['10-100 KB'].push(path);
      } else if (size < 500000) {
        sizeCategories['100-500 KB'].push(path);
      } else if (size < 1000000) {
        sizeCategories['500KB-1MB'].push(path);
      } else {
        sizeCategories['1MB+'].push(path);
      }
    }
  }
  
  console.log(`Total GIF files: ${totalGifs}\n`);
  console.log('File size distribution:');
  console.log('======================');
  
  Object.entries(sizeCategories).forEach(([category, files]) => {
    if (files.length > 0) {
      console.log(`\n${category}: ${files.length} files (${(files.length/totalGifs*100).toFixed(1)}%)`);
      if (category === '69 bytes exactly' || category === '1-100 bytes' || category === '70-75 KB') {
        console.log('  These are likely corrupted:');
        files.slice(0, 5).forEach(f => console.log(`    - ${f}`));
        if (files.length > 5) {
          console.log(`    ... and ${files.length - 5} more`);
        }
      }
    }
  });
  
  const suspiciousCount = sizeCategories['69 bytes exactly'].length + sizeCategories['70-75 KB'].length;
  console.log(`\n🚨 Total suspicious files: ${suspiciousCount} (${(suspiciousCount/totalGifs*100).toFixed(1)}%)`);
  console.log(`   - ${sizeCategories['69 bytes exactly'].length} files are exactly 69 bytes`);
  console.log(`   - ${sizeCategories['70-75 KB'].length} files are 70-75 KB (likely HTML)`);
}

countSmallFiles();
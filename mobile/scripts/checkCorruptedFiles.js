const { createClient } = require('@supabase/supabase-js');
const https = require('https');

const supabase = createClient(
  'https://nwpyliujuimufkfjolsj.supabase.co',
  process.env.SUPABASE_ANON_KEY
);

async function downloadFile(url) {
  return new Promise((resolve) => {
    const chunks = [];
    https.get(url, (response) => {
      response.on('data', chunk => chunks.push(chunk));
      response.on('end', () => resolve(Buffer.concat(chunks)));
      response.on('error', () => resolve(null));
    }).on('error', () => resolve(null));
  });
}

async function checkCorruptedFiles() {
  console.log('🔍 Checking corrupted files...\n');
  
  // Get all folders
  const { data: folders } = await supabase.storage
    .from('exercise-gifs')
    .list();
  
  let corruptedFiles = [];
  let htmlFiles = [];
  let smallFiles = [];
  
  for (const folder of folders) {
    if (!folder.name || folder.name.includes('.')) continue;
    
    const { data: files } = await supabase.storage
      .from('exercise-gifs')
      .list(folder.name);
    
    if (!files) continue;
    
    for (const file of files) {
      if (!file.name.endsWith('.gif')) continue;
      
      // Check suspicious file sizes
      if (file.metadata?.size === 69) {
        smallFiles.push(`${folder.name}/${file.name}`);
      } else if (file.metadata?.size >= 70000 && file.metadata?.size <= 75000) {
        htmlFiles.push({
          path: `${folder.name}/${file.name}`,
          size: file.metadata.size
        });
      }
    }
  }
  
  console.log(`📊 Found ${smallFiles.length} files with 69 bytes (likely JSON errors)`);
  console.log(`📊 Found ${htmlFiles.length} files between 70-75KB (likely HTML pages)\n`);
  
  // Check content of a 69-byte file
  if (smallFiles.length > 0) {
    console.log('📝 Checking 69-byte file content:');
    const testFile = smallFiles[0];
    const url = `https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/${testFile}`;
    const content = await downloadFile(url);
    console.log(`  File: ${testFile}`);
    console.log(`  Content: ${content.toString()}\n`);
  }
  
  // List all corrupted files
  console.log('❌ Corrupted files (69 bytes):');
  smallFiles.forEach(f => console.log(`  - ${f}`));
  
  console.log('\n❌ HTML files (70-75KB):');
  htmlFiles.forEach(f => console.log(`  - ${f.path} (${f.size} bytes)`));
  
  // Count by muscle group
  console.log('\n📊 Corrupted files by muscle group:');
  const byGroup = {};
  [...smallFiles, ...htmlFiles.map(f => f.path)].forEach(path => {
    const group = path.split('/')[0];
    byGroup[group] = (byGroup[group] || 0) + 1;
  });
  
  Object.entries(byGroup).forEach(([group, count]) => {
    console.log(`  ${group}: ${count} files`);
  });
  
  return { smallFiles, htmlFiles: htmlFiles.map(f => f.path) };
}

checkCorruptedFiles().then(({ smallFiles, htmlFiles }) => {
  console.log(`\n💡 Solution: Delete these ${smallFiles.length + htmlFiles.length} corrupted files and re-upload proper GIFs`);
});
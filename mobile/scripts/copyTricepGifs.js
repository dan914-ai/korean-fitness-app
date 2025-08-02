const fs = require('fs');
const path = require('path');

function copyTricepGifs() {
  const sourceDir = '/mnt/c/Users/danny/Downloads/tricep exercises';
  const destDir = path.join(__dirname, '../assets/exercise-gifs/arms');
  
  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }
  
  const files = fs.readdirSync(sourceDir);
  const gifFiles = files.filter(file => file.endsWith('.gif'));
  
  let copiedCount = 0;
  for (const file of gifFiles) {
    const sourcePath = path.join(sourceDir, file);
    const destPath = path.join(destDir, file);
    
    try {
      fs.copyFileSync(sourcePath, destPath);
      copiedCount++;
      console.log(`✅ Copied: ${file}`);
    } catch (error) {
      console.log(`❌ Failed to copy ${file}: ${error.message}`);
    }
  }
  
  console.log(`\n✅ Copied ${copiedCount} tricep exercise GIFs to arms folder`);
}

copyTricepGifs();
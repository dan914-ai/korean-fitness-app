const fs = require('fs');
const path = require('path');

function implementLegsGifs() {
  const sourceDir = '/mnt/c/Users/danny/Downloads/legs';
  const destDir = path.join(__dirname, '../assets/exercise-gifs/legs');
  
  // Create backup
  const databasePath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
  const backupPath = databasePath.replace('.ts', `.backup-legs-${new Date().toISOString().replace(/:/g, '-')}.ts`);
  fs.copyFileSync(databasePath, backupPath);
  console.log(`✅ Backup created: ${backupPath}`);
  
  // Copy GIFs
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
  
  console.log(`\n✅ Copied ${copiedCount} leg exercise GIFs\n`);
  console.log('Next: Add exercises to database using newLegsExercises.ts');
}

implementLegsGifs();
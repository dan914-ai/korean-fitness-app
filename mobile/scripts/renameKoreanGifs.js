const fs = require('fs');
const path = require('path');

// Load complete mapping
const mapping = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'korean-to-english-mapping-complete.json'), 'utf8')
);

const basePath = path.join(__dirname, '../assets/exercise-gifs');

console.log('=== Renaming Korean GIF Files to English ===\n');

let renamedCount = 0;
let skippedCount = 0;
let errorCount = 0;

// Process each mapping
mapping.mappings.forEach(item => {
  if (!item.englishName) {
    console.log(`⚠️  No English name for: ${item.fileName}`);
    skippedCount++;
    return;
  }
  
  const sourcePath = path.join(basePath, item.filePath);
  const targetPath = path.join(basePath, item.directory, item.newFileName);
  
  try {
    // Check if source exists
    if (!fs.existsSync(sourcePath)) {
      console.log(`❌ Source not found: ${item.filePath}`);
      errorCount++;
      return;
    }
    
    // Check if target already exists
    if (fs.existsSync(targetPath)) {
      console.log(`⚠️  Target already exists: ${item.directory}/${item.newFileName}`);
      // Check if they're the same file
      const sourceStats = fs.statSync(sourcePath);
      const targetStats = fs.statSync(targetPath);
      
      if (sourceStats.size === targetStats.size) {
        // Likely the same file, remove the Korean version
        fs.unlinkSync(sourcePath);
        console.log(`   → Removed duplicate Korean file: ${item.fileName}`);
        renamedCount++;
      } else {
        console.log(`   → Skipping, different file sizes`);
        skippedCount++;
      }
      return;
    }
    
    // Rename the file
    fs.renameSync(sourcePath, targetPath);
    console.log(`✅ Renamed: ${item.fileName} → ${item.newFileName}`);
    renamedCount++;
    
  } catch (error) {
    console.error(`❌ Failed to rename ${item.fileName}: ${error.message}`);
    errorCount++;
  }
});

// Check for any remaining Korean files
console.log('\n=== Checking for Remaining Korean Files ===\n');

const directories = fs.readdirSync(basePath).filter(item => {
  const fullPath = path.join(basePath, item);
  return fs.statSync(fullPath).isDirectory() && item !== 'all';
});

let remainingKorean = 0;
directories.forEach(dir => {
  const dirPath = path.join(basePath, dir);
  const files = fs.readdirSync(dirPath).filter(f => f.endsWith('.gif'));
  
  files.forEach(file => {
    if (/[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/.test(file)) {
      console.log(`  Still Korean: ${dir}/${file}`);
      remainingKorean++;
    }
  });
});

if (remainingKorean === 0) {
  console.log('None! All Korean files have been renamed.');
}

// Summary
console.log('\n=== Summary ===');
console.log(`Files renamed: ${renamedCount}`);
console.log(`Files skipped: ${skippedCount}`);
console.log(`Errors: ${errorCount}`);
console.log(`Remaining Korean files: ${remainingKorean}`);
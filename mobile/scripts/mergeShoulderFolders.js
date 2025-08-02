const fs = require('fs');
const path = require('path');

const basePath = path.join(__dirname, '../assets/exercise-gifs');
const sourcePath = path.join(basePath, 'shoulder');
const targetPath = path.join(basePath, 'shoulders');

console.log('=== Merging shoulder/ into shoulders/ ===\n');

let movedCount = 0;
let skippedCount = 0;
let errorCount = 0;

// Get all files from shoulder/
const files = fs.readdirSync(sourcePath).filter(f => f.endsWith('.gif'));

console.log(`Found ${files.length} files in shoulder/ to merge\n`);

// Move each file
files.forEach(file => {
  const sourceFile = path.join(sourcePath, file);
  const targetFile = path.join(targetPath, file);
  
  try {
    // Check if file already exists in target
    if (fs.existsSync(targetFile)) {
      console.log(`⚠️  Already exists in shoulders/: ${file}`);
      skippedCount++;
    } else {
      // Move the file
      fs.renameSync(sourceFile, targetFile);
      console.log(`✅ Moved: ${file}`);
      movedCount++;
    }
  } catch (error) {
    console.error(`❌ Failed to move ${file}: ${error.message}`);
    errorCount++;
  }
});

// Remove the empty shoulder/ directory if all files were moved
try {
  const remainingFiles = fs.readdirSync(sourcePath);
  if (remainingFiles.length === 0) {
    fs.rmdirSync(sourcePath);
    console.log('\n✅ Removed empty shoulder/ directory');
  } else {
    console.log(`\n⚠️  shoulder/ directory still contains ${remainingFiles.length} files`);
  }
} catch (error) {
  console.error(`\n❌ Failed to remove shoulder/ directory: ${error.message}`);
}

// Summary
console.log('\n=== Summary ===');
console.log(`Files moved: ${movedCount}`);
console.log(`Files skipped (already exist): ${skippedCount}`);
console.log(`Errors: ${errorCount}`);

// Count total files in shoulders/
const totalFiles = fs.readdirSync(targetPath).filter(f => f.endsWith('.gif')).length;
console.log(`\nTotal files now in shoulders/: ${totalFiles}`);
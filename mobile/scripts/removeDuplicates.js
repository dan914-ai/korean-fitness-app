const fs = require('fs');
const path = require('path');

// Base path for GIFs
const basePath = path.join(__dirname, '../assets/exercise-gifs');

// List of duplicates to remove (from the all/ folder)
const duplicatesToRemove = [
  'all/arnold-press.gif',
  'all/barbell-pullover.gif',
  'all/barbell-row.gif',
  'all/bent-over-dumbbell-row.gif',
  'all/cable-row.gif',
  'all/close-grip-lat-pulldown.gif',
  'all/face-pull.gif',
  'all/t-bar-row.gif',
  'all/wide-grip-lat-pulldown.gif'
];

console.log('=== Removing Duplicate GIF Files ===\n');

let removedCount = 0;
let failedCount = 0;

duplicatesToRemove.forEach(filePath => {
  const fullPath = path.join(basePath, filePath);
  
  try {
    if (fs.existsSync(fullPath)) {
      fs.unlinkSync(fullPath);
      console.log(`✅ Removed: ${filePath}`);
      removedCount++;
    } else {
      console.log(`⚠️  Not found: ${filePath}`);
    }
  } catch (error) {
    console.error(`❌ Failed to remove ${filePath}: ${error.message}`);
    failedCount++;
  }
});

console.log('\n=== Summary ===');
console.log(`Total files to remove: ${duplicatesToRemove.length}`);
console.log(`Successfully removed: ${removedCount}`);
console.log(`Failed to remove: ${failedCount}`);
console.log(`\n✨ Duplicate removal complete!`);
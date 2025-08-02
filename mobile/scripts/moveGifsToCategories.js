const fs = require('fs');
const path = require('path');

// Base paths
const basePath = path.join(__dirname, '../assets/exercise-gifs');
const allPath = path.join(basePath, 'all');

// Load categorization
const categorization = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'gif-categorization.json'), 'utf8')
);

// Manual categorization for uncategorized files
const manualCategories = {
  chest: ['barbell_bench_press.gif', 'deck_of_cards_pushups.gif', 'pin-press.gif', 'suicide_grip_bench_press.gif'],
  back: ['rack_pull.gif', 'band-pull-apart.gif', 'cable-pull-through.gif'],
  shoulders: ['barbell-power-clean.gif', 'hang-clean.gif', 'hang-clean-and-jerk.gif', 'kettlebell-clean-and-jerk.gif'],
  arms: ['dead-hang.gif', 'hercules_hold.gif'],
  cardio: ['crossfit-cluster.gif', 'muscle-up.gif', 'ring-muscle-up.gif'],
  legs: ['half-knee-bends.gif']
};

console.log('=== Moving GIF Files to Proper Categories ===\n');

let movedCount = 0;
let errorCount = 0;

// Function to move file
function moveFile(fileName, category) {
  const sourcePath = path.join(allPath, fileName);
  const targetDir = path.join(basePath, category);
  const targetPath = path.join(targetDir, fileName);
  
  try {
    // Create directory if it doesn't exist
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }
    
    // Check if file already exists in target
    if (fs.existsSync(targetPath)) {
      console.log(`⚠️  Already exists in ${category}: ${fileName}`);
      return false;
    }
    
    // Move the file
    fs.renameSync(sourcePath, targetPath);
    console.log(`✅ Moved to ${category}: ${fileName}`);
    movedCount++;
    return true;
    
  } catch (error) {
    console.error(`❌ Failed to move ${fileName}: ${error.message}`);
    errorCount++;
    return false;
  }
}

// Move categorized files
console.log('=== Moving Auto-Categorized Files ===\n');
for (const [category, files] of Object.entries(categorization.categorized)) {
  console.log(`\n${category.toUpperCase()}:`);
  files.forEach(file => moveFile(file, category));
}

// Move manually categorized files
console.log('\n\n=== Moving Manually Categorized Files ===\n');
for (const [category, files] of Object.entries(manualCategories)) {
  files.forEach(file => {
    if (categorization.uncategorized.includes(file)) {
      moveFile(file, category);
    }
  });
}

// List remaining uncategorized files
console.log('\n\n=== Remaining Uncategorized Files ===');
const remainingFiles = fs.readdirSync(allPath).filter(f => f.endsWith('.gif'));
if (remainingFiles.length > 0) {
  remainingFiles.forEach(file => console.log(`  - ${file}`));
} else {
  console.log('None! All files have been moved.');
}

// Summary
console.log('\n=== Summary ===');
console.log(`Files moved: ${movedCount}`);
console.log(`Errors: ${errorCount}`);
console.log(`Remaining in /all/: ${remainingFiles.length}`);
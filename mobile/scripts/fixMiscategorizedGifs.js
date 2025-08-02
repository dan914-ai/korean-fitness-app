const fs = require('fs');
const path = require('path');

// Base path
const basePath = path.join(__dirname, '../assets/exercise-gifs');

// Files that need to be moved to correct categories
const corrections = {
  // From arms to legs
  'arms/leg-extension.gif': 'legs',
  'arms/nordic-curl.gif': 'legs',
  'arms/seated-knee-extension.gif': 'legs',
  
  // From chest to arms (these are actually arm exercises)
  'chest/incline-dumbbell-curl.gif': 'arms',
  'chest/incline-hammer-curls.gif': 'arms',
  
  // From chest to shoulders (shoulder exercises)
  'chest/handstand-push-up.gif': 'shoulders',
  'chest/shoulder-push-up.gif': 'shoulders',
  'chest/pike-push-up.gif': 'shoulders',
  
  // From back to shoulders (upright row is shoulders)
  'back/upright-row.gif': 'shoulders',
  
  // From shoulders to chest (bench press variations)
  'shoulders/military-press.gif': 'shoulders', // This is actually correct
  
  // From cardio to full-body or compound
  'cardio/crossfit-cluster.gif': 'shoulders', // Olympic lift
  'cardio/muscle-up.gif': 'back', // Primarily back
  'cardio/ring-muscle-up.gif': 'back', // Primarily back
};

console.log('=== Fixing Miscategorized GIF Files ===\n');

let movedCount = 0;
let errorCount = 0;

// Function to move file
function moveFile(sourcePath, targetCategory) {
  const fullSourcePath = path.join(basePath, sourcePath);
  const fileName = path.basename(sourcePath);
  const targetDir = path.join(basePath, targetCategory);
  const targetPath = path.join(targetDir, fileName);
  
  try {
    // Check if source exists
    if (!fs.existsSync(fullSourcePath)) {
      console.log(`⚠️  Source not found: ${sourcePath}`);
      return false;
    }
    
    // Create target directory if needed
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }
    
    // Check if already exists in target
    if (fs.existsSync(targetPath)) {
      console.log(`⚠️  Already exists in ${targetCategory}: ${fileName}`);
      // Remove from source if it's a duplicate
      fs.unlinkSync(fullSourcePath);
      console.log(`   Removed duplicate from: ${sourcePath}`);
      return true;
    }
    
    // Move the file
    fs.renameSync(fullSourcePath, targetPath);
    console.log(`✅ Moved ${sourcePath} → ${targetCategory}/`);
    movedCount++;
    return true;
    
  } catch (error) {
    console.error(`❌ Failed to move ${sourcePath}: ${error.message}`);
    errorCount++;
    return false;
  }
}

// Process corrections
for (const [source, target] of Object.entries(corrections)) {
  moveFile(source, target);
}

// Additional check for any remaining misplaced files
console.log('\n=== Checking for Other Potential Misplacements ===\n');

// Check each category for obviously misplaced files
const categoryChecks = {
  arms: ['squat', 'deadlift', 'lunge', 'calf', 'glute', 'hip'],
  legs: ['curl', 'press', 'fly', 'row', 'pulldown', 'raise'],
  chest: ['squat', 'deadlift', 'curl', 'row', 'calf'],
  back: ['press', 'fly', 'curl', 'tricep', 'lateral'],
  shoulders: ['squat', 'deadlift', 'calf', 'curl']
};

for (const [category, wrongKeywords] of Object.entries(categoryChecks)) {
  const categoryPath = path.join(basePath, category);
  if (fs.existsSync(categoryPath)) {
    const files = fs.readdirSync(categoryPath).filter(f => f.endsWith('.gif'));
    
    files.forEach(file => {
      const fileName = file.toLowerCase();
      for (const keyword of wrongKeywords) {
        if (fileName.includes(keyword)) {
          console.log(`⚠️  Possible misplacement in ${category}: ${file} (contains "${keyword}")`);
        }
      }
    });
  }
}

// Summary
console.log('\n=== Summary ===');
console.log(`Files moved: ${movedCount}`);
console.log(`Errors: ${errorCount}`);
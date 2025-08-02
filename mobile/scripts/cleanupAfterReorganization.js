const fs = require('fs');
const path = require('path');

function cleanupAfterReorganization() {
  console.log('=== Cleanup After Reorganization ===\n');
  
  const basePath = path.join(__dirname, '../assets/exercise-gifs');
  
  // Move remaining files that weren't moved due to existing targets
  const remainingMoves = [
    // Move wrist curl files from arms to forearms (they belong there)
    { from: 'arms/barbell-reverse-wrist-curl.gif', to: 'forearms/barbell-reverse-wrist-curl.gif' },
    { from: 'arms/barbell-wrist-curl.gif', to: 'forearms/barbell-wrist-curl.gif' },
    
    // Handle the extra file in back
    { from: 'back/trap_bar_deadlift.gif', to: 'quadriceps/trap_bar_deadlift.gif' }
  ];
  
  console.log('Moving remaining stragglers:\n');
  
  remainingMoves.forEach(({ from, to }) => {
    const sourceFile = path.join(basePath, from);
    const targetFile = path.join(basePath, to);
    
    try {
      if (fs.existsSync(sourceFile)) {
        if (!fs.existsSync(targetFile)) {
          fs.renameSync(sourceFile, targetFile);
          console.log(`✅ Moved: ${from} → ${to}`);
        } else {
          console.log(`⚠️  Target exists: ${to}`);
        }
      } else {
        console.log(`⚠️  Source not found: ${from}`);
      }
    } catch (error) {
      console.error(`❌ Error moving ${from}: ${error.message}`);
    }
  });
  
  // Remove empty old directories
  const oldDirs = ['chest', 'core', 'shoulders'];
  
  console.log('\nRemoving empty directories:\n');
  
  oldDirs.forEach(dir => {
    const dirPath = path.join(basePath, dir);
    
    try {
      if (fs.existsSync(dirPath)) {
        const files = fs.readdirSync(dirPath);
        const gifFiles = files.filter(f => f.endsWith('.gif'));
        
        if (gifFiles.length === 0) {
          fs.rmdirSync(dirPath);
          console.log(`✅ Removed empty directory: ${dir}/`);
        } else {
          console.log(`⚠️  Directory not empty: ${dir}/ (${gifFiles.length} GIFs)`);
        }
      }
    } catch (error) {
      console.error(`❌ Error removing ${dir}: ${error.message}`);
    }
  });
  
  // Final verification of muscle group directories
  console.log('\n=== Final Directory Verification ===\n');
  
  const expectedMuscleGroups = [
    'abdominals', 'deltoids', 'biceps', 'triceps', 'forearms', 
    'pectorals', 'back', 'traps', 'hamstrings', 'glutes', 
    'quadriceps', 'calves', 'compound', 'cardio'
  ];
  
  let totalFiles = 0;
  
  expectedMuscleGroups.forEach(group => {
    const groupPath = path.join(basePath, group);
    
    if (fs.existsSync(groupPath)) {
      const gifFiles = fs.readdirSync(groupPath).filter(f => f.endsWith('.gif'));
      console.log(`${group.padEnd(12)}: ${gifFiles.length.toString().padStart(3)} files`);
      totalFiles += gifFiles.length;
    } else {
      console.log(`${group.padEnd(12)}: ❌ MISSING`);
    }
  });
  
  console.log(`\nTotal GIF files: ${totalFiles}`);
  
  // Check for any remaining old directories with files
  const oldCategories = ['arms', 'legs', 'matched'];
  const remainingOldFiles = [];
  
  oldCategories.forEach(cat => {
    const catPath = path.join(basePath, cat);
    if (fs.existsSync(catPath)) {
      const gifFiles = fs.readdirSync(catPath).filter(f => f.endsWith('.gif'));
      if (gifFiles.length > 0) {
        remainingOldFiles.push({ category: cat, count: gifFiles.length });
      }
    }
  });
  
  if (remainingOldFiles.length > 0) {
    console.log('\n⚠️  Files still in old directories:');
    remainingOldFiles.forEach(({ category, count }) => {
      console.log(`  ${category}/: ${count} files`);
    });
    console.log('\nThese can be reviewed and moved manually if needed.');
  } else {
    console.log('\n✅ All files have been moved to muscle group directories!');
  }
  
  console.log('\n🎉 Cleanup complete! Ready for database update.');
}

// Run cleanup
cleanupAfterReorganization();
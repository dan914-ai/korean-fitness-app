const fs = require('fs');
const path = require('path');

function reorganizeToMuscleGroups() {
  console.log('=== Reorganizing Files to Muscle Groups ===\n');
  
  // Load the implementation plan
  const planPath = path.join(__dirname, 'corrected-muscle-groups-plan.json');
  const plan = JSON.parse(fs.readFileSync(planPath, 'utf8'));
  
  const basePath = path.join(__dirname, '../assets/exercise-gifs');
  
  console.log(`Starting reorganization of ${plan.statistics.totalFiles} files...\n`);
  
  // Step 1: Create new muscle group directories
  console.log('Step 1: Creating muscle group directories\n');
  
  Object.keys(plan.correctedMuscleGroups).forEach(muscleGroup => {
    const dirPath = path.join(basePath, muscleGroup);
    
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
      console.log(`✅ Created directory: ${muscleGroup}/`);
    } else {
      console.log(`📁 Directory exists: ${muscleGroup}/`);
    }
  });
  
  // Step 2: Move files to their new locations
  console.log('\nStep 2: Moving files to muscle group directories\n');
  
  let movedCount = 0;
  let skippedCount = 0;
  let errorCount = 0;
  
  plan.fileMappings.forEach(({ file, from, to, fromPath, toPath }) => {
    const sourceFile = path.join(basePath, fromPath);
    const targetFile = path.join(basePath, toPath);
    
    try {
      // Check if source exists
      if (!fs.existsSync(sourceFile)) {
        console.log(`⚠️  Source not found: ${fromPath}`);
        skippedCount++;
        return;
      }
      
      // Check if target already exists
      if (fs.existsSync(targetFile)) {
        console.log(`⚠️  Target exists: ${toPath}`);
        skippedCount++;
        return;
      }
      
      // Move the file
      fs.renameSync(sourceFile, targetFile);
      
      if (movedCount < 10) { // Show first 10 moves
        console.log(`✅ ${fromPath} → ${toPath}`);
      } else if (movedCount === 10) {
        console.log('  ... (continuing with remaining moves)');
      }
      
      movedCount++;
      
    } catch (error) {
      console.error(`❌ Error moving ${file}: ${error.message}`);
      errorCount++;
    }
  });
  
  // Step 3: Check for any leftover files in old directories
  console.log('\nStep 3: Checking old directories for remaining files\n');
  
  const oldCategories = ['arms', 'back', 'cardio', 'chest', 'core', 'legs', 'shoulders'];
  let remainingFiles = [];
  
  oldCategories.forEach(cat => {
    const catPath = path.join(basePath, cat);
    if (fs.existsSync(catPath)) {
      const files = fs.readdirSync(catPath).filter(f => f.endsWith('.gif'));
      if (files.length > 0) {
        console.log(`📂 ${cat}/: ${files.length} files remaining`);
        remainingFiles = remainingFiles.concat(files.map(f => `${cat}/${f}`));
      } else {
        console.log(`✅ ${cat}/: empty`);
      }
    }
  });
  
  // Step 4: Verify new muscle group directories
  console.log('\nStep 4: Verifying muscle group directories\n');
  
  Object.entries(plan.correctedMuscleGroups).forEach(([group, expectedFiles]) => {
    const groupPath = path.join(basePath, group);
    const actualFiles = fs.existsSync(groupPath) 
      ? fs.readdirSync(groupPath).filter(f => f.endsWith('.gif'))
      : [];
    
    const status = actualFiles.length === expectedFiles.length ? '✅' : '⚠️ ';
    console.log(`${status} ${group}: ${actualFiles.length}/${expectedFiles.length} files`);
    
    if (actualFiles.length !== expectedFiles.length) {
      const missing = expectedFiles.filter(f => !actualFiles.includes(f));
      const extra = actualFiles.filter(f => !expectedFiles.includes(f));
      
      if (missing.length > 0) {
        console.log(`    Missing: ${missing.slice(0, 3).join(', ')}${missing.length > 3 ? '...' : ''}`);
      }
      if (extra.length > 0) {
        console.log(`    Extra: ${extra.slice(0, 3).join(', ')}${extra.length > 3 ? '...' : ''}`);
      }
    }
  });
  
  // Summary
  console.log('\n=== Reorganization Summary ===');
  console.log(`Files moved: ${movedCount}`);
  console.log(`Files skipped: ${skippedCount}`);
  console.log(`Errors: ${errorCount}`);
  console.log(`Remaining in old directories: ${remainingFiles.length}`);
  
  if (remainingFiles.length > 0) {
    console.log('\nRemaining files:');
    remainingFiles.slice(0, 10).forEach(f => console.log(`  - ${f}`));
    if (remainingFiles.length > 10) {
      console.log(`  ... and ${remainingFiles.length - 10} more`);
    }
  }
  
  // Check if we can remove old directories
  const emptyOldDirs = oldCategories.filter(cat => {
    const catPath = path.join(basePath, cat);
    if (!fs.existsSync(catPath)) return false;
    const files = fs.readdirSync(catPath).filter(f => f.endsWith('.gif'));
    return files.length === 0;
  });
  
  if (emptyOldDirs.length > 0) {
    console.log('\n=== Clean Up Old Directories ===');
    console.log('The following directories are now empty and can be removed:');
    emptyOldDirs.forEach(dir => console.log(`  - ${dir}/`));
  }
  
  const success = movedCount > 0 && errorCount === 0;
  
  if (success) {
    console.log('\n🎉 SUCCESS! Files have been reorganized into muscle groups!');
    console.log('\nNext steps:');
    console.log('1. Update exercise database to use new muscle group paths');
    console.log('2. Upload organized files to Supabase');
    console.log('3. Test the application');
  } else {
    console.log('\n⚠️  Reorganization completed with issues. Please review above.');
  }
  
  return {
    success,
    movedCount,
    skippedCount,
    errorCount,
    remainingFiles
  };
}

// Run the reorganization
reorganizeToMuscleGroups();
const fs = require('fs');
const path = require('path');

function updateDatabaseToMuscleGroups() {
  console.log('=== Updating Database to Use Muscle Group Paths ===\n');
  
  // Load the corrected muscle groups mapping
  const planPath = path.join(__dirname, 'corrected-muscle-groups-plan.json');
  const plan = JSON.parse(fs.readFileSync(planPath, 'utf8'));
  
  // Create a mapping from filename to muscle group
  const fileToMuscleGroup = {};
  Object.entries(plan.correctedMuscleGroups).forEach(([muscleGroup, files]) => {
    files.forEach(file => {
      fileToMuscleGroup[file] = muscleGroup;
    });
  });
  
  console.log(`Built mapping for ${Object.keys(fileToMuscleGroup).length} files\n`);
  
  // Read the current database
  const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
  let dbContent = fs.readFileSync(dbPath, 'utf8');
  
  // Create backup
  const backupPath = dbPath.replace('.ts', `.backup-muscle-groups-${new Date().toISOString().replace(/:/g, '-')}.ts`);
  fs.writeFileSync(backupPath, dbContent);
  console.log(`✅ Created backup: ${path.basename(backupPath)}\n`);
  
  // Track changes
  let updateCount = 0;
  const changes = [];
  
  // Pattern to match current GIF URLs
  const gifUrlPattern = /gifUrl:\s*['"]\.\/assets\/exercise-gifs\/([^'"]+)\.gif['"]/g;
  const matches = [...dbContent.matchAll(gifUrlPattern)];
  
  console.log(`Found ${matches.length} GIF URL references to update\n`);
  
  // Process each match
  matches.forEach((match, index) => {
    const fullMatch = match[0];
    const currentPath = match[1]; // e.g., "back/dumbbell-row" or "dumbbell-row"
    
    // Extract just the filename
    const fileName = currentPath.includes('/') 
      ? currentPath.split('/').pop() + '.gif'
      : currentPath + '.gif';
    
    // Find the correct muscle group for this file
    const correctMuscleGroup = fileToMuscleGroup[fileName];
    
    if (correctMuscleGroup) {
      const newPath = `${correctMuscleGroup}/${fileName.replace('.gif', '')}`;
      const newUrl = `./assets/exercise-gifs/${newPath}.gif`;
      const oldUrl = `./assets/exercise-gifs/${currentPath}.gif`;
      
      // Only update if the path is different
      if (currentPath !== newPath) {
        dbContent = dbContent.replace(oldUrl, newUrl);
        updateCount++;
        
        if (changes.length < 10) {
          changes.push(`  ${currentPath}.gif → ${newPath}.gif`);
        }
      }
    } else {
      console.log(`⚠️  No muscle group found for: ${fileName}`);
    }
  });
  
  // Write the updated database
  fs.writeFileSync(dbPath, dbContent);
  
  // Display results
  console.log('=== Update Results ===\n');
  console.log(`Total GIF references found: ${matches.length}`);
  console.log(`References updated: ${updateCount}`);
  console.log(`References unchanged: ${matches.length - updateCount}\n`);
  
  if (changes.length > 0) {
    console.log('Sample changes made:');
    changes.forEach(change => console.log(change));
    if (updateCount > changes.length) {
      console.log(`  ... and ${updateCount - changes.length} more updates`);
    }
  }
  
  // Verify the updates by checking for old category references
  console.log('\n=== Verification ===\n');
  
  const oldCategories = ['arms', 'back', 'cardio', 'chest', 'core', 'legs', 'shoulders'];
  const remainingOldRefs = [];
  
  oldCategories.forEach(oldCat => {
    const pattern = new RegExp(`/assets/exercise-gifs/${oldCat}/`, 'g');
    const matches = dbContent.match(pattern);
    if (matches) {
      remainingOldRefs.push({ category: oldCat, count: matches.length });
    }
  });
  
  if (remainingOldRefs.length > 0) {
    console.log('⚠️  Some old category references remain:');
    remainingOldRefs.forEach(({ category, count }) => {
      console.log(`  ${category}/: ${count} references`);
    });
  } else {
    console.log('✅ All old category references have been updated!');
  }
  
  // Check for new muscle group references
  const muscleGroups = Object.keys(plan.correctedMuscleGroups);
  const newRefs = [];
  
  muscleGroups.forEach(group => {
    const pattern = new RegExp(`/assets/exercise-gifs/${group}/`, 'g');
    const matches = dbContent.match(pattern);
    if (matches) {
      newRefs.push({ group, count: matches.length });
    }
  });
  
  console.log('\nNew muscle group references:');
  newRefs.forEach(({ group, count }) => {
    console.log(`  ${group}/: ${count} references`);
  });
  
  const totalNewRefs = newRefs.reduce((sum, ref) => sum + ref.count, 0);
  console.log(`\nTotal muscle group references: ${totalNewRefs}`);
  
  // Final summary
  console.log('\n=== Summary ===');
  if (updateCount > 0) {
    console.log(`✅ SUCCESS! Updated ${updateCount} GIF references to use muscle group paths`);
    console.log('\nNext steps:');
    console.log('1. Upload GIFs to Supabase with muscle group folder structure');
    console.log('2. Update Supabase URLs in database to match new structure');
    console.log('3. Test the application');
  } else {
    console.log('ℹ️  No updates were needed - paths may already be correct');
  }
  
  return {
    updateCount,
    totalRefs: matches.length,
    muscleGroupRefs: totalNewRefs,
    remainingOldRefs: remainingOldRefs.length
  };
}

// Run the update
updateDatabaseToMuscleGroups();
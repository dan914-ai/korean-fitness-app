const fs = require('fs');
const path = require('path');

// Manual mapping for the 19 unmapped files
const manualMappings = {
  // Grip/hanging exercises - can go to lats or forearms
  'dead-hang.gif': 'lats',
  'hercules_hold.gif': 'forearms',
  
  // Back exercises that didn't match keywords
  'band-pull-apart.gif': 'rhomboids-traps',
  'barbell-pullover.gif': 'lats',
  'cable-pull-through.gif': 'glutes', // Hip hinge movement
  'cable-pullover.gif': 'lats',
  'machine-pullover.gif': 'lats',
  'muscle-up.gif': 'compound',
  'rack_pull.gif': 'erector-spinae',
  'ring-muscle-up.gif': 'compound',
  'scapular-pull-up.gif': 'rhomboids-traps',
  'standing-straight-arm-lat-pulldown.gif': 'lats',
  
  // Chest exercises
  'cable-crossover-2.gif': 'pectorals',
  'svend-press.gif': 'pectorals',
  
  // Cardio/conditioning
  'sled-push.gif': 'compound',
  
  // Legs
  'step-ups.gif': 'quadriceps',
  
  // Shoulders
  'landmine-press.gif': 'anterior-deltoids',
  
  // Complex movements
  'crossfit-cluster.gif': 'compound',
  'half-knee-bends.gif': 'quadriceps'
};

function handleUnmappedFiles() {
  console.log('=== Handling Unmapped Files ===\n');
  
  // Load the existing mapping
  const mappingPath = path.join(__dirname, 'muscle-group-mapping.json');
  const mapping = JSON.parse(fs.readFileSync(mappingPath, 'utf8'));
  
  console.log(`Processing ${mapping.unmappedFiles.length} unmapped files:\n`);
  
  // Apply manual mappings
  const updatedOrganization = { ...mapping.newOrganization };
  const stillUnmapped = [];
  
  mapping.unmappedFiles.forEach(({ file, currentCategory }) => {
    const muscleGroup = manualMappings[file];
    
    if (muscleGroup) {
      // Add to the appropriate muscle group
      if (!updatedOrganization[muscleGroup]) {
        updatedOrganization[muscleGroup] = [];
      }
      
      updatedOrganization[muscleGroup].push({
        file,
        currentCategory,
        confidence: 'manual',
        newPath: `${muscleGroup}/${file}`
      });
      
      console.log(`✅ ${file} → ${muscleGroup}`);
    } else {
      stillUnmapped.push({ file, currentCategory });
      console.log(`❌ ${file} → STILL UNMAPPED`);
    }
  });
  
  // Update statistics
  const totalMapped = Object.values(updatedOrganization).reduce((sum, arr) => sum + arr.length, 0);
  const totalFiles = mapping.statistics.total;
  
  console.log('\n=== Updated Statistics ===');
  console.log(`Total files: ${totalFiles}`);
  console.log(`Mapped to muscle groups: ${totalMapped}`);
  console.log(`Still unmapped: ${stillUnmapped.length}`);
  console.log(`Mapping success rate: ${((totalMapped / totalFiles) * 100).toFixed(1)}%`);
  
  // Display final organization
  console.log('\n=== Final Muscle Group Organization ===');
  Object.entries(updatedOrganization)
    .sort(([a], [b]) => a.localeCompare(b))
    .forEach(([group, files]) => {
      console.log(`${group}: ${files.length} files`);
    });
  
  // Save updated mapping
  const updatedMapping = {
    ...mapping,
    newOrganization: updatedOrganization,
    unmappedFiles: stillUnmapped,
    manualMappings,
    statistics: {
      total: totalFiles,
      mapped: totalMapped,
      unmapped: stillUnmapped.length,
      successRate: ((totalMapped / totalFiles) * 100).toFixed(1)
    },
    lastUpdated: new Date().toISOString()
  };
  
  fs.writeFileSync(
    path.join(__dirname, 'muscle-group-mapping-complete.json'),
    JSON.stringify(updatedMapping, null, 2)
  );
  
  console.log('\n✅ Complete mapping saved to muscle-group-mapping-complete.json');
  
  // Create reorganization plan
  console.log('\n=== Reorganization Plan ===');
  console.log('The following muscle group folders will be created:');
  Object.keys(updatedOrganization).sort().forEach(group => {
    console.log(`  - ${group}/`);
  });
  
  return updatedMapping;
}

// Run the handler
handleUnmappedFiles();
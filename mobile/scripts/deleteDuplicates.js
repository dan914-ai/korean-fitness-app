const fs = require('fs');
const path = require('path');

function deleteDuplicates() {
  console.log('=== Deleting Lower Quality Duplicate GIFs ===\n');
  
  const baseDir = path.join(__dirname, '../assets/exercise-gifs');
  
  // List of lower quality files to delete (all from /all/ folder)
  const filesToDelete = [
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
  
  let deletedCount = 0;
  let failedCount = 0;
  let totalSize = 0;
  
  filesToDelete.forEach((file, index) => {
    const fullPath = path.join(baseDir, file);
    
    console.log(`[${index + 1}/9] Deleting: ${file}`);
    
    try {
      // Get file size before deletion
      if (fs.existsSync(fullPath)) {
        const stats = fs.statSync(fullPath);
        totalSize += stats.size;
        
        // Delete the file
        fs.unlinkSync(fullPath);
        deletedCount++;
        console.log(`   ✅ Deleted successfully`);
      } else {
        console.log(`   ⚠️ File not found`);
        failedCount++;
      }
    } catch (error) {
      console.log(`   ❌ Failed to delete: ${error.message}`);
      failedCount++;
    }
  });
  
  console.log('\n=== Deletion Summary ===');
  console.log(`✅ Successfully deleted: ${deletedCount} files`);
  console.log(`❌ Failed: ${failedCount} files`);
  console.log(`💾 Space freed: ${(totalSize / 1024 / 1024).toFixed(2)} MB`);
  
  // Verify duplicates are gone
  console.log('\n=== Verifying Remaining Files ===');
  const remainingDuplicates = [];
  
  const duplicateNames = [
    'arnold-press.gif',
    'barbell-pullover.gif',
    'barbell-row.gif',
    'bent-over-dumbbell-row.gif',
    'cable-row.gif',
    'close-grip-lat-pulldown.gif',
    'face-pull.gif',
    't-bar-row.gif',
    'wide-grip-lat-pulldown.gif'
  ];
  
  duplicateNames.forEach(name => {
    const locations = [];
    
    // Check different directories
    ['all', 'matched', 'chest', 'back', 'shoulders', 'arms', 'legs'].forEach(dir => {
      const filePath = path.join(baseDir, dir, name);
      if (fs.existsSync(filePath)) {
        locations.push(`${dir}/${name}`);
      }
    });
    
    if (locations.length > 1) {
      remainingDuplicates.push({ name, locations });
    } else if (locations.length === 1) {
      console.log(`✅ ${name} - Now only in: ${locations[0]}`);
    }
  });
  
  if (remainingDuplicates.length > 0) {
    console.log('\n⚠️ Still have duplicates:');
    remainingDuplicates.forEach(dup => {
      console.log(`- ${dup.name} in: ${dup.locations.join(', ')}`);
    });
  } else {
    console.log('\n✅ All duplicates successfully resolved!');
  }
  
  // Update the deletion log
  const deletionLog = {
    timestamp: new Date().toISOString(),
    deletedFiles: filesToDelete,
    deletedCount,
    failedCount,
    spaceFreed: `${(totalSize / 1024 / 1024).toFixed(2)} MB`,
    remainingFiles: remainingDuplicates
  };
  
  fs.writeFileSync(
    path.join(__dirname, 'deletion-log.json'),
    JSON.stringify(deletionLog, null, 2)
  );
  
  console.log('\nDeletion log saved to: deletion-log.json');
}

// Run deletion
deleteDuplicates();
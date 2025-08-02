const fs = require('fs');
const path = require('path');

function showDuplicates() {
  console.log('=== Duplicate Exercise GIFs ===\n');
  
  const baseDir = path.join(__dirname, '../assets/exercise-gifs');
  const fileMap = {};
  
  // Scan all directories and collect file info
  function scanDirectory(dir, relativePath = '') {
    try {
      const files = fs.readdirSync(dir);
      
      files.forEach(file => {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        
        if (stat.isDirectory()) {
          scanDirectory(fullPath, path.join(relativePath, file));
        } else if (file.endsWith('.gif')) {
          const baseName = file.toLowerCase().replace('.gif', '');
          
          if (!fileMap[baseName]) {
            fileMap[baseName] = [];
          }
          
          fileMap[baseName].push({
            fileName: file,
            path: path.join(relativePath, file),
            fullPath: fullPath,
            size: stat.size,
            sizeKB: (stat.size / 1024).toFixed(2),
            sizeMB: (stat.size / 1024 / 1024).toFixed(2),
            modified: stat.mtime
          });
        }
      });
    } catch (err) {
      console.error(`Error scanning ${dir}:`, err.message);
    }
  }
  
  scanDirectory(baseDir);
  
  // Find duplicates
  const duplicates = {};
  Object.entries(fileMap).forEach(([baseName, files]) => {
    if (files.length > 1) {
      duplicates[baseName] = files;
    }
  });
  
  const duplicateCount = Object.keys(duplicates).length;
  console.log(`Found ${duplicateCount} exercises with duplicate files:\n`);
  
  // Display duplicates with details
  Object.entries(duplicates).forEach(([name, files], index) => {
    console.log(`${index + 1}. ${name.toUpperCase()}`);
    console.log('─'.repeat(50));
    
    // Sort by file size (largest first)
    files.sort((a, b) => b.size - a.size);
    
    files.forEach((file, i) => {
      console.log(`   ${i + 1}) ${file.path}`);
      console.log(`      Size: ${file.sizeMB} MB (${file.sizeKB} KB)`);
      console.log(`      Modified: ${file.modified.toLocaleDateString()}`);
      console.log(`      Full name: ${file.fileName}`);
      
      // Check if it's Korean
      if (/[\u3131-\uD79D]/.test(file.fileName)) {
        console.log(`      ⚠️  Korean filename`);
      }
      console.log();
    });
    
    // Recommendation
    const largestFile = files[0];
    const hasKorean = files.some(f => /[\u3131-\uD79D]/.test(f.fileName));
    const englishFile = files.find(f => !/[\u3131-\uD79D]/.test(f.fileName));
    
    console.log(`   💡 Recommendation: Keep "${englishFile ? englishFile.path : largestFile.path}"`);
    if (hasKorean && englishFile) {
      console.log(`      (English filename preferred over Korean)`);
    } else {
      console.log(`      (Largest file size)`);
    }
    console.log('\n' + '='.repeat(60) + '\n');
  });
  
  // Summary
  console.log('SUMMARY:');
  let totalDuplicateSize = 0;
  let filestoDelete = 0;
  
  Object.values(duplicates).forEach(files => {
    files.slice(1).forEach(file => {
      totalDuplicateSize += file.size;
      filestoDelete++;
    });
  });
  
  console.log(`- Total duplicate exercises: ${duplicateCount}`);
  console.log(`- Total files that could be deleted: ${filestoDelete}`);
  console.log(`- Space that could be freed: ${(totalDuplicateSize / 1024 / 1024).toFixed(2)} MB`);
  
  // Save detailed report
  const report = {
    summary: {
      duplicateExercises: duplicateCount,
      totalFilesScanned: Object.values(fileMap).flat().length,
      duplicateFiles: filestoDelete,
      spaceToFree: `${(totalDuplicateSize / 1024 / 1024).toFixed(2)} MB`
    },
    duplicates: Object.entries(duplicates).map(([name, files]) => ({
      exerciseName: name,
      files: files.map(f => ({
        path: f.path,
        fileName: f.fileName,
        sizeKB: f.sizeKB,
        sizeMB: f.sizeMB,
        isKorean: /[\u3131-\uD79D]/.test(f.fileName),
        modified: f.modified
      })),
      recommendation: {
        keep: files.find(f => !/[\u3131-\uD79D]/.test(f.fileName))?.path || files[0].path,
        reason: files.some(f => /[\u3131-\uD79D]/.test(f.fileName)) ? 'English filename preferred' : 'Largest file'
      }
    }))
  };
  
  fs.writeFileSync(
    path.join(__dirname, 'duplicate-report.json'),
    JSON.stringify(report, null, 2)
  );
  
  console.log('\nDetailed report saved to: duplicate-report.json');
  console.log('\nTo delete duplicates, you can review each one above and decide which to keep.');
}

showDuplicates();
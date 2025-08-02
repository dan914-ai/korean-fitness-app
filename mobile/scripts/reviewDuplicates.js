const fs = require('fs');
const path = require('path');

function reviewDuplicates() {
  console.log('=== Duplicate Files Review ===\n');
  console.log('Opening file locations for manual review...\n');
  
  const baseDir = path.join(__dirname, '../assets/exercise-gifs');
  
  // List of duplicates from our analysis
  const duplicates = [
    {
      name: 'arnold-press.gif',
      files: [
        { path: 'matched/arnold-press.gif', size: '2.81 MB' },
        { path: 'all/arnold-press.gif', size: '0.66 MB' }
      ]
    },
    {
      name: 'barbell-pullover.gif',
      files: [
        { path: 'matched/barbell-pullover.gif', size: '3.74 MB' },
        { path: 'all/barbell-pullover.gif', size: '1.20 MB' }
      ]
    },
    {
      name: 'barbell-row.gif',
      files: [
        { path: 'matched/barbell-row.gif', size: '6.86 MB' },
        { path: 'all/barbell-row.gif', size: '0.70 MB' }
      ]
    },
    {
      name: 'bent-over-dumbbell-row.gif',
      files: [
        { path: 'matched/bent-over-dumbbell-row.gif', size: '6.44 MB' },
        { path: 'all/bent-over-dumbbell-row.gif', size: '1.56 MB' }
      ]
    },
    {
      name: 'cable-row.gif',
      files: [
        { path: 'matched/cable-row.gif', size: '5.10 MB' },
        { path: 'all/cable-row.gif', size: '1.52 MB' }
      ]
    },
    {
      name: 'close-grip-lat-pulldown.gif',
      files: [
        { path: 'matched/close-grip-lat-pulldown.gif', size: '5.50 MB' },
        { path: 'all/close-grip-lat-pulldown.gif', size: '1.48 MB' }
      ]
    },
    {
      name: 'face-pull.gif',
      files: [
        { path: 'matched/face-pull.gif', size: '2.84 MB' },
        { path: 'all/face-pull.gif', size: '1.91 MB' }
      ]
    },
    {
      name: 't-bar-row.gif',
      files: [
        { path: 'matched/t-bar-row.gif', size: '4.36 MB' },
        { path: 'all/t-bar-row.gif', size: '0.31 MB' }
      ]
    },
    {
      name: 'wide-grip-lat-pulldown.gif',
      files: [
        { path: 'matched/wide-grip-lat-pulldown.gif', size: '4.74 MB' },
        { path: 'all/wide-grip-lat-pulldown.gif', size: '1.48 MB' }
      ]
    }
  ];
  
  // Display each duplicate with full paths
  duplicates.forEach((dup, index) => {
    console.log(`${index + 1}. ${dup.name.toUpperCase()}`);
    console.log('─'.repeat(70));
    
    dup.files.forEach((file, i) => {
      const fullPath = path.join(baseDir, file.path);
      const windowsPath = fullPath.replace(/\//g, '\\');
      
      console.log(`   Option ${i + 1}: ${file.path}`);
      console.log(`   Size: ${file.size}`);
      console.log(`   Full path: ${windowsPath}`);
      
      // Check if file exists
      if (fs.existsSync(fullPath)) {
        const stat = fs.statSync(fullPath);
        console.log(`   Last modified: ${stat.mtime.toLocaleDateString()}`);
        console.log(`   ✅ File exists`);
      } else {
        console.log(`   ❌ File not found!`);
      }
      console.log();
    });
    
    console.log(`   💡 Recommendation: Keep the larger file (${dup.files[0].path})`);
    console.log('─'.repeat(70) + '\n');
  });
  
  // Create a batch file for easy deletion
  const deleteCommands = duplicates.map(dup => {
    const smallerFile = dup.files[1]; // The 'all/' version is always smaller
    const fullPath = path.join(baseDir, smallerFile.path);
    return `del "${fullPath.replace(/\//g, '\\')}"`;
  });
  
  const batchContent = `@echo off
echo === Deleting Duplicate GIFs ===
echo.
echo This will delete the smaller duplicate files from the /all/ folder
echo.
pause

${deleteCommands.join('\n')}

echo.
echo === Deletion Complete ===
pause`;
  
  fs.writeFileSync(
    path.join(__dirname, 'delete-duplicates.bat'),
    batchContent
  );
  
  console.log('\n=== Manual Review Options ===\n');
  console.log('1. Open Windows Explorer to compare files:');
  console.log('   - Navigate to: C:\\Users\\danny\\.vscode\\new finess app\\mobile\\assets\\exercise-gifs');
  console.log('   - Compare files in /all/ vs /matched/ folders\n');
  
  console.log('2. Use the generated batch file to delete all smaller duplicates:');
  console.log('   - File created: delete-duplicates.bat');
  console.log('   - Review it first, then run to delete all /all/ folder duplicates\n');
  
  console.log('3. Delete individually using these commands:');
  duplicates.forEach((dup, i) => {
    if (i < 3) { // Show first 3 as examples
      const delPath = path.join(baseDir, dup.files[1].path).replace(/\//g, '\\');
      console.log(`   del "${delPath}"`);
    }
  });
  console.log('   ... (see delete-duplicates.bat for all commands)\n');
  
  // Create a comparison HTML file
  const htmlContent = `<!DOCTYPE html>
<html>
<head>
    <title>Duplicate GIFs Comparison</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .duplicate { border: 1px solid #ccc; margin: 20px 0; padding: 20px; }
        .file { display: inline-block; margin: 10px; text-align: center; }
        img { max-width: 300px; max-height: 300px; border: 1px solid #ddd; }
        .size { color: #666; font-size: 14px; }
        .path { font-family: monospace; background: #f5f5f5; padding: 5px; }
        .recommended { background: #e8f5e9; }
    </style>
</head>
<body>
    <h1>Exercise GIF Duplicates Comparison</h1>
    ${duplicates.map(dup => `
    <div class="duplicate">
        <h2>${dup.name}</h2>
        <div style="display: flex; justify-content: space-around;">
            ${dup.files.map((file, i) => `
            <div class="file ${i === 0 ? 'recommended' : ''}">
                <h3>${file.path} ${i === 0 ? '(KEEP)' : '(DELETE)'}</h3>
                <p class="size">Size: ${file.size}</p>
                <p class="path">${file.path}</p>
                <img src="../assets/exercise-gifs/${file.path}" alt="${dup.name}">
            </div>
            `).join('')}
        </div>
    </div>
    `).join('')}
</body>
</html>`;
  
  fs.writeFileSync(
    path.join(__dirname, 'duplicate-comparison.html'),
    htmlContent
  );
  
  console.log('4. View visual comparison:');
  console.log('   - Open: duplicate-comparison.html');
  console.log('   - See side-by-side comparison of all duplicates\n');
}

reviewDuplicates();
const fs = require('fs');
const path = require('path');

function listUnusedFiles() {
  console.log('📋 Listing all unused files in Supabase...\n');

  // Read the analysis file
  const analysisPath = path.join(__dirname, '../current-supabase-analysis.json');
  const analysis = JSON.parse(fs.readFileSync(analysisPath, 'utf8'));
  
  const unusedFiles = analysis.issues.missingInDatabase;
  
  console.log(`🗂️  Total unused files: ${unusedFiles.length}\n`);
  
  // Group by folder for better organization
  const filesByFolder = {};
  
  unusedFiles.forEach(file => {
    if (!filesByFolder[file.folder]) {
      filesByFolder[file.folder] = [];
    }
    filesByFolder[file.folder].push(file);
  });
  
  // Display by folder
  Object.keys(filesByFolder).sort().forEach(folder => {
    const files = filesByFolder[folder];
    const validFiles = files.filter(f => f.isValid);
    const invalidFiles = files.filter(f => !f.isValid);
    
    console.log(`📁 ${folder.toUpperCase()} (${files.length} files):`);
    
    files.forEach(file => {
      const sizeKB = Math.round(file.size / 1024);
      const status = file.isValid ? '✅' : '❌';
      console.log(`   ${status} ${file.name} (${sizeKB}KB)`);
    });
    console.log('');
  });
  
  // Summary
  const totalValid = unusedFiles.filter(f => f.isValid).length;
  const totalInvalid = unusedFiles.filter(f => !f.isValid).length;
  const totalSize = unusedFiles.reduce((sum, f) => sum + f.size, 0);
  
  console.log('📊 SUMMARY:');
  console.log(`   - Total unused files: ${unusedFiles.length}`);
  console.log(`   - Valid files (>50KB): ${totalValid}`);
  console.log(`   - Invalid/corrupted files: ${totalInvalid}`);
  console.log(`   - Total size: ${Math.round(totalSize / 1024 / 1024)}MB`);
  
  // Create a simple list for deletion
  const fileList = unusedFiles.map(f => `${f.folder}/${f.name}`);
  fs.writeFileSync(
    path.join(__dirname, '../unused-files-list.txt'),
    fileList.join('\n')
  );
  
  console.log('\n💾 Saved complete list to unused-files-list.txt');
  
  return unusedFiles;
}

if (require.main === module) {
  try {
    listUnusedFiles();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

module.exports = { listUnusedFiles };
const fs = require('fs');
const path = require('path');

async function updateCriticalFileUrls() {
  console.log('=== Updating Database URLs for 42 Critical Files ===\n');
  
  // Load the categorization results
  const categorizationPath = './critical-files-categorization.json';
  if (!fs.existsSync(categorizationPath)) {
    console.error('❌ Please run categorizeCriticalFiles.js first');
    process.exit(1);
  }
  
  const categorization = JSON.parse(fs.readFileSync(categorizationPath, 'utf8'));
  
  // Create mapping of filename to muscle group
  const fileToMuscleGroup = {};
  for (const [muscleGroup, files] of Object.entries(categorization.categorization)) {
    files.forEach(filename => {
      fileToMuscleGroup[filename] = muscleGroup;
    });
  }
  
  console.log(`📋 Processing ${Object.keys(fileToMuscleGroup).length} critical files...`);
  
  // Read the current database
  const dbPath = './src/data/exerciseDatabase.ts';
  if (!fs.existsSync(dbPath)) {
    console.error(`❌ Database file not found: ${dbPath}`);
    process.exit(1);
  }
  
  // Create backup
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupPath = `./src/data/exerciseDatabase.backup-critical-fix-${timestamp}.ts`;
  fs.copyFileSync(dbPath, backupPath);
  console.log(`✅ Backup created: ${backupPath}`);
  
  let content = fs.readFileSync(dbPath, 'utf8');
  let updatesCount = 0;
  const updates = [];
  
  console.log(`\n🔄 Updating URLs...`);
  
  // Process each critical file
  for (const [filename, muscleGroup] of Object.entries(fileToMuscleGroup)) {
    // Pattern to match the current flat URL
    const flatUrlPattern = new RegExp(
      `(supabaseGifUrl:\\s*['"\`]https://[^/]+/storage/v1/object/public/exercise-gifs/)${filename.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&')}(['"\`])`,
      'g'
    );
    
    // New categorized URL
    const newUrl = `$1${muscleGroup}/${filename}$2`;
    
    // Count matches before replacement
    const matches = content.match(flatUrlPattern);
    if (matches && matches.length > 0) {
      content = content.replace(flatUrlPattern, newUrl);
      updatesCount += matches.length;
      updates.push({
        filename,
        muscleGroup,
        matches: matches.length,
        from: `exercise-gifs/${filename}`,
        to: `exercise-gifs/${muscleGroup}/${filename}`
      });
      console.log(`   ✅ ${filename} → ${muscleGroup}/${filename} (${matches.length} occurrences)`);
    } else {
      console.log(`   ⚠️  ${filename} - no matches found`);
    }
  }
  
  // Write the updated database
  fs.writeFileSync(dbPath, content);
  
  console.log(`\n📊 Update Summary:`);
  console.log(`   Files processed: ${Object.keys(fileToMuscleGroup).length}`);
  console.log(`   URLs updated: ${updatesCount}`);
  console.log(`   Files with updates: ${updates.length}`);
  console.log(`   Files with no matches: ${Object.keys(fileToMuscleGroup).length - updates.length}`);
  
  // Detailed breakdown by muscle group
  console.log(`\n📂 Updates by Muscle Group:`);
  const groupSummary = {};
  updates.forEach(update => {
    if (!groupSummary[update.muscleGroup]) {
      groupSummary[update.muscleGroup] = { files: 0, totalMatches: 0 };
    }
    groupSummary[update.muscleGroup].files++;
    groupSummary[update.muscleGroup].totalMatches += update.matches;
  });
  
  for (const [group, stats] of Object.entries(groupSummary)) {
    console.log(`   ${group}: ${stats.files} files, ${stats.totalMatches} URLs updated`);
  }
  
  // Save detailed report
  const report = {
    timestamp: new Date().toISOString(),
    backupFile: backupPath,
    totalFilesProcessed: Object.keys(fileToMuscleGroup).length,
    totalUrlsUpdated: updatesCount,
    filesWithUpdates: updates.length,
    updates: updates,
    groupSummary: groupSummary
  };
  
  fs.writeFileSync('./critical-urls-update-report.json', JSON.stringify(report, null, 2));
  
  console.log(`\n✅ Database updated successfully!`);
  console.log(`   Backup: ${backupPath}`);
  console.log(`   Report: critical-urls-update-report.json`);
  
  if (updates.length === Object.keys(fileToMuscleGroup).length) {
    console.log(`\n🟢 PERFECT SUCCESS: All ${Object.keys(fileToMuscleGroup).length} critical files updated`);
    console.log(`   Database now points to categorized versions for all critical files`);
  } else {
    const missing = Object.keys(fileToMuscleGroup).length - updates.length;
    console.log(`\n🟡 PARTIAL SUCCESS: ${updates.length}/${Object.keys(fileToMuscleGroup).length} files updated`);
    console.log(`   ${missing} files had no matches - may already be updated or need manual review`);
  }
  
  return report;
}

// Run the update
if (require.main === module) {
  updateCriticalFileUrls()
    .then(() => {
      console.log('\n✅ Critical file URLs update completed');
      process.exit(0);
    })
    .catch(error => {
      console.error('\n❌ Update failed:', error);
      process.exit(1);
    });
}

module.exports = { updateCriticalFileUrls };
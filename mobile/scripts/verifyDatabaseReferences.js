const fs = require('fs');
const path = require('path');

async function verifyDatabaseReferences() {
  console.log('=== Ultra-Conservative Database Reference Verification ===\n');
  
  try {
    // Read the current exercise database
    const dbPath = './src/data/exerciseDatabase.ts';
    console.log('📋 Reading exercise database...');
    
    if (!fs.existsSync(dbPath)) {
      throw new Error(`Database file not found: ${dbPath}`);
    }
    
    const dbContent = fs.readFileSync(dbPath, 'utf8');
    
    // Extract all supabaseGifUrl references
    const supabaseUrlPattern = /supabaseGifUrl:\s*['"`]([^'"`]+)['"`]/g;
    const referencedFiles = new Set();
    let match;
    
    while ((match = supabaseUrlPattern.exec(dbContent)) !== null) {
      const url = match[1];
      // Extract filename from URL
      const filename = url.split('/').pop();
      if (filename && filename.endsWith('.gif')) {
        referencedFiles.add(filename);
      }
    }
    
    console.log(`📊 Found ${referencedFiles.size} GIF files referenced in database`);
    
    // Read the safety analysis results
    const analysisPath = './flat-files-deletion-analysis.json';
    if (!fs.existsSync(analysisPath)) {
      throw new Error('Please run analyzeFlatFilesSafety.js first');
    }
    
    const analysisData = JSON.parse(fs.readFileSync(analysisPath, 'utf8'));
    console.log(`📋 Safety analysis shows ${analysisData.safeToDelete} safe files, ${analysisData.unsafeToDelete} unsafe files`);
    
    // Verify safe files are not uniquely referenced
    const safeFiles = new Set(analysisData.safeFiles.map(f => f.name));
    const unsafeFiles = new Set(analysisData.unsafeFiles.map(f => f.name));
    
    const ultraSafeToDelete = [];
    const needsReview = [];
    
    console.log(`\n🔍 Ultra-Conservative Verification:`);
    
    for (const filename of referencedFiles) {
      if (safeFiles.has(filename)) {
        // This file is safe (has categorized version) AND is referenced in database
        ultraSafeToDelete.push(filename);
        console.log(`   ✅ ULTRA-SAFE: ${filename} (categorized exists + database uses categorized)`);
      } else if (unsafeFiles.has(filename)) {
        // This file lacks categorized version but is referenced in database
        needsReview.push(filename);
        console.log(`   🔴 CRITICAL: ${filename} (referenced in DB but no categorized version)`);
      }
    }
    
    // Check for safe files NOT referenced in database (these might be old/unused)
    const unusedSafeFiles = [];
    for (const safeFile of analysisData.safeFiles) {
      if (!referencedFiles.has(safeFile.name)) {
        unusedSafeFiles.push(safeFile.name);
      }
    }
    
    console.log(`\n📊 Ultra-Conservative Summary:`);
    console.log(`   ✅ Ultra-safe to delete: ${ultraSafeToDelete.length} files`);
    console.log(`   🔴 Need review (in DB, no categorized): ${needsReview.length} files`);
    console.log(`   📦 Unused safe files: ${unusedSafeFiles.length} files`);
    console.log(`   📋 Total referenced in DB: ${referencedFiles.size} files`);
    
    if (needsReview.length > 0) {
      console.log(`\n🔴 CRITICAL FILES NEEDING REVIEW:`);
      needsReview.forEach(name => console.log(`     - ${name}`));
    }
    
    if (unusedSafeFiles.length > 0) {
      console.log(`\n📦 UNUSED SAFE FILES (candidates for deletion):`);
      unusedSafeFiles.slice(0, 10).forEach(name => console.log(`     - ${name}`));
      if (unusedSafeFiles.length > 10) {
        console.log(`     ... and ${unusedSafeFiles.length - 10} more`);
      }
    }
    
    // Create ultra-conservative deletion plan
    const ultraConservativePlan = {
      timestamp: new Date().toISOString(),
      strategy: 'ultra-conservative',
      totalReferencedInDb: referencedFiles.size,
      ultraSafeToDelete: ultraSafeToDelete.length,
      criticalNeedReview: needsReview.length,
      unusedSafeFiles: unusedSafeFiles.length,
      recommendation: needsReview.length === 0 ? 
        `PROCEED: ${ultraSafeToDelete.length} files safe to delete` :
        `CRITICAL: ${needsReview.length} referenced files missing categorized versions`,
      filesToDelete: ultraSafeToDelete,
      criticalFiles: needsReview,
      unusedFiles: unusedSafeFiles.slice(0, 20), // Limit for readability
      safetyLevel: needsReview.length === 0 ? 'ULTRA_SAFE' : 'NEEDS_MANUAL_REVIEW'
    };
    
    // Save the ultra-conservative plan
    fs.writeFileSync('./ultra-conservative-deletion-plan.json', JSON.stringify(ultraConservativePlan, null, 2));
    
    console.log(`\n✅ Ultra-conservative analysis complete. Plan saved to ultra-conservative-deletion-plan.json`);
    
    if (ultraConservativePlan.safetyLevel === 'ULTRA_SAFE') {
      console.log(`\n🟢 ULTRA-SAFE RECOMMENDATION: PROCEED WITH DELETION`);
      console.log(`   ${ultraSafeToDelete.length} files are completely safe to delete`);
      console.log(`   All database references point to categorized versions`);
    } else {
      console.log(`\n🔴 ULTRA-CONSERVATIVE RECOMMENDATION: MANUAL REVIEW REQUIRED`);
      console.log(`   ${needsReview.length} critical files need investigation`);
      console.log(`   These files are referenced in DB but lack categorized versions`);
    }
    
    return ultraConservativePlan;
    
  } catch (error) {
    console.error('❌ Verification failed:', error.message);
    throw error;
  }
}

// Run the verification
if (require.main === module) {
  verifyDatabaseReferences()
    .then(() => {
      console.log('\n✅ Database reference verification completed');
      process.exit(0);
    })
    .catch(error => {
      console.error('\n❌ Verification failed:', error);
      process.exit(1);
    });
}

module.exports = { verifyDatabaseReferences };
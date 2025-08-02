const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://nwpyliujuimufkfjolsj.supabase.co';
const supabaseKey = process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_ANON_KEY;

if (!supabaseKey) {
  console.error('❌ Missing Supabase key. Please set SUPABASE_SERVICE_KEY or SUPABASE_ANON_KEY environment variable');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// Define the muscle group categories we're using
const muscleGroups = [
  'abdominals', 'deltoids', 'biceps', 'triceps', 'forearms', 
  'pectorals', 'back', 'traps', 'hamstrings', 'glutes', 
  'quadriceps', 'calves', 'compound', 'cardio'
];

async function analyzeFlatFilesSafety() {
  console.log('=== Ultra-Safe Analysis of Flat Files for Deletion ===\n');
  
  try {
    // Get all files in the bucket
    console.log('📋 Scanning all files in Supabase...');
    const { data: allFiles, error } = await supabase.storage
      .from('exercise-gifs')
      .list('', { limit: 1000 });

    if (error) {
      console.error('❌ Error listing files:', error);
      return;
    }

    // Separate flat files from categorized files
    const flatFiles = [];
    const categorizedFiles = new Map(); // Map of muscle group -> files
    
    for (const file of allFiles) {
      if (file.name.endsWith('.gif')) {
        flatFiles.push(file);
      } else {
        // This is a folder, get files inside it
        if (muscleGroups.includes(file.name)) {
          const { data: folderFiles, error: folderError } = await supabase.storage
            .from('exercise-gifs')
            .list(file.name);
          
          if (!folderError && folderFiles) {
            categorizedFiles.set(file.name, folderFiles.filter(f => f.name.endsWith('.gif')));
          }
        }
      }
    }

    console.log(`\n📊 Analysis Results:`);
    console.log(`   Flat files found: ${flatFiles.length}`);
    console.log(`   Categorized folders: ${categorizedFiles.size}`);
    
    // Create a map of all categorized files for quick lookup
    const allCategorizedFileNames = new Set();
    for (const [category, files] of categorizedFiles) {
      console.log(`   ${category}: ${files.length} files`);
      files.forEach(f => allCategorizedFileNames.add(f.name));
    }

    console.log(`   Total categorized files: ${allCategorizedFileNames.size}`);

    // Analyze each flat file for safety
    const safeToDelete = [];
    const unsafeToDelete = [];
    const missingCategorized = [];

    console.log(`\n🔍 Safety Analysis:`);
    
    for (const flatFile of flatFiles) {
      if (allCategorizedFileNames.has(flatFile.name)) {
        safeToDelete.push(flatFile);
        console.log(`   ✅ SAFE: ${flatFile.name} (exists in categorized)`);
      } else {
        unsafeToDelete.push(flatFile);
        missingCategorized.push(flatFile.name);
        console.log(`   ⚠️  UNSAFE: ${flatFile.name} (missing in categorized)`);
      }
    }

    // Generate detailed report
    console.log(`\n📋 Safety Summary:`);
    console.log(`   ✅ Safe to delete: ${safeToDelete.length} files`);
    console.log(`   ⚠️  Unsafe to delete: ${unsafeToDelete.length} files`);
    console.log(`   📊 Safety percentage: ${((safeToDelete.length / flatFiles.length) * 100).toFixed(1)}%`);

    if (unsafeToDelete.length > 0) {
      console.log(`\n⚠️  Files missing categorized versions:`);
      missingCategorized.forEach(name => console.log(`     - ${name}`));
    }

    // Create deletion plan
    const deletionPlan = {
      timestamp: new Date().toISOString(),
      totalFlatFiles: flatFiles.length,
      safeToDelete: safeToDelete.length,
      unsafeToDelete: unsafeToDelete.length,
      safetyPercentage: (safeToDelete.length / flatFiles.length) * 100,
      safeFiles: safeToDelete.map(f => ({
        name: f.name,
        size: f.metadata?.size || 'unknown',
        created: f.created_at
      })),
      unsafeFiles: unsafeToDelete.map(f => ({
        name: f.name,
        size: f.metadata?.size || 'unknown',
        created: f.created_at,
        reason: 'Missing categorized version'
      })),
      recommendation: safeToDelete.length === flatFiles.length ? 
        'PROCEED: All flat files have categorized versions' :
        'REVIEW REQUIRED: Some flat files lack categorized versions'
    };

    // Save the analysis
    const fs = require('fs');
    fs.writeFileSync('./flat-files-deletion-analysis.json', JSON.stringify(deletionPlan, null, 2));
    
    console.log(`\n✅ Analysis complete. Report saved to flat-files-deletion-analysis.json`);
    
    if (deletionPlan.safetyPercentage === 100) {
      console.log(`\n🟢 RECOMMENDATION: SAFE TO PROCEED`);
      console.log(`   All ${safeToDelete.length} flat files have categorized versions`);
      console.log(`   Estimated storage savings: ${(safeToDelete.reduce((sum, f) => sum + (f.metadata?.size || 0), 0) / 1024 / 1024).toFixed(1)} MB`);
    } else {
      console.log(`\n🟡 RECOMMENDATION: REVIEW REQUIRED`);
      console.log(`   ${unsafeToDelete.length} files need investigation before deletion`);
    }

    return deletionPlan;

  } catch (error) {
    console.error('❌ Analysis failed:', error);
    throw error;
  }
}

// Run the analysis
if (require.main === module) {
  analyzeFlatFilesSafety()
    .then(() => {
      console.log('\n✅ Safety analysis completed successfully');
      process.exit(0);
    })
    .catch(error => {
      console.error('\n❌ Analysis failed:', error);
      process.exit(1);
    });
}

module.exports = { analyzeFlatFilesSafety };
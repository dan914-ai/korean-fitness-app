const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

const supabaseUrl = 'https://nwpyliujuimufkfjolsj.supabase.co';
const supabaseKey = process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_ANON_KEY;

if (!supabaseKey) {
  console.error('❌ Missing Supabase key. Please set SUPABASE_SERVICE_KEY or SUPABASE_ANON_KEY environment variable');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// Load the categorization results
const categorizationPath = './critical-files-categorization.json';
if (!fs.existsSync(categorizationPath)) {
  console.error('❌ Please run categorizeCriticalFiles.js first');
  process.exit(1);
}

const categorization = JSON.parse(fs.readFileSync(categorizationPath, 'utf8'));

async function fixCriticalFiles() {
  console.log('=== Ultra-Safe Fix for 42 Critical Files ===\n');
  
  let totalProcessed = 0;
  let successfulCopies = 0;
  let errors = [];
  
  // Process each muscle group
  for (const [muscleGroup, files] of Object.entries(categorization.categorization)) {
    console.log(`\n📂 Processing ${muscleGroup.toUpperCase()} (${files.length} files):`);
    
    for (const filename of files) {
      totalProcessed++;
      
      try {
        console.log(`   🔄 Processing: ${filename}`);
        
        // Step 1: Check if file exists in flat structure
        const { data: flatFileData, error: downloadError } = await supabase.storage
          .from('exercise-gifs')
          .download(filename);
        
        if (downloadError) {
          console.log(`   ❌ ERROR: ${filename} - ${downloadError.message}`);
          errors.push({ file: filename, step: 'download', error: downloadError.message });
          continue;
        }
        
        // Step 2: Upload to categorized folder
        const categorizedPath = `${muscleGroup}/${filename}`;
        
        // Convert blob to buffer for upload
        const arrayBuffer = await flatFileData.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        
        const { data: uploadData, error: uploadError } = await supabase.storage
          .from('exercise-gifs')
          .upload(categorizedPath, buffer, {
            contentType: 'image/gif',
            cacheControl: '3600',
            upsert: true  // Allow overwriting if it exists
          });
        
        if (uploadError) {
          console.log(`   ❌ UPLOAD ERROR: ${filename} - ${uploadError.message}`);
          errors.push({ file: filename, step: 'upload', error: uploadError.message });
          continue;
        }
        
        successfulCopies++;
        console.log(`   ✅ SUCCESS: ${filename} → ${categorizedPath}`);
        
        // Small delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 100));
        
      } catch (error) {
        console.log(`   ❌ EXCEPTION: ${filename} - ${error.message}`);
        errors.push({ file: filename, step: 'exception', error: error.message });
      }
    }
  }
  
  // Summary
  console.log(`\n📊 Critical Files Fix Summary:`);
  console.log(`   Total processed: ${totalProcessed}`);
  console.log(`   Successfully copied: ${successfulCopies}`);
  console.log(`   Errors: ${errors.length}`);
  console.log(`   Success rate: ${((successfulCopies / totalProcessed) * 100).toFixed(1)}%`);
  
  if (errors.length > 0) {
    console.log(`\n❌ ERRORS ENCOUNTERED:`);
    errors.forEach(err => {
      console.log(`     ${err.file}: ${err.error} (${err.step})`);
    });
  }
  
  // Create detailed report
  const report = {
    timestamp: new Date().toISOString(),
    totalProcessed,
    successfulCopies,
    errorCount: errors.length,
    successRate: (successfulCopies / totalProcessed) * 100,
    errors,
    muscleGroupBreakdown: {}
  };
  
  // Calculate per-muscle-group success
  for (const [muscleGroup, files] of Object.entries(categorization.categorization)) {
    const groupErrors = errors.filter(e => files.includes(e.file));
    report.muscleGroupBreakdown[muscleGroup] = {
      total: files.length,
      successful: files.length - groupErrors.length,
      errors: groupErrors.length
    };
  }
  
  fs.writeFileSync('./critical-files-fix-report.json', JSON.stringify(report, null, 2));
  
  console.log(`\n✅ Detailed report saved to critical-files-fix-report.json`);
  
  if (errors.length === 0) {
    console.log(`\n🟢 PERFECT SUCCESS: All ${totalProcessed} critical files copied to categorized folders`);
    console.log(`   Next step: Update database URLs to use categorized versions`);
  } else if (successfulCopies > totalProcessed * 0.9) {
    console.log(`\n🟡 MOSTLY SUCCESSFUL: ${successfulCopies}/${totalProcessed} files copied`);
    console.log(`   ${errors.length} files need manual attention`);
  } else {
    console.log(`\n🔴 SIGNIFICANT ISSUES: Only ${successfulCopies}/${totalProcessed} files copied`);
    console.log(`   Review errors and retry failed files`);
  }
  
  return report;
}

// Run the fix
if (require.main === module) {
  fixCriticalFiles()
    .then(() => {
      console.log('\n✅ Critical files fix completed');
      process.exit(0);
    })
    .catch(error => {
      console.error('\n❌ Fix failed:', error);
      process.exit(1);
    });
}

module.exports = { fixCriticalFiles };
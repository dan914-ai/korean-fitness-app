const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

// Supabase configuration - using the URL from the database
const supabaseUrl = 'https://nwpyliujuimufkfjolsj.supabase.co';
const supabaseKey = process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_ANON_KEY;

if (!supabaseKey) {
  console.error('❌ Missing Supabase key. Please set SUPABASE_SERVICE_KEY or SUPABASE_ANON_KEY environment variable');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function uploadAllToSupabase() {
  console.log('=== Uploading All GIFs to Supabase with Muscle Group Structure ===\n');
  
  const basePath = path.join(__dirname, '../assets/exercise-gifs');
  
  // Get all muscle group directories
  const muscleGroups = [
    'abdominals', 'deltoids', 'biceps', 'triceps', 'forearms', 
    'pectorals', 'back', 'traps', 'hamstrings', 'glutes', 
    'quadriceps', 'calves', 'compound', 'cardio'
  ];
  
  console.log(`Uploading from ${muscleGroups.length} muscle group categories:\n`);
  
  let totalFiles = 0;
  let uploadedFiles = 0;
  let skippedFiles = 0;
  let errorFiles = 0;
  
  const uploadResults = {};
  
  // Process each muscle group
  for (const muscleGroup of muscleGroups) {
    const groupPath = path.join(basePath, muscleGroup);
    
    if (!fs.existsSync(groupPath)) {
      console.log(`⚠️  Directory not found: ${muscleGroup}/`);
      continue;
    }
    
    const gifFiles = fs.readdirSync(groupPath).filter(f => f.endsWith('.gif'));
    totalFiles += gifFiles.length;
    
    console.log(`\n📂 ${muscleGroup.toUpperCase()} (${gifFiles.length} files):`);
    uploadResults[muscleGroup] = {
      total: gifFiles.length,
      uploaded: 0,
      skipped: 0,
      errors: 0
    };
    
    // Upload each file in this muscle group
    for (const file of gifFiles) {
      const filePath = path.join(groupPath, file);
      const supabasePath = `${muscleGroup}/${file}`;
      
      try {
        // Read the file
        const fileBuffer = fs.readFileSync(filePath);
        
        // Check if file already exists in Supabase
        const { data: existingFile } = await supabase.storage
          .from('exercise-gifs')
          .list(muscleGroup, {
            search: file
          });
        
        const fileExists = existingFile && existingFile.some(f => f.name === file);
        
        if (fileExists) {
          console.log(`  ⏭️  ${file} (already exists)`);
          uploadResults[muscleGroup].skipped++;
          skippedFiles++;
          continue;
        }
        
        // Upload the file
        const { data, error } = await supabase.storage
          .from('exercise-gifs')
          .upload(supabasePath, fileBuffer, {
            contentType: 'image/gif',
            cacheControl: '3600',
            upsert: false
          });
        
        if (error) {
          console.log(`  ❌ ${file}: ${error.message}`);
          uploadResults[muscleGroup].errors++;
          errorFiles++;
        } else {
          console.log(`  ✅ ${file}`);
          uploadResults[muscleGroup].uploaded++;
          uploadedFiles++;
        }
        
        // Small delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 100));
        
      } catch (error) {
        console.log(`  ❌ ${file}: ${error.message}`);
        uploadResults[muscleGroup].errors++;
        errorFiles++;
      }
    }
  }
  
  // Summary
  console.log('\n\n=== Upload Summary ===\n');
  
  Object.entries(uploadResults).forEach(([group, results]) => {
    const status = results.errors > 0 ? '⚠️ ' : results.uploaded > 0 ? '✅' : '⏭️ ';
    console.log(`${status} ${group.padEnd(12)}: ${results.uploaded.toString().padStart(2)}/${results.total.toString().padStart(2)} uploaded, ${results.skipped} skipped, ${results.errors} errors`);
  });
  
  console.log('\n📊 Overall Statistics:');
  console.log(`Total files processed: ${totalFiles}`);
  console.log(`Successfully uploaded: ${uploadedFiles}`);
  console.log(`Skipped (already exist): ${skippedFiles}`);
  console.log(`Errors: ${errorFiles}`);
  
  const successRate = totalFiles > 0 ? ((uploadedFiles + skippedFiles) / totalFiles * 100).toFixed(1) : 0;
  console.log(`Success rate: ${successRate}%`);
  
  // Verify upload by listing Supabase contents
  console.log('\n=== Verifying Supabase Structure ===\n');
  
  for (const muscleGroup of muscleGroups.slice(0, 3)) { // Check first 3 groups
    try {
      const { data: files, error } = await supabase.storage
        .from('exercise-gifs')
        .list(muscleGroup, {
          limit: 100
        });
      
      if (error) {
        console.log(`❌ Error listing ${muscleGroup}: ${error.message}`);
      } else {
        const gifCount = files ? files.filter(f => f.name && f.name.endsWith('.gif')).length : 0;
        console.log(`✅ ${muscleGroup}/: ${gifCount} GIF files in Supabase`);
      }
    } catch (error) {
      console.log(`❌ Error checking ${muscleGroup}: ${error.message}`);
    }
  }
  
  if (errorFiles === 0) {
    console.log('\n🎉 SUCCESS! All GIFs uploaded to Supabase with muscle group structure!');
    console.log('\nNext steps:');
    console.log('1. Test the application to verify GIFs load correctly');
    console.log('2. Handle any remaining duplicate files');
    console.log('3. Clean up old flat files in Supabase (optional)');
  } else {
    console.log(`\n⚠️  Upload completed with ${errorFiles} errors. Please review and retry failed uploads.`);
  }
  
  return {
    totalFiles,
    uploadedFiles,
    skippedFiles,
    errorFiles,
    successRate: parseFloat(successRate)
  };
}

// Check for Supabase credentials and run upload
if (require.main === module) {
  uploadAllToSupabase().catch(console.error);
}

module.exports = uploadAllToSupabase;
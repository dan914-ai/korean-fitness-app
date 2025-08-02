const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

// Supabase configuration
const supabaseUrl = 'https://ayttqsgttuvdhvbvbnsk.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF5dHRxc2d0dHV2ZGh2YnZibnNrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTMxNzI0NzgsImV4cCI6MjA2ODc0ODQ3OH0.qUu0TNp2Q3cGBZjWJQHAype9gBN303G5yGo13CayMDA';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function uploadMissingFiles() {
  try {
    const missingFilesPath = path.join(__dirname, 'missing-files.txt');
    
    if (!fs.existsSync(missingFilesPath)) {
      console.error('missing-files.txt not found');
      return;
    }
    
    const content = fs.readFileSync(missingFilesPath, 'utf8');
    const lines = content.split('\n').filter(line => line.trim());
    
    console.log(`Found ${lines.length} missing files to upload\n`);
    
    let successCount = 0;
    let failCount = 0;
    let skipCount = 0;
    let tooLargeCount = 0;
    
    // Check existing files first
    const { data: existingFiles } = await supabase.storage
      .from('exercise-gifs')
      .list('', { limit: 1000 });
    
    const existingNames = existingFiles ? existingFiles.map(f => f.name) : [];
    console.log(`${existingNames.length} files already in bucket\n`);
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const [englishName, fullPath] = line.split('\t');
      
      if (!englishName || !fullPath) {
        console.log(`[${i + 1}/${lines.length}] Skipping invalid line`);
        skipCount++;
        continue;
      }
      
      // Skip if already exists
      if (existingNames.includes(englishName)) {
        console.log(`[${i + 1}/${lines.length}] Skipping ${englishName} (exists)`);
        skipCount++;
        continue;
      }
      
      console.log(`[${i + 1}/${lines.length}] Uploading ${englishName}...`);
      
      try {
        if (!fs.existsSync(fullPath)) {
          console.error(`❌ File not found: ${fullPath}`);
          failCount++;
          continue;
        }
        
        // Check file size first (Supabase has limits)
        const stats = fs.statSync(fullPath);
        const fileSizeMB = stats.size / (1024 * 1024);
        
        if (fileSizeMB > 50) {
          console.log(`⚠️ File too large: ${fileSizeMB.toFixed(2)}MB - skipping`);
          tooLargeCount++;
          continue;
        }
        
        const fileBuffer = fs.readFileSync(fullPath);
        const { data, error } = await supabase.storage
          .from('exercise-gifs')
          .upload(englishName, fileBuffer, {
            contentType: 'image/gif',
            upsert: true
          });
        
        if (error) {
          if (error.message.includes('exceeded the maximum allowed size')) {
            console.log(`⚠️ File too large - skipped`);
            tooLargeCount++;
          } else {
            console.error(`❌ Failed: ${error.message}`);
            failCount++;
          }
        } else {
          console.log(`✅ Success`);
          successCount++;
        }
      } catch (error) {
        if (error.message.includes('exceeded the maximum allowed size')) {
          console.log(`⚠️ File too large - skipped`);
          tooLargeCount++;
        } else {
          console.error(`❌ Error: ${error.message}`);
          failCount++;
        }
      }
      
      // Small delay to avoid rate limits
      await new Promise(resolve => setTimeout(resolve, 300));
      
      // Progress update every 20 files
      if ((i + 1) % 20 === 0) {
        console.log(`\n--- Progress: ${i + 1}/${lines.length} processed ---`);
        console.log(`✅ Success: ${successCount}, ❌ Failed: ${failCount}, ⏭️ Skipped: ${skipCount}, ⚠️ Too large: ${tooLargeCount}\n`);
      }
    }
    
    console.log('\n=== Upload Complete ===');
    console.log(`✅ Successful: ${successCount}`);
    console.log(`⏭️  Skipped (exists): ${skipCount}`);
    console.log(`⚠️  Too large: ${tooLargeCount}`);
    console.log(`❌ Failed: ${failCount}`);
    console.log(`Total processed: ${lines.length}`);
    
    if (successCount > 0) {
      console.log('\nSample URLs to verify:');
      console.log(`${supabaseUrl}/storage/v1/object/public/exercise-gifs/barbell_bench_press.gif`);
      console.log(`${supabaseUrl}/storage/v1/object/public/exercise-gifs/lat_pulldown.gif`);
    }
    
    // Final count check
    const { data: finalFiles } = await supabase.storage
      .from('exercise-gifs')
      .list('', { limit: 1000 });
    
    console.log(`\nTotal files now in bucket: ${finalFiles ? finalFiles.length : 'unknown'}`);
    
  } catch (error) {
    console.error('Fatal error:', error);
  }
}

uploadMissingFiles();
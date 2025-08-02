const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

// Supabase configuration
const supabaseUrl = 'https://ayttqsgttuvdhvbvbnsk.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF5dHRxc2d0dHV2ZGh2YnZibnNrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTMxNzI0NzgsImV4cCI6MjA2ODc0ODQ3OH0.qUu0TNp2Q3cGBZjWJQHAype9gBN303G5yGo13CayMDA';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Read upload list
const uploadListPath = path.join(__dirname, 'upload-list.txt');
const uploadList = fs.readFileSync(uploadListPath, 'utf8')
  .split('\n')
  .filter(line => line.trim())
  .map(line => {
    const [uploadName, fullPath] = line.split('\t');
    return { uploadName, fullPath };
  });

console.log(`Found ${uploadList.length} files to upload\n`);

async function uploadFile(item, index) {
  try {
    console.log(`[${index + 1}/${uploadList.length}] Uploading ${item.uploadName}...`);
    
    // Read file
    const fileBuffer = fs.readFileSync(item.fullPath);
    
    // Upload to Supabase
    const { data, error } = await supabase.storage
      .from('exercise-gifs')
      .upload(item.uploadName, fileBuffer, {
        contentType: 'image/gif',
        upsert: true // Overwrite if exists
      });

    if (error) {
      console.error(`❌ Failed: ${item.uploadName} - ${error.message}`);
      return false;
    }
    
    console.log(`✅ Success: ${item.uploadName}`);
    return true;
  } catch (error) {
    console.error(`❌ Error: ${item.uploadName} - ${error.message}`);
    return false;
  }
}

async function uploadAllFiles() {
  let successCount = 0;
  let failCount = 0;
  
  // Upload files sequentially to avoid rate limits
  for (let i = 0; i < uploadList.length; i++) {
    const success = await uploadFile(uploadList[i], i);
    if (success) {
      successCount++;
    } else {
      failCount++;
    }
    
    // Small delay between uploads
    if (i < uploadList.length - 1) {
      await new Promise(resolve => setTimeout(resolve, 500));
    }
  }
  
  console.log('\n=== Upload Complete ===');
  console.log(`✅ Successful: ${successCount}`);
  console.log(`❌ Failed: ${failCount}`);
  console.log(`Total: ${uploadList.length}`);
  
  // Generate verification URLs
  if (successCount > 0) {
    console.log('\nSample URLs to verify:');
    uploadList.slice(0, 5).forEach(item => {
      console.log(`${supabaseUrl}/storage/v1/object/public/exercise-gifs/${item.uploadName}`);
    });
  }
}

// Run the upload
uploadAllFiles().catch(console.error);
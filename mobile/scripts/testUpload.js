const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');

// Supabase configuration
const supabaseUrl = 'https://ayttqsgttuvdhvbvbnsk.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF5dHRxc2d0dHV2ZGh2YnZibnNrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTMxNzI0NzgsImV4cCI6MjA2ODc0ODQ3OH0.qUu0TNp2Q3cGBZjWJQHAype9gBN303G5yGo13CayMDA';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function testUpload() {
  try {
    console.log('Testing Supabase upload...');
    
    // Read a test file
    const testFile = './assets/exercise-gifs/shoulders/덤벨 리어 델트 레이즈.gif';
    const fileBuffer = fs.readFileSync(testFile);
    
    console.log('File size:', fileBuffer.length, 'bytes');
    
    // Try to upload
    const { data, error } = await supabase.storage
      .from('exercise-gifs')
      .upload('test.gif', fileBuffer, {
        contentType: 'image/gif',
        upsert: true
      });
    
    if (error) {
      console.log('❌ Upload failed:', error.message);
      console.log('\nThis means RLS is still enabled on the bucket.');
      console.log('Please disable RLS in Supabase Dashboard:');
      console.log('1. Go to Storage → exercise-gifs bucket');
      console.log('2. Click on Configuration/Settings');
      console.log('3. Disable Row Level Security');
    } else {
      console.log('✅ Upload successful!');
      console.log('URL:', `${supabaseUrl}/storage/v1/object/public/exercise-gifs/test.gif`);
      console.log('\nYou can now run the full upload script:');
      console.log('node scripts/uploadToSupabaseSDK.js');
    }
  } catch (error) {
    console.error('Error:', error.message);
  }
}

testUpload();
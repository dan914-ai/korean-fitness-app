const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://nwpyliujuimufkfjolsj.supabase.co';
const supabaseKey = process.env.SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im53cHlsaXVqdWltdWZrZmpvbHNqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTM2NjIzNjgsImV4cCI6MjA2OTIzODM2OH0.dWYh2ROhXN6n4scKc-gKMMPUjVXBXD2xv5l-UGqyTZA';

const supabase = createClient(supabaseUrl, supabaseKey);

async function debugThumbnails() {
  console.log('🔍 Debugging thumbnail issues...\n');
  
  // Check if thumbnails exist in the same bucket
  const testCases = [
    { folder: 'pectorals', file: 'barbell-bench-press' },
    { folder: 'back', file: 'barbell-rows' },
    { folder: 'quadriceps', file: 'barbell-squat' }
  ];
  
  for (const test of testCases) {
    console.log(`\n📁 Checking ${test.folder}/${test.file}:`);
    
    // Check for GIF
    const gifUrl = `https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/${test.folder}/${test.file}.gif`;
    console.log(`GIF URL: ${gifUrl}`);
    
    // Check for thumbnail with -thumb.jpg
    const thumbUrl = `https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/${test.folder}/${test.file}-thumb.jpg`;
    console.log(`Thumbnail URL: ${thumbUrl}`);
    
    // List files in the folder to see what's actually there
    try {
      const { data, error } = await supabase.storage
        .from('exercise-gifs')
        .list(test.folder, {
          limit: 100,
          search: test.file
        });
        
      if (error) {
        console.log('❌ Error listing files:', error.message);
      } else {
        console.log(`📋 Files found with "${test.file}" in name:`);
        data.forEach(file => {
          console.log(`   - ${file.name} (${file.metadata?.size || 'unknown'} bytes)`);
        });
      }
    } catch (err) {
      console.log('❌ Exception:', err.message);
    }
  }
  
  // Check if there's a separate thumbnails bucket
  console.log('\n\n🗂️ Checking for exercise-thumbnails bucket:');
  try {
    const { data, error } = await supabase.storage
      .from('exercise-thumbnails')
      .list();
      
    if (error) {
      console.log('❌ No exercise-thumbnails bucket found or access denied');
    } else {
      console.log('✅ exercise-thumbnails bucket exists');
      console.log('Folders:', data.map(f => f.name).join(', '));
    }
  } catch (err) {
    console.log('❌ Exception:', err.message);
  }
}

debugThumbnails().catch(console.error);
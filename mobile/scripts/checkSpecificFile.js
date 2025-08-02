const { createClient } = require('@supabase/supabase-js');

// Supabase configuration
const supabaseUrl = 'https://ayttqsgttuvdhvbvbnsk.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF5dHRxc2d0dHV2ZGh2YnZibnNrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTMxNzI0NzgsImV4cCI6MjA2ODc0ODQ3OH0.qUu0TNp2Q3cGBZjWJQHAype9gBN303G5yGo13CayMDA';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function checkFile() {
  try {
    // List all files and check if our test files exist
    const { data, error } = await supabase.storage
      .from('exercise-gifs')
      .list('', { limit: 1000 });
    
    if (error) {
      console.error('Error listing files:', error);
      return;
    }
    
    console.log(`Total files in bucket: ${data.length}\n`);
    
    // Check specific files
    const testFiles = [
      'dumbbell_bench_press.gif',
      'dumbbell_rear_delt_raise.gif',
      'barbell_squat.gif',
      'test.gif'
    ];
    
    testFiles.forEach(filename => {
      const exists = data.some(f => f.name === filename);
      const url = `${supabaseUrl}/storage/v1/object/public/exercise-gifs/${filename}`;
      console.log(`${exists ? '✅' : '❌'} ${filename}`);
      if (exists) {
        console.log(`   ${url}`);
      }
      console.log();
    });
    
    // Show first 10 files
    console.log('First 10 files in bucket:');
    data.slice(0, 10).forEach(file => {
      console.log(`- ${file.name}`);
    });
    
  } catch (error) {
    console.error('Error:', error);
  }
}

checkFile();
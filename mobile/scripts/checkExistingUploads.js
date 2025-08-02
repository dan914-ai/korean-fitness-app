const { createClient } = require('@supabase/supabase-js');

// Supabase configuration
const supabaseUrl = 'https://ayttqsgttuvdhvbvbnsk.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF5dHRxc2d0dHV2ZGh2YnZibnNrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTMxNzI0NzgsImV4cCI6MjA2ODc0ODQ3OH0.qUu0TNp2Q3cGBZjWJQHAype9gBN303G5yGo13CayMDA';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function checkExistingFiles() {
  try {
    console.log('Checking existing files in exercise-gifs bucket...\n');
    
    // List all files in the bucket
    const { data, error } = await supabase.storage
      .from('exercise-gifs')
      .list('', {
        limit: 1000,
        offset: 0
      });
    
    if (error) {
      console.error('Error listing files:', error);
      return;
    }
    
    if (!data || data.length === 0) {
      console.log('No files found in the bucket.');
      return;
    }
    
    console.log(`Found ${data.length} files in the bucket:\n`);
    
    // Group by file type
    const groups = {
      korean: [],
      english: [],
      other: []
    };
    
    data.forEach(file => {
      if (file.name.includes('test')) {
        groups.other.push(file.name);
      } else if (/[\u3131-\uD79D]/.test(file.name)) {
        // Contains Korean characters
        groups.korean.push(file.name);
      } else {
        groups.english.push(file.name);
      }
    });
    
    if (groups.korean.length > 0) {
      console.log(`Korean-named files (${groups.korean.length}):`);
      groups.korean.slice(0, 10).forEach(f => console.log(`  - ${f}`));
      if (groups.korean.length > 10) console.log(`  ... and ${groups.korean.length - 10} more`);
      console.log();
    }
    
    if (groups.english.length > 0) {
      console.log(`English-named files (${groups.english.length}):`);
      groups.english.slice(0, 10).forEach(f => console.log(`  - ${f}`));
      if (groups.english.length > 10) console.log(`  ... and ${groups.english.length - 10} more`);
      console.log();
    }
    
    if (groups.other.length > 0) {
      console.log(`Other files (${groups.other.length}):`);
      groups.other.forEach(f => console.log(`  - ${f}`));
      console.log();
    }
    
    // Check some sample URLs
    console.log('\nSample URLs to verify:');
    const samples = data.slice(0, 3);
    samples.forEach(file => {
      console.log(`${supabaseUrl}/storage/v1/object/public/exercise-gifs/${file.name}`);
    });
    
  } catch (error) {
    console.error('Exception:', error);
  }
}

checkExistingFiles();
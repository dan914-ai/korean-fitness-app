const { createClient } = require('@supabase/supabase-js');

// Supabase configuration
const supabaseUrl = 'https://ayttqsgttuvdhvbvbnsk.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF5dHRxc2d0dHV2ZGh2YnZibnNrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTMxNzI0NzgsImV4cCI6MjA2ODc0ODQ3OH0.qUu0TNp2Q3cGBZjWJQHAype9gBN303G5yGo13CayMDA';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function createBucket() {
  try {
    // First, list existing buckets
    const { data: buckets, error: listError } = await supabase.storage.listBuckets();
    
    if (listError) {
      console.error('Error listing buckets:', listError);
      return;
    }
    
    console.log('Existing buckets:', buckets.map(b => b.name));
    
    // Check if exercise-gifs bucket exists
    const bucketExists = buckets.some(b => b.name === 'exercise-gifs');
    
    if (bucketExists) {
      console.log('✅ Bucket "exercise-gifs" already exists');
      return;
    }
    
    // Create the bucket
    const { data, error } = await supabase.storage.createBucket('exercise-gifs', {
      public: true,
      allowedMimeTypes: ['image/gif', 'image/jpeg', 'image/png'],
      fileSizeLimit: 10485760 // 10MB
    });
    
    if (error) {
      console.error('Error creating bucket:', error);
      return;
    }
    
    console.log('✅ Created bucket "exercise-gifs":', data);
    
  } catch (error) {
    console.error('Exception:', error);
  }
}

// Check if we can access storage at all
async function checkStorageAccess() {
  try {
    console.log('\nChecking storage access...');
    console.log('Supabase URL:', supabaseUrl);
    
    // Try to list buckets
    const { data, error } = await supabase.storage.listBuckets();
    
    if (error) {
      console.error('❌ Cannot access storage:', error);
      console.log('\nPossible issues:');
      console.log('1. Check if Storage is enabled in your Supabase project');
      console.log('2. Verify the anon key has storage permissions');
      console.log('3. Check if the project URL is correct');
    } else {
      console.log('✅ Storage access confirmed');
      console.log('Available buckets:', data.map(b => b.name));
    }
  } catch (error) {
    console.error('Exception checking storage:', error);
  }
}

// Run checks
checkStorageAccess().then(() => createBucket());
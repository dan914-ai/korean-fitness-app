const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function createBucket() {
  console.log('🪣 Creating exercise-gifs bucket...');
  
  try {
    const { data, error } = await supabase.storage.createBucket('exercise-gifs', {
      public: true,
      allowedMimeTypes: ['image/gif'],
      fileSizeLimit: 10485760, // 10MB max per file
    });
    
    if (error) {
      if (error.message.includes('already exists')) {
        console.log('✅ Bucket already exists!');
      } else {
        console.error('❌ Error creating bucket:', error.message);
        return;
      }
    } else {
      console.log('✅ Bucket created successfully!');
    }
    
    // Test bucket access
    const { data: buckets, error: listError } = await supabase.storage.listBuckets();
    if (listError) {
      console.error('❌ Error listing buckets:', listError.message);
    } else {
      const exerciseBucket = buckets.find(b => b.name === 'exercise-gifs');
      if (exerciseBucket) {
        console.log('✅ exercise-gifs bucket confirmed');
        console.log('📦 Bucket details:', {
          name: exerciseBucket.name,
          public: exerciseBucket.public,
          created: exerciseBucket.created_at
        });
      }
    }
    
  } catch (error) {
    console.error('❌ Failed to create bucket:', error.message);
  }
}

createBucket();
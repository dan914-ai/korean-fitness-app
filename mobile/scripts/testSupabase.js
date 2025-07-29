const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

console.log('🔧 Testing Supabase connection...');
console.log('URL:', supabaseUrl);
console.log('Key:', supabaseKey ? `${supabaseKey.substring(0, 20)}...` : 'NOT SET');

const supabase = createClient(supabaseUrl, supabaseKey);

async function testConnection() {
  try {
    // Test basic connection
    const { data, error } = await supabase.storage.listBuckets();
    
    if (error) {
      console.error('❌ Connection failed:', error.message);
      return;
    }
    
    console.log('✅ Connected successfully!');
    console.log('📦 Available buckets:', data.map(b => b.name));
    
    // Check if exercise-gifs bucket exists
    const exerciseBucket = data.find(b => b.name === 'exercise-gifs');
    if (exerciseBucket) {
      console.log('✅ exercise-gifs bucket exists');
      
      // Get bucket contents
      const { data: files, error: listError } = await supabase.storage
        .from('exercise-gifs')
        .list('', { limit: 10 });
        
      if (listError) {
        console.error('❌ Error listing bucket contents:', listError.message);
      } else {
        console.log(`📊 Current files in bucket: ${files.length}`);
      }
    } else {
      console.log('⚠️  exercise-gifs bucket does not exist');
      console.log('💡 Create it in Supabase dashboard: Storage → Create bucket → "exercise-gifs" (public)');
    }
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

testConnection();
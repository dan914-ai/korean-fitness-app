const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  'https://nwpyliujuimufkfjolsj.supabase.co',
  process.env.SUPABASE_ANON_KEY
);

async function checkBucket() {
  console.log('🔍 Checking exercise-thumbnails bucket...\n');
  
  try {
    // Try to list the bucket
    const { data, error } = await supabase.storage
      .from('exercise-thumbnails')
      .list();
    
    if (error) {
      console.log('❌ exercise-thumbnails bucket does not exist or is not accessible');
      console.log('Error:', error.message);
      
      // Check if it's a permission issue or bucket doesn't exist
      if (error.message.includes('not found')) {
        console.log('\n📝 The bucket needs to be created in Supabase dashboard');
        console.log('   1. Go to Supabase Storage');
        console.log('   2. Create new bucket named "exercise-thumbnails"');
        console.log('   3. Make it public');
      }
    } else {
      console.log('✅ exercise-thumbnails bucket exists!');
      console.log(`📁 Contains ${data.length} items`);
      
      if (data.length > 0) {
        console.log('\n📋 First few items:');
        data.slice(0, 5).forEach(item => {
          console.log(`   - ${item.name}`);
        });
      }
    }
    
    // Also check the main bucket
    console.log('\n🔍 Checking exercise-gifs bucket...');
    const { data: gifs, error: gifsError } = await supabase.storage
      .from('exercise-gifs')
      .list();
    
    if (!gifsError) {
      console.log(`✅ exercise-gifs bucket contains ${gifs.length} folders`);
    }
    
  } catch (error) {
    console.error('❌ Unexpected error:', error);
  }
}

checkBucket();
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  'https://nwpyliujuimufkfjolsj.supabase.co',
  process.env.SUPABASE_ANON_KEY
);

async function testThumbnails() {
  console.log('🔍 Testing thumbnail URLs...\n');
  
  // Test URLs
  const testCases = [
    {
      gif: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/abdominals/alternate-heel-touches.gif',
      thumb: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/abdominals/alternate-heel-touches-thumb.jpg'
    },
    {
      gif: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/barbell-bench-press.gif',
      thumb: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/barbell-bench-press-thumb.jpg'
    }
  ];
  
  for (const test of testCases) {
    console.log(`Testing: ${test.thumb.split('/').pop()}`);
    
    try {
      // Try to fetch the URL
      const response = await fetch(test.thumb);
      if (response.ok) {
        console.log(`✅ Thumbnail accessible - Status: ${response.status}, Size: ${response.headers.get('content-length')} bytes`);
      } else {
        console.log(`❌ Thumbnail not accessible - Status: ${response.status}`);
      }
    } catch (err) {
      console.log(`❌ Error fetching thumbnail: ${err.message}`);
    }
    
    console.log('---');
  }
  
  // Also check what the thumbnail service would generate
  console.log('\n🔧 Thumbnail Service Conversion:');
  testCases.forEach(test => {
    const generated = test.gif.replace('.gif', '-thumb.jpg');
    console.log(`✅ Correct: ${generated === test.thumb}`);
    console.log(`   Expected: ${test.thumb}`);
    console.log(`   Generated: ${generated}`);
    console.log('');
  });
}

testThumbnails();
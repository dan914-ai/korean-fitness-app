const { createClient } = require('@supabase/supabase-js');

// Initialize Supabase client
const supabase = createClient(
  'https://nwpyliujuimufkfjolsj.supabase.co',
  process.env.SUPABASE_ANON_KEY
);

async function generateStaticThumbnails() {
  console.log('🎯 Starting simple thumbnail generation...');
  console.log('📍 Creating static URLs by replacing .gif with .png');
  
  try {
    // Test a few categories first
    const categories = ['back', 'pectorals', 'biceps'];
    
    for (const category of categories) {
      console.log(`\n📁 Processing category: ${category}`);
      
      // List all GIFs in this category
      const { data: files, error } = await supabase.storage
        .from('exercise-gifs')
        .list(category);
      
      if (error) {
        console.log(`❌ Error listing files in ${category}:`, error.message);
        continue;
      }
      
      if (!files || files.length === 0) {
        console.log(`⚠️  No files found in ${category}`);
        continue;
      }
      
      const gifFiles = files.filter(f => f.name.endsWith('.gif'));
      console.log(`   Found ${gifFiles.length} GIF files`);
      
      // Check first 3 files
      for (const file of gifFiles.slice(0, 3)) {
        const gifUrl = `https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/${category}/${file.name}`;
        const staticUrl = gifUrl.replace('.gif', '.png');
        const jpgUrl = gifUrl.replace('.gif', '.jpg');
        
        console.log(`   🔄 ${file.name}:`);
        console.log(`      GIF: ${gifUrl}`);
        console.log(`      PNG: ${staticUrl}`);
        console.log(`      JPG: ${jpgUrl}`);
        
        // Test if static versions exist
        try {
          const pngResponse = await fetch(staticUrl, { method: 'HEAD' });
          const jpgResponse = await fetch(jpgUrl, { method: 'HEAD' });
          
          if (pngResponse.ok) {
            console.log(`      ✅ PNG version exists!`);
          } else {
            console.log(`      ❌ PNG version not found (${pngResponse.status})`);
          }
          
          if (jpgResponse.ok) {
            console.log(`      ✅ JPG version exists!`);
          } else {
            console.log(`      ❌ JPG version not found (${jpgResponse.status})`);
          }
        } catch (err) {
          console.log(`      ❌ Error checking static versions: ${err.message}`);
        }
      }
    }
    
  } catch (error) {
    console.error('❌ Fatal error:', error);
  }
}

async function main() {
  console.log('🚀 Simple Thumbnail Checker');
  console.log('===========================\n');
  
  // Check if required environment variables exist
  if (!process.env.SUPABASE_ANON_KEY) {
    console.error('❌ SUPABASE_ANON_KEY environment variable is required');
    process.exit(1);
  }
  
  // Check for static versions
  await generateStaticThumbnails();
}

if (require.main === module) {
  main().catch(console.error);
}
const { createClient } = require('@supabase/supabase-js');
const sharp = require('sharp');
const fetch = require('node-fetch');
const fs = require('fs');
const path = require('path');

// Initialize Supabase client
const supabase = createClient(
  'https://nwpyliujuimufkfjolsj.supabase.co',
  process.env.SUPABASE_ANON_KEY
);

async function generateStaticThumbnails() {
  console.log('🎯 Starting static thumbnail generation...');
  
  try {
    // Get all exercise categories
    const categories = ['back', 'pectorals', 'shoulders', 'deltoids', 'biceps', 'triceps', 
                       'quadriceps', 'hamstrings', 'glutes', 'abs', 'calves', 'forearms'];
    
    let totalProcessed = 0;
    let totalSuccess = 0;
    let totalErrors = 0;
    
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
      
      console.log(`   Found ${files.length} files`);
      
      for (const file of files) {
        if (!file.name.endsWith('.gif')) continue;
        
        totalProcessed++;
        const gifPath = `${category}/${file.name}`;
        const thumbnailName = file.name.replace('.gif', '.png');
        const thumbnailPath = `${category}/${thumbnailName}`;
        
        try {
          console.log(`   🔄 Processing: ${file.name}`);
          
          // Download the GIF
          const gifUrl = `https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/${gifPath}`;
          const response = await fetch(gifUrl);
          
          if (!response.ok) {
            console.log(`   ❌ Failed to download: ${response.status}`);
            totalErrors++;
            continue;
          }
          
          const gifBuffer = await response.buffer();
          
          // Create a static thumbnail (first frame as PNG)
          const thumbnailBuffer = await sharp(gifBuffer, { animated: false })
            .resize(120, 120, { 
              fit: 'cover',
              position: 'center'
            })
            .png({
              quality: 80,
              progressive: true
            })
            .toBuffer();
          
          // Check if thumbnail already exists
          const { data: existingFile } = await supabase.storage
            .from('exercise-thumbnails')
            .list(category, { search: thumbnailName });
          
          if (existingFile && existingFile.length > 0) {
            console.log(`   ⏭️  Thumbnail already exists: ${thumbnailName}`);
            totalSuccess++;
            continue;
          }
          
          // Upload thumbnail to exercise-thumbnails bucket
          const { error: uploadError } = await supabase.storage
            .from('exercise-thumbnails')
            .upload(thumbnailPath, thumbnailBuffer, {
              contentType: 'image/png',
              cacheControl: '3600'
            });
          
          if (uploadError) {
            console.log(`   ❌ Upload failed: ${uploadError.message}`);
            totalErrors++;
          } else {
            console.log(`   ✅ Generated thumbnail: ${thumbnailName}`);
            totalSuccess++;
          }
          
          // Small delay to avoid rate limiting
          await new Promise(resolve => setTimeout(resolve, 100));
          
        } catch (err) {
          console.log(`   ❌ Error processing ${file.name}:`, err.message);
          totalErrors++;
        }
      }
    }
    
    console.log('\n📊 SUMMARY:');
    console.log(`   Total processed: ${totalProcessed}`);
    console.log(`   Successful: ${totalSuccess}`);
    console.log(`   Errors: ${totalErrors}`);
    console.log('\n✅ Static thumbnail generation complete!');
    
  } catch (error) {
    console.error('❌ Fatal error:', error);
  }
}

// Create exercise-thumbnails bucket if it doesn't exist
async function createThumbnailsBucket() {
  console.log('🗂️  Checking exercise-thumbnails bucket...');
  
  try {
    const { data, error } = await supabase.storage
      .from('exercise-thumbnails')
      .list('', { limit: 1 });
    
    if (error && error.message.includes('not found')) {
      console.log('📦 Creating exercise-thumbnails bucket...');
      // Note: Bucket creation might need to be done via Supabase dashboard
      console.log('⚠️  Please create "exercise-thumbnails" bucket in Supabase dashboard first');
      return false;
    }
    
    console.log('✅ exercise-thumbnails bucket exists');
    return true;
  } catch (err) {
    console.log('❌ Error checking bucket:', err.message);
    return false;
  }
}

async function main() {
  console.log('🚀 Static Thumbnail Generator');
  console.log('===============================\n');
  
  // Check if required environment variables exist
  if (!process.env.SUPABASE_ANON_KEY) {
    console.error('❌ SUPABASE_ANON_KEY environment variable is required');
    process.exit(1);
  }
  
  // Check if bucket exists
  const bucketExists = await createThumbnailsBucket();
  if (!bucketExists) {
    console.log('❌ Cannot proceed without exercise-thumbnails bucket');
    process.exit(1);
  }
  
  // Generate thumbnails
  await generateStaticThumbnails();
}

if (require.main === module) {
  main().catch(console.error);
}
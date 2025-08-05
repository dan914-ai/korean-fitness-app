const { createClient } = require('@supabase/supabase-js');
const sharp = require('sharp');
const https = require('https');
const fs = require('fs').promises;
const path = require('path');

const supabase = createClient(
  'https://nwpyliujuimufkfjolsj.supabase.co',
  process.env.SUPABASE_ANON_KEY
);

// Download file from URL
function downloadFile(url) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    https.get(url, (response) => {
      if (response.statusCode !== 200) {
        reject(new Error(`Failed to download: ${response.statusCode}`));
        return;
      }
      response.on('data', chunk => chunks.push(chunk));
      response.on('end', () => resolve(Buffer.concat(chunks)));
      response.on('error', reject);
    }).on('error', reject);
  });
}

async function generateThumbnails() {
  console.log('🚀 Generating real thumbnails from GIFs...\n');
  
  if (!process.env.SUPABASE_ANON_KEY) {
    console.error('❌ SUPABASE_ANON_KEY environment variable is required');
    process.exit(1);
  }
  
  try {
    // Get all muscle group folders
    const { data: folders, error } = await supabase.storage
      .from('exercise-gifs')
      .list();
    
    if (error) throw error;
    
    console.log(`📁 Found ${folders.length} muscle group folders\n`);
    
    let totalProcessed = 0;
    let totalSuccess = 0;
    let totalErrors = 0;
    
    // Process each muscle group
    for (const folder of folders) {
      if (!folder.name || folder.name.includes('.')) continue;
      
      console.log(`\n📂 Processing ${folder.name}...`);
      
      // List GIFs in folder
      const { data: files, error: filesError } = await supabase.storage
        .from('exercise-gifs')
        .list(folder.name);
      
      if (filesError) {
        console.error(`❌ Error listing ${folder.name}:`, filesError);
        continue;
      }
      
      const gifFiles = files.filter(f => f.name.endsWith('.gif'));
      console.log(`  Found ${gifFiles.length} GIF files`);
      
      // Process all files
      const filesToProcess = gifFiles;
      
      for (const file of filesToProcess) {
        totalProcessed++;
        const gifPath = `${folder.name}/${file.name}`;
        const thumbnailName = file.name.replace('.gif', '-thumb.jpg');
        const thumbnailPath = `${folder.name}/${thumbnailName}`;
        
        try {
          // Check if thumbnail already exists in same bucket
          const { data: existingFiles } = await supabase.storage
            .from('exercise-gifs')
            .list(folder.name);
          
          const thumbnailExists = existingFiles?.some(f => f.name === thumbnailName);
          
          if (thumbnailExists) {
            console.log(`  ⏭️  Skipping ${file.name} (thumbnail exists)`);
            totalSuccess++;
            continue;
          }
          
          // Download GIF
          const gifUrl = `https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/${gifPath}`;
          console.log(`  📥 Downloading ${file.name}...`);
          const gifBuffer = await downloadFile(gifUrl);
          
          // Extract first frame and convert to JPEG
          console.log(`  🖼️  Extracting first frame...`);
          const jpegBuffer = await sharp(gifBuffer, { 
            animated: false,
            pages: 1,
            page: 0 
          })
          .resize(200, 200, { 
            fit: 'cover',
            position: 'center'
          })
          .jpeg({ 
            quality: 85,
            progressive: true
          })
          .toBuffer();
          
          // Upload thumbnail to same bucket (exercise-gifs)
          console.log(`  📤 Uploading ${thumbnailName}...`);
          const { error: uploadError } = await supabase.storage
            .from('exercise-gifs')
            .upload(thumbnailPath, jpegBuffer, {
              contentType: 'image/jpeg',
              upsert: true
            });
          
          if (uploadError) {
            throw uploadError;
          }
          
          console.log(`  ✅ Created thumbnail: ${thumbnailName}`);
          totalSuccess++;
          
        } catch (error) {
          console.error(`  ❌ Error processing ${file.name}:`, error.message);
          totalErrors++;
        }
        
        // Small delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 200));
      }
    }
    
    console.log('\n📊 Summary:');
    console.log(`  Total processed: ${totalProcessed}`);
    console.log(`  Successful: ${totalSuccess}`);
    console.log(`  Errors: ${totalErrors}`);
    
    if (totalSuccess > 0) {
      console.log('\n✅ Thumbnails generated successfully!');
      console.log('📝 Now update the app to use these thumbnails');
    }
    
  } catch (error) {
    console.error('❌ Fatal error:', error);
    process.exit(1);
  }
}

generateThumbnails();
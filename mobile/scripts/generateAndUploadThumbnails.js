const { createClient } = require('@supabase/supabase-js');
const sharp = require('sharp');
const https = require('https');
const fs = require('fs');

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

// Extract first frame from GIF and convert to JPEG
async function extractFirstFrame(gifBuffer) {
  try {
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
    
    return jpegBuffer;
  } catch (error) {
    console.error('Error extracting frame:', error);
    throw error;
  }
}

async function generateMissingThumbnails() {
  console.log('🚀 Generating thumbnails for missing exercises...\n');
  
  // Read the list of missing thumbnails
  let missingThumbnails;
  try {
    const data = fs.readFileSync('./scripts/exercises-needing-thumbnails.json', 'utf8');
    missingThumbnails = JSON.parse(data);
  } catch (error) {
    console.error('❌ Could not read exercises-needing-thumbnails.json');
    console.error('   Please run checkMissingThumbnails.js first');
    process.exit(1);
  }
  
  console.log(`📋 Processing ${missingThumbnails.length} missing thumbnails...\n`);
  
  let successCount = 0;
  let errorCount = 0;
  const errors = [];
  
  for (const exercise of missingThumbnails) {
    const { folder, file, path: gifPath } = exercise;
    const thumbnailName = file.replace('.gif', '-thumb.jpg');
    const thumbnailPath = `${folder}/${thumbnailName}`;
    
    console.log(`📸 Processing ${folder}/${file}...`);
    
    try {
      // Download GIF
      const gifUrl = `https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/${gifPath}`;
      const gifBuffer = await downloadFile(gifUrl);
      
      // Extract first frame and convert to JPEG
      const jpegBuffer = await extractFirstFrame(gifBuffer);
      
      // Upload thumbnail to Supabase
      const { error: uploadError } = await supabase.storage
        .from('exercise-gifs')
        .upload(thumbnailPath, jpegBuffer, {
          contentType: 'image/jpeg',
          upsert: true
        });
      
      if (uploadError) {
        throw uploadError;
      }
      
      console.log(`  ✅ Created: ${thumbnailName}`);
      successCount++;
      
    } catch (error) {
      console.error(`  ❌ Error: ${error.message}`);
      errors.push({ file: `${folder}/${file}`, error: error.message });
      errorCount++;
    }
    
    // Small delay to avoid rate limiting
    await new Promise(resolve => setTimeout(resolve, 150));
  }
  
  console.log('\n📊 GENERATION SUMMARY:');
  console.log(`  Total processed: ${missingThumbnails.length}`);
  console.log(`  Successful: ${successCount}`);
  console.log(`  Errors: ${errorCount}`);
  
  if (errors.length > 0) {
    console.log('\n❌ ERRORS:');
    errors.forEach(err => {
      console.log(`   - ${err.file}: ${err.error}`);
    });
  }
  
  console.log('\n✅ Thumbnail generation complete!');
  console.log('   Run checkMissingThumbnails.js again to verify coverage');
}

generateMissingThumbnails();
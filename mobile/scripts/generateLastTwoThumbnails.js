const { createClient } = require('@supabase/supabase-js');
const sharp = require('sharp');

const supabase = createClient('https://nwpyliujuimufkfjolsj.supabase.co', process.env.SUPABASE_ANON_KEY);

async function generateLastTwoThumbnails() {
  console.log('🎯 Generating thumbnails for the last 2 exercises...\n');
  
  const files = [
    'hamstrings/mixed_grip_deadlift.gif',
    'pectorals/deck_of_cards_pushups.gif'
  ];
  
  let successCount = 0;
  
  for (const filePath of files) {
    try {
      console.log(`📥 Processing: ${filePath}`);
      
      // Download the GIF
      const { data: gifBuffer, error: downloadError } = await supabase.storage
        .from('exercise-gifs')
        .download(filePath);
      
      if (downloadError) {
        console.log(`❌ Download failed: ${downloadError.message}`);
        continue;
      }
      
      // Convert to buffer if needed
      const buffer = Buffer.isBuffer(gifBuffer) ? gifBuffer : Buffer.from(await gifBuffer.arrayBuffer());
      
      // Extract first frame and create JPEG thumbnail
      const jpegBuffer = await sharp(buffer, { 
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
      
      // Create thumbnail filename
      const thumbnailPath = filePath.replace('.gif', '-thumb.jpg');
      
      // Upload thumbnail
      const { error: uploadError } = await supabase.storage
        .from('exercise-gifs')
        .upload(thumbnailPath, jpegBuffer, {
          contentType: 'image/jpeg',
          upsert: true
        });
      
      if (uploadError) {
        console.log(`❌ Upload failed: ${uploadError.message}`);
      } else {
        console.log(`✅ Created: ${thumbnailPath} (${jpegBuffer.length} bytes)`);
        successCount++;
      }
      
    } catch (error) {
      console.log(`❌ Error processing ${filePath}: ${error.message}`);
    }
  }
  
  console.log(`\n🎉 Generated ${successCount}/2 thumbnails successfully!`);
  
  if (successCount === 2) {
    console.log('✅ All remaining thumbnails generated - thumbnail system is now complete!');
  }
}

generateLastTwoThumbnails();
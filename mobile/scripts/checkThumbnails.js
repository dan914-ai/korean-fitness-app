// Script to check which thumbnails were successfully uploaded
require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

async function checkThumbnails() {
  console.log('🔍 Checking available thumbnails...');
  
  try {
    const { data, error } = await supabase.storage
      .from('exercise-gifs')
      .list('thumbnails/', {
        limit: 1000,
        sortBy: { column: 'name', order: 'asc' }
      });

    if (error) {
      console.error('Error listing thumbnails:', error);
      return;
    }

    console.log(`✅ Found ${data.length} thumbnails:`);
    
    const thumbnailMap = {};
    
    data.forEach(file => {
      if (file.name.endsWith('.png')) {
        const exerciseId = file.name.replace('.png', '');
        const publicUrl = `${supabaseUrl}/storage/v1/object/public/exercise-gifs/thumbnails/${file.name}`;
        thumbnailMap[exerciseId] = publicUrl;
        console.log(`  - ${exerciseId}`);
      }
    });

    // Save mapping to file
    const fs = require('fs');
    const path = require('path');
    
    const mappingPath = path.join(__dirname, 'thumbnailMapping.json');
    fs.writeFileSync(mappingPath, JSON.stringify(thumbnailMap, null, 2));
    
    console.log(`\n💾 Saved thumbnail mapping to ${mappingPath}`);
    console.log(`📊 Total static thumbnails available: ${Object.keys(thumbnailMap).length}`);
    
    return thumbnailMap;
    
  } catch (error) {
    console.error('Error:', error);
  }
}

if (require.main === module) {
  checkThumbnails();
}

module.exports = { checkThumbnails };
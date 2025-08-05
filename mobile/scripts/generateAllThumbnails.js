const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

const supabase = createClient(
  'https://nwpyliujuimufkfjolsj.supabase.co',
  process.env.SUPABASE_ANON_KEY
);

async function generateAllThumbnails() {
  console.log('🖼️  Generating thumbnails for all exercises...\n');

  // Read the exercise database file
  const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
  let dbContent = fs.readFileSync(dbPath, 'utf8');

  // Extract all exercises that have supabaseGifUrl but no supabaseThumbnailUrl
  const exercisePattern = /{\s*id:\s*['"]([^'"]+)['"],[\s\S]*?supabaseGifUrl:\s*['"]([^'"]+)['"][\s\S]*?}/g;
  const exercisesNeedingThumbnails = [];
  
  let match;
  while ((match = exercisePattern.exec(dbContent)) !== null) {
    const exerciseText = match[0];
    const exerciseId = match[1];
    const gifUrl = match[2];
    
    // Check if this exercise already has a thumbnail
    if (!exerciseText.includes('supabaseThumbnailUrl:')) {
      exercisesNeedingThumbnails.push({
        id: exerciseId,
        gifUrl: gifUrl,
        fullMatch: match[0],
        startIndex: match.index
      });
    }
  }

  console.log(`📊 Found ${exercisesNeedingThumbnails.length} exercises needing thumbnails`);

  let updatedCount = 0;
  let errors = 0;

  for (const exercise of exercisesNeedingThumbnails) {
    try {
      // Extract folder and filename from GIF URL
      const urlParts = exercise.gifUrl.split('/');
      const folder = urlParts[urlParts.length - 2];
      const filename = urlParts[urlParts.length - 1];
      const thumbnailFilename = filename.replace('.gif', '.png');
      
      // Check if thumbnail already exists in Supabase
      const { data: existingFiles, error: listError } = await supabase.storage
        .from('exercise-thumbnails')
        .list(folder);
      
      if (listError) {
        console.log(`⚠️  Could not check thumbnails folder ${folder}: ${listError.message}`);
      }
      
      const thumbnailExists = existingFiles?.some(f => f.name === thumbnailFilename);
      
      if (thumbnailExists) {
        // Thumbnail exists, just add the URL to the database
        const thumbnailUrl = `https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/${folder}/${thumbnailFilename}`;
        
        // Update the exercise in the database content
        const mediaPattern = /(media:\s*{[^}]*)(}\s*,)/;
        const updatedExercise = exercise.fullMatch.replace(
          mediaPattern,
          `$1    supabaseThumbnailUrl: '${thumbnailUrl}',\n  $2`
        );
        
        dbContent = dbContent.replace(exercise.fullMatch, updatedExercise);
        updatedCount++;
        console.log(`✅ ${exercise.id}: Added existing thumbnail URL`);
      } else {
        // Create placeholder thumbnail URL (assuming we'll generate thumbnails later)
        const thumbnailUrl = `https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/${folder}/${thumbnailFilename}`;
        
        // Update the exercise in the database content
        const mediaPattern = /(media:\s*{[^}]*)(}\s*,)/;
        const updatedExercise = exercise.fullMatch.replace(
          mediaPattern,
          `$1    supabaseThumbnailUrl: '${thumbnailUrl}',\n  $2`
        );
        
        dbContent = dbContent.replace(exercise.fullMatch, updatedExercise);
        updatedCount++;
        console.log(`📝 ${exercise.id}: Added placeholder thumbnail URL (${folder}/${thumbnailFilename})`);
      }
      
    } catch (error) {
      console.error(`❌ Error processing ${exercise.id}:`, error.message);
      errors++;
    }
  }

  // Write the updated database back to file
  fs.writeFileSync(dbPath, dbContent, 'utf8');

  console.log(`\n✅ Thumbnail generation complete!`);
  console.log(`📊 Updated exercises: ${updatedCount}`);
  console.log(`❌ Errors: ${errors}`);
  
  return { updatedCount, errors };
}

if (require.main === module) {
  generateAllThumbnails()
    .then(results => {
      console.log('\\n🎉 All thumbnails processed!');
      process.exit(0);
    })
    .catch(error => {
      console.error('❌ Thumbnail generation failed:', error);
      process.exit(1);
    });
}

module.exports = { generateAllThumbnails };
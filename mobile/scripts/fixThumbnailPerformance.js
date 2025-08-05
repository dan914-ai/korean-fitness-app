const fs = require('fs');
const path = require('path');

function fixThumbnailPerformance() {
  console.log('🖼️  Fixing thumbnail performance by using GIFs as fallback...\n');

  // Read the database
  const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
  let dbContent = fs.readFileSync(dbPath, 'utf8');
  
  let fixCount = 0;

  // Replace thumbnail URLs with GIF URLs (since thumbnails don't exist)
  // This will make images load immediately instead of timing out
  dbContent = dbContent.replace(
    /supabaseThumbnailUrl: 'https:\/\/nwpyliujuimufkfjolsj\.supabase\.co\/storage\/v1\/object\/public\/exercise-thumbnails\/[^']+'/g,
    (match) => {
      // Extract the path from the thumbnail URL
      const pathMatch = match.match(/exercise-thumbnails\/(.+)\.png'/);
      if (pathMatch) {
        const gifPath = pathMatch[1];
        fixCount++;
        // Use the GIF URL instead of non-existent thumbnail
        return `supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/${gifPath}.gif'`;
      }
      return match;
    }
  );

  // Also add a flag to indicate we're using GIFs as thumbnails
  dbContent = dbContent.replace(
    /supabaseThumbnailUrl: '([^']+\.gif)'/g,
    `supabaseThumbnailUrl: '$1', // Using GIF as thumbnail`
  );

  // Write back
  fs.writeFileSync(dbPath, dbContent, 'utf8');

  console.log(`✅ Fixed ${fixCount} thumbnail URLs to use GIFs instead`);
  console.log('ℹ️  This provides immediate loading instead of timing out on non-existent thumbnails');
  
  return fixCount;
}

if (require.main === module) {
  try {
    const count = fixThumbnailPerformance();
    console.log('\n🎉 Thumbnail performance fixed!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

module.exports = { fixThumbnailPerformance };
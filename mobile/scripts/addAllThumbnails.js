const fs = require('fs');
const path = require('path');

function addAllThumbnails() {
  console.log('🖼️  Adding thumbnail URLs to all exercises...\n');

  // Read the exercise database file
  const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
  let dbContent = fs.readFileSync(dbPath, 'utf8');

  let replacements = 0;
  
  // Find all lines with supabaseGifUrl that don't have supabaseThumbnailUrl
  const lines = dbContent.split('\n');
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    // If this line has supabaseGifUrl, check if the next few lines have supabaseThumbnailUrl
    if (line.includes('supabaseGifUrl:')) {
      const gifUrlMatch = line.match(/supabaseGifUrl:\s*['"]([^'"]+)['"]/);
      if (gifUrlMatch) {
        const gifUrl = gifUrlMatch[1];
        
        // Check if thumbnail already exists in the next few lines
        let hasThumbnail = false;
        for (let j = i + 1; j < Math.min(i + 5, lines.length); j++) {
          if (lines[j].includes('supabaseThumbnailUrl:')) {
            hasThumbnail = true;
            break;
          }
          if (lines[j].includes('},')) break; // End of media object
        }
        
        if (!hasThumbnail) {
          // Extract folder and filename from GIF URL
          const urlParts = gifUrl.split('/');
          const folder = urlParts[urlParts.length - 2];
          const filename = urlParts[urlParts.length - 1];
          const thumbnailFilename = filename.replace('.gif', '.png');
          const thumbnailUrl = `https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/${folder}/${thumbnailFilename}`;
          
          // Find the indentation of the current line
          const indent = line.match(/^(\s*)/)[1];
          
          // Add thumbnail URL after the gif URL line
          const thumbnailLine = `${indent}supabaseThumbnailUrl: '${thumbnailUrl}',`;
          lines.splice(i + 1, 0, thumbnailLine);
          
          replacements++;
          i++; // Skip the newly added line
        }
      }
    }
  }

  // Write the updated database back to file
  dbContent = lines.join('\n');
  fs.writeFileSync(dbPath, dbContent, 'utf8');

  console.log(`✅ Added thumbnail URLs to ${replacements} exercises`);
  return replacements;
}

if (require.main === module) {
  try {
    const count = addAllThumbnails();
    console.log(`🎉 Successfully processed ${count} exercises!`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

module.exports = { addAllThumbnails };
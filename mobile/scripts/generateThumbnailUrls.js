// Generate static thumbnail URLs from GIF URLs
const fs = require('fs');
const path = require('path');

// Function to convert GIF URL to thumbnail URL
function gifToThumbnail(gifUrl) {
  // Option 1: Use first frame service (like Cloudinary or custom service)
  // return `https://res.cloudinary.com/your-cloud/image/fetch/w_100,h_100,c_fill,f_jpg/${encodeURIComponent(gifUrl)}`;
  
  // Option 2: Use a thumbnail generation service
  // return gifUrl.replace('.gif', '_thumb.jpg');
  
  // Option 3: Use a placeholder image for now
  return 'https://via.placeholder.com/60x60/f0f0f0/666666?text=Exercise';
}

// Read database and generate new thumbnails
const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
let dbContent = fs.readFileSync(dbPath, 'utf8');

console.log('🔄 Converting GIF URLs to static thumbnails...');

// Count replacements
let replacements = 0;

// Replace thumbnailUrl with static versions
dbContent = dbContent.replace(/"thumbnailUrl": "([^"]+\.gif)"/g, (match, gifUrl) => {
  replacements++;
  const thumbnailUrl = gifToThumbnail(gifUrl);
  return `"thumbnailUrl": "${thumbnailUrl}"`;
});

console.log(`✅ Updated ${replacements} thumbnail URLs`);

// Write back to file
fs.writeFileSync(dbPath, dbContent);
console.log('💾 Database updated with static thumbnails');

console.log('\n📋 Next steps:');
console.log('1. The thumbnails now use placeholder images for fast loading');
console.log('2. You can later replace with actual thumbnail generation service');
console.log('3. Consider services like Cloudinary or custom thumbnail extraction');
// Check which exercises are missing static thumbnails
const exerciseData = require('./exerciseData.js');
const thumbnailMapping = require('./thumbnailMapping.json');

console.log('Total exercises in database:', exerciseData.EXERCISE_DATABASE.length);
console.log('Total static thumbnails generated:', Object.keys(thumbnailMapping).length);
console.log('Missing thumbnails:', exerciseData.EXERCISE_DATABASE.length - Object.keys(thumbnailMapping).length);

const missingThumbnails = exerciseData.EXERCISE_DATABASE
  .filter(ex => !thumbnailMapping[ex.id])
  .map(ex => ({ id: ex.id, name: ex.name.korean }));

console.log('\nExercises without static thumbnails:');
missingThumbnails.forEach(ex => console.log(`  - ${ex.id}: ${ex.name}`));

// Check if there were any GIF processing errors in the generation
console.log('\n📊 Analysis:');
console.log(`✅ Successfully processed: ${Object.keys(thumbnailMapping).length} exercises`);
console.log(`❌ Failed to process: ${missingThumbnails.length} exercises`);
console.log(`📈 Success rate: ${((Object.keys(thumbnailMapping).length / exerciseData.EXERCISE_DATABASE.length) * 100).toFixed(1)}%`);

// Save missing thumbnails list for reference
const fs = require('fs');
const path = require('path');
const missingPath = path.join(__dirname, 'missingThumbnails.json');
fs.writeFileSync(missingPath, JSON.stringify(missingThumbnails, null, 2));
console.log(`\n💾 Saved missing thumbnails list to: ${missingPath}`);
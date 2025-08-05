const exercises = require('../src/data/exerciseDatabase').exercises;

console.log('🔍 Checking exercise image URLs...\n');

// Check first 10 exercises with images
const exercisesWithImages = exercises.filter(ex => ex.imageUrl).slice(0, 10);

console.log(`Found ${exercises.filter(ex => ex.imageUrl).length} exercises with images\n`);

exercisesWithImages.forEach(ex => {
  console.log(`Exercise: ${ex.name} (${ex.koreanName})`);
  console.log(`Image URL: ${ex.imageUrl}`);
  console.log(`Expected thumbnail: ${ex.imageUrl.replace('.gif', '-thumb.jpg')}`);
  console.log('---');
});
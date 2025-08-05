const fs = require('fs');
const path = require('path');

// Read and dynamically load the database
const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
const content = fs.readFileSync(dbPath, 'utf8');

// Write to a temporary JS file to evaluate it
const tempPath = path.join(__dirname, 'temp-db.js');
const jsContent = content
  .replace(/export interface[\s\S]*?\}/g, '') // Remove interfaces
  .replace(/export const MUSCLE_GROUPS_KR[\s\S]*?\};/g, '') // Remove constants
  .replace(/export const EXERCISE_COUNT[\s\S]*?;/g, '')
  .replace(/export const EXERCISES_BY_MUSCLE[\s\S]*?\};/g, '')
  .replace(/export const EXERCISE_CATEGORIES[\s\S]*?\};/g, '')
  .replace(/export default[\s\S]*?;/g, '')
  .replace(/: ExerciseData\[\]/g, '') // Remove type annotation
  .replace(/export const/g, 'module.exports.');

fs.writeFileSync(tempPath, jsContent);

// Load the database
const db = require('./temp-db.js');
const exercises = db.EXERCISE_DATABASE;

// Analyze media URLs
let totalExercises = exercises.length;
let withBothUrls = 0;
let withGifOnly = 0;
let withThumbnailOnly = 0;
let withNeither = 0;
let sameUrlForBoth = 0;
let missingThumbnails = [];
let missingGifs = [];
let missingBoth = [];

exercises.forEach(exercise => {
  const hasGif = exercise.media?.supabaseGifUrl;
  const hasThumbnail = exercise.media?.supabaseThumbnailUrl;
  
  if (hasGif && hasThumbnail) {
    withBothUrls++;
    if (exercise.media.supabaseGifUrl === exercise.media.supabaseThumbnailUrl) {
      sameUrlForBoth++;
    }
  } else if (hasGif && !hasThumbnail) {
    withGifOnly++;
    missingThumbnails.push({
      id: exercise.id,
      name: exercise.name.english,
      koreanName: exercise.name.korean
    });
  } else if (!hasGif && hasThumbnail) {
    withThumbnailOnly++;
    missingGifs.push({
      id: exercise.id,
      name: exercise.name.english,
      koreanName: exercise.name.korean
    });
  } else {
    withNeither++;
    missingBoth.push({
      id: exercise.id,
      name: exercise.name.english,
      koreanName: exercise.name.korean
    });
  }
});

console.log('📊 Exercise Media Analysis:\n');
console.log(`📁 Total exercises: ${totalExercises}`);
console.log(`✅ With both GIF and thumbnail URLs: ${withBothUrls}`);
console.log(`   └─ Using same URL for both: ${sameUrlForBoth}`);
console.log(`🎬 With GIF URL only: ${withGifOnly}`);
console.log(`🖼️  With thumbnail URL only: ${withThumbnailOnly}`);
console.log(`❌ With neither: ${withNeither}`);

if (missingThumbnails.length > 0) {
  console.log('\n⚠️  Exercises missing thumbnails:');
  missingThumbnails.slice(0, 10).forEach(ex => {
    console.log(`  - ${ex.name} (${ex.koreanName})`);
  });
  if (missingThumbnails.length > 10) {
    console.log(`  ... and ${missingThumbnails.length - 10} more`);
  }
}

if (missingGifs.length > 0) {
  console.log('\n⚠️  Exercises missing GIFs:');
  missingGifs.slice(0, 10).forEach(ex => {
    console.log(`  - ${ex.name} (${ex.koreanName})`);
  });
  if (missingGifs.length > 10) {
    console.log(`  ... and ${missingGifs.length - 10} more`);
  }
}

if (missingBoth.length > 0) {
  console.log('\n❌ Exercises missing both GIFs and thumbnails:');
  missingBoth.slice(0, 10).forEach(ex => {
    console.log(`  - ${ex.name} (${ex.koreanName})`);
  });
  if (missingBoth.length > 10) {
    console.log(`  ... and ${missingBoth.length - 10} more`);
  }
}

// Clean up temp file
fs.unlinkSync(tempPath);
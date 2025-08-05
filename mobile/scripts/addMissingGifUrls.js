const fs = require('fs');
const path = require('path');

console.log('🔧 Adding missing GIF URLs to exercises...\n');

// Read the database file
const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
let content = fs.readFileSync(dbPath, 'utf8');

// Pattern to find media blocks without supabaseGifUrl
let addedGifs = 0;
let addedThumbnails = 0;

// Find exercise objects
const exercisePattern = /(\{[^{}]*id:\s*['"]([^'"]+)['"][^{}]*media:\s*\{([^}]*)\}[^}]*\})/gs;

content = content.replace(exercisePattern, (match, fullExercise, id, mediaContent) => {
  let updatedExercise = fullExercise;
  let modified = false;
  
  // Check if it has a local gifUrl but no supabaseGifUrl
  if (mediaContent.includes('gifUrl:') && !mediaContent.includes('supabaseGifUrl:')) {
    // Extract the local gif path
    const localGifMatch = mediaContent.match(/gifUrl:\s*'\.\/assets\/exercise-gifs\/([^']+)'/);
    if (localGifMatch) {
      const gifPath = localGifMatch[1];
      // Add supabaseGifUrl after gifUrl
      updatedExercise = updatedExercise.replace(
        localGifMatch[0],
        `${localGifMatch[0]},\n      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/${gifPath}'`
      );
      addedGifs++;
      modified = true;
      
      // Also add thumbnail if missing
      if (!mediaContent.includes('supabaseThumbnailUrl:')) {
        updatedExercise = updatedExercise.replace(
          /media:\s*\{([^}]+)\}/,
          (mediaMatch, mediaInner) => {
            return `media: {${mediaInner},\n      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/${gifPath}'\n    }`;
          }
        );
        addedThumbnails++;
      }
    }
  }
  
  // If no media URLs at all, try to construct from ID
  if (!mediaContent.includes('gifUrl:') && !mediaContent.includes('supabaseGifUrl:')) {
    // Guess the muscle group from the exercise (this is approximate)
    let muscleGroup = 'misc';
    
    // Check targetMuscles in the exercise
    const muscleMatch = fullExercise.match(/primary:\s*\[\s*['"]([^'"]+)['"]/);
    if (muscleMatch) {
      const muscle = muscleMatch[1].toLowerCase();
      const muscleMap = {
        'back': 'back',
        'lats': 'back',
        'biceps': 'biceps',
        'triceps': 'triceps',
        'chest': 'pectorals',
        'pectorals': 'pectorals',
        'shoulders': 'deltoids',
        'deltoids': 'deltoids',
        'legs': 'quadriceps',
        'quadriceps': 'quadriceps',
        'hamstrings': 'hamstrings',
        'glutes': 'glutes',
        'calves': 'calves',
        'forearms': 'forearms',
        'traps': 'traps',
        'abs': 'abs',
        'core': 'abs'
      };
      muscleGroup = muscleMap[muscle] || 'misc';
    }
    
    const gifPath = `${muscleGroup}/${id}.gif`;
    
    // Add both URLs
    updatedExercise = updatedExercise.replace(
      /media:\s*\{([^}]*)\}/,
      `media: {\n      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/${gifPath}',\n      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/${gifPath}'\n    }`
    );
    addedGifs++;
    addedThumbnails++;
    modified = true;
  }
  
  return updatedExercise;
});

// Write the updated content
fs.writeFileSync(dbPath, content, 'utf8');

console.log(`✅ Added ${addedGifs} missing supabaseGifUrl entries`);
console.log(`✅ Added ${addedThumbnails} missing supabaseThumbnailUrl entries`);
console.log('\n📝 All exercises should now have both GIF and thumbnail URLs.');
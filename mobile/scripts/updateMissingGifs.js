const fs = require('fs');
const path = require('path');

// Exercises that can be updated with GIFs
const updates = [];

// Function to update the database
function updateExerciseGifs() {
  const databasePath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
  let databaseContent = fs.readFileSync(databasePath, 'utf-8');
  
  let updatedCount = 0;
  
  for (const update of updates) {
    const exercisePattern = new RegExp(
      `(id:\\s*['\"]${update.exerciseId}['\""][\\s\\S]*?media:\\s*{)([^}]*)(})`,
      'g'
    );
    
    databaseContent = databaseContent.replace(exercisePattern, (match, before, mediaContent, after) => {
      // Extract the local path relative to assets folder
      const relativePath = update.gifPath.includes('Downloads') 
        ? `./assets/exercise-gifs/${path.basename(update.gifPath)}`
        : update.gifPath.replace(/.*assets\/exercise-gifs\//, './assets/exercise-gifs/');
      
      const newMediaContent = `
      gifUrl: '${relativePath}',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/${update.exerciseId}.gif'`;
      
      updatedCount++;
      return before + newMediaContent + '\n    ' + after;
    });
  }
  
  fs.writeFileSync(databasePath, databaseContent);
  console.log(`Updated ${updatedCount} exercises with GIF URLs`);
}

updateExerciseGifs();

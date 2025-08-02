const fs = require('fs');
const path = require('path');

// Copy GIF files from Downloads to assets folder
const copyGifs = [
  {
    "exerciseId": "barbell_bench_press",
    "oldGif": "./assets/exercise-gifs/all/barbell_bench_press.gif",
    "newGif": "./assets/exercise-gifs/chest/바벨 벤치프레스.gif",
    "downloadPath": "/mnt/c/Users/danny/Downloads/chest exercises/바벨 벤치프레스.gif"
  },
  {
    "exerciseId": "dips",
    "oldGif": "./assets/exercise-gifs/all/dips.gif",
    "newGif": "./assets/exercise-gifs/chest/딥스.gif",
    "downloadPath": "/mnt/c/Users/danny/Downloads/chest exercises/딥스.gif"
  },
  {
    "exerciseId": "decline_cable_fly",
    "oldGif": null,
    "newGif": "./assets/exercise-gifs/chest/디클라인 케이블 플라이.gif",
    "downloadPath": "/mnt/c/Users/danny/Downloads/chest exercises/디클라인 케이블 플라이.gif"
  }
];

// First, copy the GIF files
copyGifs.forEach(update => {
  if (fs.existsSync(update.downloadPath)) {
    const destPath = path.join(__dirname, '..', update.newGif);
    const destDir = path.dirname(destPath);
    
    // Create directory if it doesn't exist
    if (!fs.existsSync(destDir)) {
      fs.mkdirSync(destDir, { recursive: true });
    }
    
    // Copy the file
    fs.copyFileSync(update.downloadPath, destPath);
    console.log(`Copied ${path.basename(update.downloadPath)} to ${update.newGif}`);
  }
});

// Now update the database
const databasePath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
let databaseContent = fs.readFileSync(databasePath, 'utf-8');

let updatedCount = 0;

copyGifs.forEach(update => {
  // Find and update the exercise
  const pattern = new RegExp(
    `(id:\\s*['\"]${update.exerciseId}['\""][\\s\\S]*?media:\\s*{[\\s\\S]*?gifUrl:\\s*)['\""][^'\"]*['\"]`,
    'g'
  );
  
  databaseContent = databaseContent.replace(pattern, (match, prefix) => {
    updatedCount++;
    return prefix + `'${update.newGif}'`;
  });
});

fs.writeFileSync(databasePath, databaseContent);
console.log(`\nUpdated ${updatedCount} exercises with Korean GIF paths`);

const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
let dbContent = fs.readFileSync(dbPath, 'utf8');

console.log('=== Finalizing GIF Paths ===\n');

// Map the remaining matched files to appropriate categories
const finalMappings = [
  {
    old: './assets/exercise-gifs/matched/barbell-pullover.gif',
    new: './assets/exercise-gifs/back/barbell-pullover.gif',
    action: 'move to back'
  },
  {
    old: './assets/exercise-gifs/matched/face-pull.gif',
    new: './assets/exercise-gifs/shoulders/face-pull.gif',
    action: 'move to shoulders'
  },
  {
    old: './assets/exercise-gifs/matched/pull-ups.gif',
    new: './assets/exercise-gifs/back/pull-ups.gif',
    action: 'move to back'
  },
  {
    old: './assets/exercise-gifs/matched/wide-grip-lat-pulldown.gif',
    new: './assets/exercise-gifs/back/wide-grip-lat-pulldown.gif',
    action: 'move to back'
  },
  {
    old: './assets/exercise-gifs/all/barbell-pullover.gif',
    new: './assets/exercise-gifs/back/barbell-pullover.gif',
    action: 'already in back'
  },
  {
    old: './assets/exercise-gifs/all/face-pull.gif',
    new: './assets/exercise-gifs/shoulders/face-pull.gif',
    action: 'already in shoulders'
  },
  {
    old: './assets/exercise-gifs/all/wide-grip-lat-pulldown.gif',
    new: './assets/exercise-gifs/back/wide-grip-lat-pulldown.gif',
    action: 'already in back'
  }
];

// First, let's move the actual files
const basePath = path.join(__dirname, '../assets/exercise-gifs');
let movedCount = 0;

console.log('Moving files from matched/ to proper categories:\n');

finalMappings.filter(m => m.old.includes('/matched/')).forEach(mapping => {
  const fileName = path.basename(mapping.old);
  const sourceFile = path.join(basePath, 'matched', fileName);
  const targetDir = mapping.new.includes('/back/') ? 'back' : 'shoulders';
  const targetFile = path.join(basePath, targetDir, fileName);
  
  try {
    if (fs.existsSync(sourceFile)) {
      if (!fs.existsSync(targetFile)) {
        fs.renameSync(sourceFile, targetFile);
        console.log(`✅ Moved: matched/${fileName} → ${targetDir}/${fileName}`);
        movedCount++;
      } else {
        console.log(`⚠️  Target already exists: ${targetDir}/${fileName}`);
        fs.unlinkSync(sourceFile);
        console.log(`   Removed duplicate from matched/`);
      }
    }
  } catch (error) {
    console.error(`❌ Error moving ${fileName}: ${error.message}`);
  }
});

// Now update the database references
console.log('\n\nUpdating database references:\n');

let updateCount = 0;
finalMappings.forEach(mapping => {
  const occurrences = (dbContent.match(new RegExp(mapping.old.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length;
  if (occurrences > 0) {
    dbContent = dbContent.replace(
      new RegExp(mapping.old.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'),
      mapping.new
    );
    console.log(`✅ Updated: ${path.basename(mapping.old)} → ${mapping.new.split('/').slice(-2).join('/')} (${occurrences} refs)`);
    updateCount += occurrences;
  }
});

// Write the updated database
fs.writeFileSync(dbPath, dbContent);

// Final verification
const finalAllRefs = dbContent.match(/\/all\//g);
const finalMatchedRefs = dbContent.match(/\/matched\//g);
const total2Refs = dbContent.match(/-2\.gif/g);

console.log('\n=== Final Summary ===');
console.log(`Files moved: ${movedCount}`);
console.log(`Database references updated: ${updateCount}`);
console.log(`\nRemaining references:`);
console.log(`  /all/: ${finalAllRefs ? finalAllRefs.length : 0}`);
console.log(`  /matched/: ${finalMatchedRefs ? finalMatchedRefs.length : 0}`);
console.log(`  -2 duplicates: ${total2Refs ? total2Refs.length : 0}`);

if (!finalAllRefs && !finalMatchedRefs) {
  console.log('\n✅ SUCCESS! All GIF references now use proper category folders!');
  console.log('\nNext steps:');
  console.log('1. Handle the -2 duplicate files');
  console.log('2. Upload all GIFs to Supabase');
  console.log('3. Test the app');
} else {
  console.log('\n⚠️  Some references still need attention');
}
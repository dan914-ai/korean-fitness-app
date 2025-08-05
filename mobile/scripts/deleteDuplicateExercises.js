const fs = require('fs');
const path = require('path');

// List of duplicate exercises to remove (from the findDuplicateExercises.js output)
const duplicatesToRemove = [
  // Back duplicates
  'dumbbell-row-seated',
  'lat-pulldown-standard',
  
  // Biceps duplicates
  'barbell-bicep-curl',
  'cable-bicep-curl',
  'dumbbell-bicep-curl-2',
  'ez-bar-bicep-curl',
  
  // Calves duplicates
  'seated-calf-raise-2',
  
  // Forearms duplicates
  'dumbbell-reverse-wrist-curl',
  'dumbbell-wrist-curl',
  
  // Hamstrings duplicates
  'sumo-deadlift',
  
  // Pectorals duplicates
  'assisted-dips',
  'bench-dips',
  'cable-crossover-2',
  'dips-2',
  'dumbbell-bench-press',
  'dumbbell-chest-fly',
  'incline-barbell-bench-press-2',
  'machine-chest-fly',
  'machine-chest-press',
  'machine-dips',
  
  // Quadriceps duplicates
  'barbell-bulgarian-split-squat',
  'barbell-front-squat',
  'bodyweight-squat',
  'bulgarian-split-squat-2',
  'dumbbell-squat-2',
  'kettlebell-squat',
  'landmine-squat-2',
  'leg-extension-2',
  'single-leg-extension',
  'smith-machine-squat-1754132897721',
  'smith-machine-squat-2',
  
  // Traps duplicates
  'barbell-shrug-2',
  'barbell-upright-row',
  'cable-shrug',
  'cable-upright-row',
  'dumbbell-shrug',
  'dumbbell-upright-row',
  'ez-bar-upright-row',
  'single-arm-dumbbell-upright-row',
  'smith-machine-shrug',
  
  // Triceps duplicates
  'cable-tricep-kickback',
  'dumbbell-tricep-kickback-2'
];

async function deleteDuplicates() {
  console.log('🗑️  Deleting duplicate exercises from database...\n');
  
  // Read the database file
  const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
  let content = fs.readFileSync(dbPath, 'utf8');
  
  let deletedCount = 0;
  
  // For each duplicate, find and remove the entire exercise object
  for (const duplicate of duplicatesToRemove) {
    // Create a regex to find the exercise object
    // Look for exercises with media.supabaseGifUrl containing the duplicate filename
    const regex = new RegExp(
      `\\{[^{}]*id:\\s*['"]${duplicate}['"][^{}]*\\}(?:,)?`,
      'gs'
    );
    
    const matches = content.match(regex);
    if (matches && matches.length > 0) {
      console.log(`✅ Removing: ${duplicate}`);
      content = content.replace(regex, '');
      deletedCount++;
    } else {
      // Try another pattern - look for supabaseGifUrl containing the filename
      const urlRegex = new RegExp(
        `\\{[^{}]*supabaseGifUrl:[^{}]*${duplicate}\\.gif[^{}]*\\}(?:,)?`,
        'gs'
      );
      
      const urlMatches = content.match(urlRegex);
      if (urlMatches && urlMatches.length > 0) {
        console.log(`✅ Removing: ${duplicate}`);
        content = content.replace(urlRegex, '');
        deletedCount++;
      } else {
        console.log(`⚠️  Not found: ${duplicate}`);
      }
    }
  }
  
  // Clean up any double commas or trailing commas
  content = content.replace(/,\s*,/g, ',');
  content = content.replace(/,\s*\]/g, ']');
  content = content.replace(/,\s*\}/g, '}');
  
  // Count remaining exercises
  const exerciseMatches = content.match(/\{[^{}]*id:\s*['"]/g);
  const remainingCount = exerciseMatches ? exerciseMatches.length : 0;
  
  // Update the EXERCISE_COUNT
  content = content.replace(
    /export const EXERCISE_COUNT = \d+;/,
    `export const EXERCISE_COUNT = ${remainingCount};`
  );
  
  // Write back the cleaned content
  fs.writeFileSync(dbPath, content, 'utf8');
  
  console.log(`\n📊 Summary:`);
  console.log(`   - Deleted: ${deletedCount} duplicate exercises`);
  console.log(`   - Remaining: ${remainingCount} unique exercises`);
  console.log('\n✅ Database cleanup complete!');
}

deleteDuplicates().catch(console.error);
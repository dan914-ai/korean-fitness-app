const fs = require('fs');
const path = require('path');

// List of exercise IDs that were added from unused GIFs
const newlyAddedIds = [
  // Back exercises
  'dumbbell-row-seated',
  'lat-pulldown-standard',
  'rowing-machine',
  
  // Biceps exercises
  'barbell-bicep-curl',
  'barbell-preacher-curl',
  'cable-bicep-curl',
  'cable-double-bicep-curl',
  'cable-rope-bicep-curl',
  'dumbbell-bicep-curl-2',
  'dumbbell-concentration-curl',
  'ez-bar-bicep-curl',
  'ez-bar-reverse-bicep-curl',
  'spider-bicep-curl',
  'spider-ez-bar-curl',
  
  // Calves exercises
  'leg-press-calf-raise-2',
  'seated-calf-raise-2',
  'standing-calf-raise',
  
  // Deltoids exercises
  'dumbbell-rear-delt-raise',
  
  // Forearms exercises
  'dumbbell-reverse-wrist-curl',
  'dumbbell-wrist-curl',
  
  // Glutes exercises
  'barbell-hip-thrust',
  'cable-hip-abduction',
  'hip-abduction',
  'hip-abduction-inner-thigh-machine',
  'machine-standing-hip-abduction',
  'smith-machine-hip-thrust',
  
  // Hamstrings exercises
  'barbell-good-morning',
  'dumbbell-stiff-leg-deadlift',
  'kneeling-leg-curl',
  'lying-leg-curl',
  'seated-leg-curl',
  'single-leg-curl',
  'stiff-leg-deadlift',
  'sumo-deadlift',
  
  // Pectorals exercises
  'assisted-dips',
  'bench-dips',
  'cable-crossover-2',
  'decline-cable-fly',
  'decline-dumbbell-fly',
  'dips-2',
  'dumbbell-bench-press',
  'dumbbell-chest-fly',
  'incline-barbell-bench-press-2',
  'machine-chest-fly',
  'machine-chest-press',
  'machine-dips',
  'pec-dec-fly',
  'plate-chest-press',
  
  // Quadriceps exercises
  'barbell-bulgarian-split-squat',
  'barbell-front-squat',
  'barbell-lunge',
  'belt-squat',
  'bodyweight-lunge',
  'bodyweight-squat',
  'bulgarian-split-squat-2',
  'dumbbell-squat-2',
  'gymball-squat',
  'hack_squat',
  'kettlebell-squat',
  'landmine-squat-2',
  'leg-extension-2',
  'machine-leg-press',
  'reverse-v-squat',
  'single-leg-extension',
  'single-leg-press',
  'smith-machine-lunge',
  'smith-machine-squat-1754132897721',
  'smith-machine-squat-2',
  
  // Traps exercises
  'barbell-shrug-2',
  'barbell-upright-row',
  'cable-shrug',
  'cable-upright-row',
  'chest-supported-dumbbell-shrug',
  'dumbbell-shrug',
  'dumbbell-upright-row',
  'ez-bar-upright-row',
  'single-arm-dumbbell-upright-row',
  'smith-machine-shrug',
  
  // Triceps exercises
  'barbell-incline-tricep-extension',
  'barbell-lying-tricep-extension',
  'barbell-tricep-extension',
  'cable-incline-tricep-extension',
  'cable-overhead-tricep-extension',
  'cable-reverse-grip-tricep-pushdown',
  'cable-rope-tricep-extension',
  'cable-single-arm-reverse-grip-tricep-pushdown',
  'cable-tricep-kickback',
  'cable-v-bar-tricep-pushdown',
  'close-grip-bench-press',
  'dumbbell-tricep-extension-2',
  'dumbbell-tricep-extension',
  'dumbbell-tricep-kickback-2',
  'kneeling-cable-overhead-tricep-extension',
  'machine-tricep-extension-2',
  'machine-tricep-extension',
  'single-arm-cable-tricep-extension',
  'single-arm-dumbbell-tricep-extension'
];

async function removeNewlyAdded() {
  console.log(`🗑️  Removing ${newlyAddedIds.length} newly added exercises...\n`);
  
  const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
  let content = fs.readFileSync(dbPath, 'utf8');
  
  let removedCount = 0;
  
  // Remove each exercise by ID
  newlyAddedIds.forEach(id => {
    // Create regex to match the entire exercise object
    const regex = new RegExp(
      `\\{[^{}]*id:\\s*['"]${id}['"][^{}]*(?:\\{[^{}]*(?:\\{[^{}]*\\}[^{}]*)*\\}[^{}]*)*\\}(?:,)?`,
      'gs'
    );
    
    const matches = content.match(regex);
    if (matches && matches.length > 0) {
      console.log(`✅ Removing: ${id}`);
      content = content.replace(regex, '');
      removedCount++;
    } else {
      console.log(`⚠️  Not found: ${id}`);
    }
  });
  
  // Clean up any double commas or trailing commas
  content = content.replace(/,\s*,/g, ',');
  content = content.replace(/,\s*\]/g, ']');
  content = content.replace(/,\s*\}/g, '}');
  content = content.replace(/\}\s*\{/g, '},\n  {');
  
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
  console.log(`   - Attempted to remove: ${newlyAddedIds.length} exercises`);
  console.log(`   - Actually removed: ${removedCount} exercises`);
  console.log(`   - Remaining: ${remainingCount} exercises`);
  console.log('\n✅ Cleanup complete!');
}

removeNewlyAdded().catch(console.error);
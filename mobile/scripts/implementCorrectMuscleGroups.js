const fs = require('fs');
const path = require('path');

// User's corrected muscle group categorization
const correctedMuscleGroups = {
  'abdominals': [
    'alternate-heel-touches.gif',
    'knee-touch-crunch.gif',
    'tuck-crunch.gif'
  ],
  'deltoids': [
    'arnold-press.gif',
    'barbell-front-raise.gif',
    'barbell-push-press.gif',
    'barbell-shoulder-press.gif',
    'cable-front-raise.gif',
    'cable-kneeling-shoulder-press.gif',
    'dumbbell-bent-over-lateral-raise.gif',
    'dumbbell-lateral-raise.gif',
    'dumbbell-rear-delt-raise.gif',
    'handstand-push-up.gif',
    'incline-leaning-dumbbell-lateral-raise.gif',
    'landmine-press.gif',
    'leaning-single-arm-dumbbell-lateral-raise.gif',
    'machine-lateral-raise.gif',
    'machine-lateral-raise-2.gif',
    'machine-rear-delt-fly.gif',
    'machine-shoulder-press.gif',
    'machine-shoulder-press-2.gif',
    'pike-push-up.gif',
    'plate-front-raise.gif',
    'seated-barbell-shoulder-press.gif',
    'seated-dumbbell-front-raise.gif',
    'seated-dumbbell-lateral-raise.gif',
    'seated-dumbbell-shoulder-press.gif',
    'seated-ez-bar-front-raise.gif',
    'seated-smith-shoulder-press.gif',
    'shoulder-push-up.gif',
    'single-arm-cable-lateral-raise.gif',
    'single-arm-dumbbell-shoulder-press.gif',
    'smith-behind-neck-shoulder-press.gif',
    'standing-smith-shoulder-press.gif'
  ],
  'biceps': [
    'barbell-bicep-curl.gif',
    'barbell-cheat-curl.gif',
    'barbell-preacher-curl.gif',
    'cable-bicep-curl.gif',
    'cable-double-bicep-curl.gif',
    'cable-drag-curl.gif',
    'cable-rope-bicep-curl.gif',
    'crossbody-hammer-curl.gif',
    'dumbbell-bicep-curl.gif',
    'dumbbell-bicep-curl-2.gif',
    'dumbbell-concentration-curl.gif',
    'dumbbell-hammer-curl.gif',
    'ez-bar-bicep-curl.gif',
    'ez-bar-reverse-bicep-curl.gif',
    'hammer-curls.gif',
    'high-pulley-cable-curl.gif',
    'incline-dumbbell-curl.gif',
    'incline-hammer-curls.gif',
    'inner-biceps-curl.gif',
    'preacher-curls.gif',
    'single-arm-cable-bicep-curl.gif',
    'single-arm-dumbbell-preacher-curl.gif',
    'spider-bicep-curl.gif',
    'spider-curl.gif',
    'wide-grip-barbell-curl.gif',
    'zottman-curl.gif'
  ],
  'triceps': [
    'barbell-incline-tricep-extension.gif',
    'barbell-lying-tricep-extension.gif',
    'barbell-tricep-extension.gif',
    'cable-incline-tricep-extension.gif',
    'cable-overhead-tricep-extension.gif',
    'cable-reverse-grip-tricep-pushdown.gif',
    'cable-rope-tricep-extension.gif',
    'cable-single-arm-reverse-grip-tricep-pushdown.gif',
    'cable-tricep-kickback.gif',
    'cable-v-bar-tricep-pushdown.gif',
    'close-grip-bench-press.gif',
    'dumbbell-tricep-extension.gif',
    'dumbbell-tricep-extension-2.gif',
    'dumbbell-tricep-kickback.gif',
    'dumbbell-tricep-kickback-2.gif',
    'kneeling-cable-overhead-tricep-extension.gif',
    'machine-tricep-extension.gif',
    'machine-tricep-extension-2.gif',
    'overhead-tricep-stretch.gif',
    'single-arm-cable-tricep-extension.gif',
    'single-arm-dumbbell-tricep-extension.gif',
    'tricep-overhead-extension.gif',
    'triceps-pushdown.gif'
  ],
  'forearms': [
    'barbell-reverse-wrist-curl.gif',
    'barbell-wrist-curl.gif',
    'dumbbell-reverse-wrist-curl.gif',
    'dumbbell-wrist-curl.gif',
    'forearm-push-up.gif',
    'hercules_hold.gif',
    'reverse-curl.gif',
    'wrist-push-up.gif'
  ],
  'pectorals': [
    'assisted-dips.gif',
    'assisted-push-up.gif',
    'barbell-bench-press.gif',
    'barbell-decline-bench-press.gif',
    'barbell_bench_press.gif',
    'bench-dips.gif',
    'board-bench-press.gif',
    'cable-chest-fly.gif',
    'cable-crossover.gif',
    'cable-crossover-2.gif',
    'chest-press-machine.gif',
    'clapping-push-up.gif',
    'deck_of_cards_pushups.gif',
    'decline-barbell-bench-press.gif',
    'decline-cable-fly.gif',
    'decline-dumbbell-fly.gif',
    'deficit-push-ups.gif',
    'dips.gif',
    'dips-2.gif',
    'dumbbell-bench-press.gif',
    'dumbbell-chest-fly.gif',
    'floor-press.gif',
    'incline-barbell-bench-press.gif',
    'incline-barbell-bench-press-2.gif',
    'incline-dumbbell-fly.gif',
    'incline-push-up.gif',
    'knee-push-up.gif',
    'machine-chest-fly.gif',
    'machine-chest-press.gif',
    'machine-dips.gif',
    'negative-push-up.gif',
    'parallel-dips.gif',
    'pec-deck.gif',
    'pin-press.gif',
    'plate-chest-press.gif',
    'plyometric-push-up.gif',
    'push-ups-with-rotation.gif',
    'resistance-band-push-up.gif',
    'single-arm-dumbbell-press.gif',
    'smith-bench-press.gif',
    'sphinx-push-up.gif',
    'suicide_grip_bench_press.gif',
    'svend-press.gif',
    'weighted-push-up.gif'
  ],
  'back': [
    'assisted-pull-ups.gif',
    'band-pull-apart.gif',
    'banded-face-pull.gif',
    'barbell-pullover.gif',
    'barbell-row.gif',
    'behind-neck-pulldown.gif',
    'cable-face-pull.gif',
    'cable-pullover.gif',
    'cable-row.gif',
    'cable-rope-arm-pulldown.gif',
    'cable-seated-row.gif',
    'chest-supported-barbell-row.gif',
    'chest-supported-dumbbell-row.gif',
    'chest-supported-t-bar-row-machine.gif',
    'chin-up.gif',
    'close-grip-lat-pulldown.gif',
    'close-grip-pull-up.gif',
    'dead-hang.gif',
    'dumbbell-face-pull.gif',
    'dumbbell-row.gif',
    'dumbbell-row-seated.gif',
    'face-pull.gif',
    'inverted-row.gif',
    'lat-pulldown.gif',
    'lat-pulldown-standard.gif',
    'machine-high-row.gif',
    'machine-pullover.gif',
    'machine-seated-row.gif',
    'machine-t-bar-row.gif',
    'machine-wide-pulldown.gif',
    'negative-pull-up.gif',
    'neutral-grip-lat-pulldown.gif',
    'neutral-grip-pull-up.gif',
    'plate-row.gif',
    'pull-up.gif',
    'pull-ups.gif',
    'rack_pull.gif',
    'rowing-machine.gif',
    'scapular-pull-up.gif',
    'single-arm-landmine-row.gif',
    'single-arm-lat-pulldown.gif',
    'smith-barbell-row.gif',
    'standing-straight-arm-lat-pulldown.gif',
    't-bar-row.gif',
    'underhand-barbell-row.gif',
    'weighted-pull-up.gif',
    'wide-grip-lat-pulldown.gif',
    'yates-row.gif'
  ],
  'traps': [
    'barbell-shrug.gif',
    'barbell-shrug-2.gif',
    'cable-shrug.gif',
    'chest-supported-dumbbell-shrug.gif',
    'dumbbell-shrug.gif',
    'smith-machine-shrug.gif',
    'barbell-upright-row.gif',
    'cable-upright-row.gif',
    'dumbbell-upright-row.gif',
    'ez-bar-upright-row.gif',
    'single-arm-dumbbell-upright-row.gif',
    'upright-row.gif'
  ],
  'hamstrings': [
    'barbell-good-morning.gif',
    'block_pull_deadlift.gif',
    'deficit-deadlift.gif',
    'dumbbell-stiff-leg-deadlift.gif',
    'dumbbell-sumo-deadlift.gif',
    'kettlebell-sumo-deadlift.gif',
    'kettlebell_deadlift.gif',
    'landmine-deadlift.gif',
    'mixed_grip_deadlift.gif',
    'pause-deadlift.gif',
    'romanian-deadlift.gif',
    'stiff-leg-deadlift.gif',
    'suitcase-deadlift.gif',
    'sumo-deadlift.gif',
    'sumo_deadlift.gif',
    'kneeling-leg-curl.gif',
    'lying-leg-curl.gif',
    'nordic-curl.gif',
    'seated-leg-curl.gif',
    'single-leg-curl.gif'
  ],
  'glutes': [
    'barbell-hip-thrust.gif',
    'cable-hip-adduction.gif',
    'cable-pull-through.gif',
    'dumbbell-hip-thrust.gif',
    'elevated-glute-bridge.gif',
    'frog-hip-thrust.gif',
    'glute-kickback-hip-extension.gif',
    'glute-kickback-machine.gif',
    'hip-abduction.gif',
    'hip-adduction-inner-thigh-machine.gif',
    'machine-standing-hip-abduction.gif',
    'resistance-band-glute-bridge.gif',
    'single-leg-cable-kickback.gif',
    'single-leg-hip-thrust.gif',
    'smith-machine-hip-thrust.gif'
  ],
  'quadriceps': [
    'barbell-bulgarian-split-squat.gif',
    'barbell-front-squat.gif',
    'barbell-lunge.gif',
    'barbell-sumo-squat.gif',
    'barbell_squat.gif',
    'belt-squat.gif',
    'bodyweight-lunge.gif',
    'bodyweight-squat.gif',
    'bulgarian-split-squat.gif',
    'bulgarian-split-squat-2.gif',
    'deficit-reverse-lunge.gif',
    'dumbbell-front-squat.gif',
    'dumbbell-hack-squat.gif',
    'dumbbell-squat.gif',
    'dumbbell-squat-2.gif',
    'dumbbell-sumo-squat.gif',
    'front-squat.gif',
    'goblet-squat.gif',
    'gym-ball-squat.gif',
    'hack-squat.gif',
    'hack_squat.gif',
    'half-knee-bends.gif',
    'kettlebell-squat.gif',
    'kettlebell-squat-clean.gif',
    'kneeling_squat.gif',
    'landmine-squat.gif',
    'landmine-squat-2.gif',
    'leg-extension.gif',
    'leg-extension-2.gif',
    'low-bar-squat.gif',
    'machine-leg-press.gif',
    'overhead-squat.gif',
    'pistol-squat.gif',
    'reverse-squat.gif',
    'reverse-v-squat.gif',
    'sissy_squat.gif',
    'seated-knee-extension.gif',
    'single-leg-extension.gif',
    'single-leg-press.gif',
    'smith-machine-lunge.gif',
    'smith-machine-squat.gif',
    'smith-machine-squat-2.gif',
    'step-ups.gif',
    'trap-bar-deadlift.gif',
    'wide_stance_squat.gif',
    'zercher-squat.gif'
  ],
  'calves': [
    'donkey-calf-raise.gif',
    'leg-press-calf-raise.gif',
    'leg-press-calf-raise-2.gif',
    'seated-calf-raise.gif',
    'seated-calf-raise-2.gif',
    'single-leg-calf-raise.gif',
    'smith-machine-calf-raise.gif',
    'standing-calf-raise.gif'
  ],
  'compound': [
    'barbell-power-clean.gif',
    'clean-and-press.gif',
    'crossfit-cluster.gif',
    'hang-clean.gif',
    'hang-clean-and-jerk.gif',
    'kettlebell-clean-and-jerk.gif',
    'muscle-up.gif',
    'ring-muscle-up.gif',
    'sled-push.gif'
  ],
  'cardio': [
    'bike.gif',
    'duck-walk.gif',
    'elliptical-machine.gif',
    'step-mill.gif',
    'treadmill.gif'
  ]
};

function implementCorrectMuscleGroups() {
  console.log('=== Implementing Corrected Muscle Group Organization ===\n');
  
  // Verify all files are accounted for
  const allFiles = Object.values(correctedMuscleGroups).flat();
  const uniqueFiles = [...new Set(allFiles)];
  
  console.log(`Total files in new organization: ${allFiles.length}`);
  console.log(`Unique files: ${uniqueFiles.length}`);
  
  if (allFiles.length !== uniqueFiles.length) {
    console.log('⚠️  WARNING: Some files appear in multiple categories!');
    
    // Find duplicates
    const duplicates = allFiles.filter((file, index) => allFiles.indexOf(file) !== index);
    const uniqueDuplicates = [...new Set(duplicates)];
    console.log(`Duplicate files: ${uniqueDuplicates.join(', ')}`);
  }
  
  // Display the new organization
  console.log('\n=== Final Muscle Group Organization ===');
  Object.entries(correctedMuscleGroups)
    .sort(([a], [b]) => a.localeCompare(b))
    .forEach(([group, files]) => {
      console.log(`${group.toUpperCase()}: ${files.length} files`);
    });
  
  // Create the mapping for file moves
  const fileMappings = [];
  const localGifsPath = path.join(__dirname, '../assets/exercise-gifs');
  const currentCategories = ['arms', 'back', 'cardio', 'chest', 'core', 'legs', 'shoulders'];
  
  // Build current file locations
  const currentFileLocations = {};
  currentCategories.forEach(cat => {
    const catPath = path.join(localGifsPath, cat);
    if (fs.existsSync(catPath)) {
      const files = fs.readdirSync(catPath).filter(f => f.endsWith('.gif'));
      files.forEach(file => {
        currentFileLocations[file] = cat;
      });
    }
  });
  
  // Create move instructions
  Object.entries(correctedMuscleGroups).forEach(([newGroup, files]) => {
    files.forEach(file => {
      const currentLocation = currentFileLocations[file];
      if (currentLocation) {
        fileMappings.push({
          file,
          from: currentLocation,
          to: newGroup,
          fromPath: `${currentLocation}/${file}`,
          toPath: `${newGroup}/${file}`
        });
      } else {
        console.log(`⚠️  File not found in current structure: ${file}`);
      }
    });
  });
  
  // Save the implementation plan
  const implementationPlan = {
    timestamp: new Date().toISOString(),
    correctedMuscleGroups,
    fileMappings,
    statistics: {
      totalFiles: uniqueFiles.length,
      muscleGroups: Object.keys(correctedMuscleGroups).length,
      movesRequired: fileMappings.length
    },
    nextSteps: [
      '1. Create new muscle group directories',
      '2. Move files from current categories to new muscle groups',
      '3. Update exercise database to use new paths',
      '4. Upload to Supabase with new structure',
      '5. Test application'
    ]
  };
  
  fs.writeFileSync(
    path.join(__dirname, 'corrected-muscle-groups-plan.json'),
    JSON.stringify(implementationPlan, null, 2)
  );
  
  console.log('\n✅ Implementation plan saved to corrected-muscle-groups-plan.json');
  console.log(`\n📊 Summary:`);
  console.log(`- ${Object.keys(correctedMuscleGroups).length} muscle groups`);
  console.log(`- ${uniqueFiles.length} total exercises`);
  console.log(`- ${fileMappings.length} file moves required`);
  
  return implementationPlan;
}

// Run the implementation
implementCorrectMuscleGroups();
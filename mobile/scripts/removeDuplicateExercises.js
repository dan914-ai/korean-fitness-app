const fs = require('fs');
const path = require('path');

// Corrupted files that were deleted from Supabase
const deletedFiles = [
  'back/close-grip-pull-up.gif',
  'back/scapular-pull-up.gif',
  'calves/donkey-calf-raise.gif',
  'calves/leg-press-calf-raise.gif',
  'compound/barbell-power-clean.gif',
  'forearms/forearm-push-up.gif',
  'forearms/hercules_hold.gif',
  'forearms/reverse-curl.gif',
  'glutes/dumbbell-hip-thrust.gif',
  'hamstrings/dumbbell-sumo-deadlift.gif',
  'hamstrings/mixed_grip_deadlift.gif',
  'pectorals/assisted-push-up.gif',
  'pectorals/deck_of_cards_pushups.gif',
  'pectorals/negative-push-up.gif',
  'pectorals/suicide_grip_bench_press.gif',
  'back/rack_pull.gif',
  'hamstrings/block_pull_deadlift.gif',
  'hamstrings/kettlebell_deadlift.gif',
  'hamstrings/sumo_deadlift.gif',
  'pectorals/barbell_bench_press.gif',
  'quadriceps/barbell_squat.gif',
  'quadriceps/hack_squat.gif',
  'quadriceps/sissy_squat.gif',
  'quadriceps/zercher_squat.gif'
];

// Convert file paths to exercise names
const exercisesToRemove = deletedFiles.map(filePath => {
  const parts = filePath.split('/');
  const filename = parts[1];
  // Convert filename to exercise name format
  return filename
    .replace('.gif', '')
    .replace(/-/g, ' ')
    .replace(/_/g, ' ')
    .toLowerCase();
});

console.log('🔍 Exercises to remove from database:');
exercisesToRemove.forEach(name => console.log(`  - ${name}`));

// Read the current database
const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
const dbContent = fs.readFileSync(dbPath, 'utf8');

// Parse the exercises array
const exercisesMatch = dbContent.match(/const EXERCISE_DATABASE: ExerciseData\[\] = (\[[\s\S]*?\]);/);
if (!exercisesMatch) {
  console.error('❌ Could not find EXERCISE_DATABASE in file');
  process.exit(1);
}

// Parse exercises
const exercisesStr = exercisesMatch[1];
const exercises = eval(exercisesStr);

console.log(`\n📊 Current database: ${exercises.length} exercises`);

// Filter out exercises with corrupted URLs
const filteredExercises = exercises.filter(exercise => {
  const shouldRemove = deletedFiles.some(filePath => 
    exercise.imageUrl.includes(filePath) || 
    exercise.thumbnailUrl.includes(filePath)
  );
  
  if (shouldRemove) {
    console.log(`  🗑️  Removing: ${exercise.name} (${exercise.englishName})`);
  }
  
  return !shouldRemove;
});

console.log(`\n📊 After cleanup: ${filteredExercises.length} exercises`);
console.log(`   Removed: ${exercises.length - filteredExercises.length} exercises`);

// Generate new database content
const newDbContent = dbContent.replace(
  /const EXERCISE_DATABASE: ExerciseData\[\] = \[[\s\S]*?\];/,
  `const EXERCISE_DATABASE: ExerciseData[] = ${JSON.stringify(filteredExercises, null, 2)};`
);

// Write back to file
fs.writeFileSync(dbPath, newDbContent);

console.log('\n✅ Database updated successfully!');
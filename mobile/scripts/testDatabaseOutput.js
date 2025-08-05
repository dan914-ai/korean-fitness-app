// Test what the database service actually returns
const path = require('path');

// Mock the imports
global.EXERCISE_DATABASE = require('../src/data/exerciseDatabase.ts').default;

// Simple mock of the service logic
const exercises = global.EXERCISE_DATABASE;

// Simulate mapToApiExercise
function mapToApiExercise(exercise) {
  return {
    exerciseId: exercise.id.toString(),
    exerciseName: exercise.name,
    category: exercise.category,
    muscleGroup: exercise.muscleGroup,
    equipment: exercise.equipment,
    difficulty: exercise.difficulty,
    imageUrl: exercise.imageUrl || exercise.thumbnailUrl,
  };
}

// Test what getExercisesPaginated returns
console.log('Testing database output...\n');

const testExercises = exercises.slice(0, 3).map(mapToApiExercise);

console.log('Sample exercise structure:');
console.log(JSON.stringify(testExercises[0], null, 2));

console.log('\nFirst 3 exercises:');
testExercises.forEach((ex, i) => {
  console.log(`${i+1}. ${ex.exerciseName}`);
  console.log(`   imageUrl: ${ex.imageUrl}`);
  console.log(`   exerciseId: ${ex.exerciseId}`);
  console.log('');
});
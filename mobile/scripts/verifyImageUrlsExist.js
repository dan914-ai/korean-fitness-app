// Simple check to verify imageUrl exists in rendered exercises
const fs = require('fs');
const path = require('path');

console.log('Checking if imageUrl property is being passed correctly...\n');

// Read the component file
const componentPath = path.join(__dirname, '../src/screens/record/ExerciseSelectionScreen.tsx');
const componentContent = fs.readFileSync(componentPath, 'utf8');

// Check what properties are being accessed in renderExerciseItem
console.log('1. Component expects these properties:');
const imageUrlCheck = componentContent.match(/item\.imageUrl/g);
const exerciseNameCheck = componentContent.match(/item\.exerciseName/g);
console.log(`   - item.imageUrl: ${imageUrlCheck ? imageUrlCheck.length + ' times' : 'NOT FOUND'}`);
console.log(`   - item.exerciseName: ${exerciseNameCheck ? exerciseNameCheck.length + ' times' : 'NOT FOUND'}`);

// Check the render logic
const renderMatch = componentContent.match(/\{item\.imageUrl \?[\s\S]*?\}/);
if (renderMatch) {
  console.log('\n2. Image rendering logic found:');
  console.log(renderMatch[0].substring(0, 100) + '...');
}

// Check what the database service returns
const serviceContent = fs.readFileSync(path.join(__dirname, '../src/services/exerciseDatabase.service.ts'), 'utf8');
const mapMatch = serviceContent.match(/mapToApiExercise[\s\S]*?imageUrl:[^,}]*/);
if (mapMatch) {
  console.log('\n3. Database service maps imageUrl as:');
  console.log(mapMatch[0].split('\n').find(line => line.includes('imageUrl')));
}

console.log('\n4. Potential issues:');
console.log('- Component expects item.imageUrl to be truthy');
console.log('- Database has imageUrl for all 347 exercises');
console.log('- The issue might be in how the data flows from service to component');
console.log('\n5. To debug, check the browser console for:');
console.log('- "=== DEBUG: Exercise Data ==="');
console.log('- This will show the actual data structure being passed');
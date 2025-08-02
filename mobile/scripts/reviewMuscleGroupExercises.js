const fs = require('fs');
const path = require('path');

function reviewMuscleGroupExercises() {
  console.log('=== Exercise Review by Muscle Group ===\n');
  
  // Load the final mapping
  const mappingPath = path.join(__dirname, 'muscle-group-mapping-final.json');
  const mapping = JSON.parse(fs.readFileSync(mappingPath, 'utf8'));
  
  // Display each muscle group with all exercises
  Object.entries(mapping.newOrganization)
    .sort(([a], [b]) => a.localeCompare(b))
    .forEach(([muscleGroup, exercises]) => {
      console.log(`\n${muscleGroup.toUpperCase().replace(/-/g, ' ')} (${exercises.length} exercises):`);
      console.log('='.repeat(muscleGroup.length + 20));
      
      // Sort exercises alphabetically for easier review
      const sortedExercises = exercises
        .map(ex => ({
          ...ex,
          exerciseName: ex.file.replace('.gif', '').replace(/-/g, ' ')
        }))
        .sort((a, b) => a.exerciseName.localeCompare(b.exerciseName));
      
      sortedExercises.forEach(({ file, exerciseName, currentCategory, confidence }) => {
        const confidenceIcon = confidence === 'manual' || confidence === 'manual-final' ? '🔧' : '🤖';
        console.log(`  ${confidenceIcon} ${exerciseName} (${file}) [from: ${currentCategory}]`);
      });
    });
  
  // Summary with potential issues to check
  console.log('\n\n=== REVIEW CHECKLIST ===\n');
  
  const reviewPoints = [
    {
      category: 'BICEPS',
      checkFor: 'Should only contain bicep curls and variations. Look for any tricep, shoulder, or back exercises.',
      commonErrors: ['tricep extensions', 'shoulder raises', 'rows']
    },
    {
      category: 'TRICEPS', 
      checkFor: 'Should only contain tricep extensions, pushdowns, kickbacks, close-grip press. Look for any bicep exercises.',
      commonErrors: ['bicep curls', 'shoulder press', 'chest press']
    },
    {
      category: 'QUADRICEPS',
      checkFor: 'Should contain squats, lunges, leg extensions. Check for hamstring/glute-dominant exercises.',
      commonErrors: ['leg curls', 'deadlifts', 'hip thrusts']
    },
    {
      category: 'HAMSTRINGS',
      checkFor: 'Should contain leg curls, deadlifts, good mornings. No quad-dominant exercises.',
      commonErrors: ['squats', 'leg extensions', 'lunges']
    },
    {
      category: 'PECTORALS',
      checkFor: 'Should contain bench press, push-ups, flyes, dips. No shoulder-specific exercises.',
      commonErrors: ['shoulder raises', 'upright rows', 'military press']
    },
    {
      category: 'LATS',
      checkFor: 'Should contain pulldowns, pull-ups, chin-ups. No rowing or trap exercises.',
      commonErrors: ['rows', 'shrugs', 'face pulls']
    },
    {
      category: 'ANTERIOR-DELTOIDS',
      checkFor: 'Should contain front raises, shoulder press, military press. No lateral or rear delt exercises.',
      commonErrors: ['lateral raises', 'rear delt flyes', 'upright rows']
    }
  ];
  
  reviewPoints.forEach(({ category, checkFor, commonErrors }) => {
    console.log(`${category}:`);
    console.log(`  ✓ ${checkFor}`);
    console.log(`  ❌ Common errors: ${commonErrors.join(', ')}`);
    console.log('');
  });
  
  console.log('LEGEND:');
  console.log('🤖 = Auto-mapped based on keywords');
  console.log('🔧 = Manually assigned');
  console.log('[from: category] = Original category before reorganization');
  
  console.log('\n=== INSTRUCTIONS ===');
  console.log('1. Review each muscle group above');
  console.log('2. Look for exercises that seem misplaced');
  console.log('3. Check the common error patterns listed');
  console.log('4. Let me know if you find any that need to be moved');
  console.log('5. I can create a correction script for any errors found');
}

// Run the review
reviewMuscleGroupExercises();
const fs = require('fs');
const path = require('path');

// The 42 critical files that need categorized versions
const criticalFiles = [
  'military-press.gif',
  'bent-over-dumbbell-row.gif', 
  'captains-chair-leg-raise.gif',
  'dumbbell-close-grip-press.gif',
  'dumbbell-push-press.gif',
  'cable-rear-delt-row.gif',
  'kettlebell-upright-row.gif',
  'straight-leg-deadlift.gif',
  'push-jerk.gif',
  'dive-bomber-push-ups.gif',
  'dumbbell-glute-bridge.gif',
  'resistance-band-lunge.gif',
  'barbell-pendlay-row.gif',
  'tire-flip.gif',
  'body-saw-plank.gif',
  'cable-pushdown.gif',
  'cobra-push-up.gif',
  'shrimp-squat.gif',
  'frog-squat.gif',
  'single-arm-cable-lateral-raises.gif',
  'prone-y-raises.gif',
  'band-pull-aparts.gif',
  'banded-hip-thrust.gif',
  'underhand-tricep-pushdown.gif',
  'lunges.gif',
  'knuckle_pushups.gif',
  'finger_pushups.gif',
  'negative_squat.gif',
  'hex_press.gif',
  'anderson_squat.gif',
  'tempo_squat.gif',
  'lat_pulldown.gif',
  'reverse_nordic_curl.gif',
  'romanian_deadlift.gif',
  'military_press.gif',
  'wide_grip_bench_press.gif',
  'dumbbell_devils_press.gif',
  'tempo_bench_press.gif',
  'tempo_squats.gif',
  'barbell_deadlift.gif',
  'jumping_pull_ups.gif',
  'dumbbell_push_jerk.gif'
];

// Intelligent muscle group categorization based on exercise names
function categorizeCriticalFile(filename) {
  const name = filename.toLowerCase().replace('.gif', '');
  
  // Deltoids (Shoulders)
  if (name.includes('military') || name.includes('shoulder') || name.includes('lateral') || 
      name.includes('push-press') || name.includes('rear-delt') || name.includes('prone-y')) {
    return 'deltoids';
  }
  
  // Back
  if (name.includes('row') || name.includes('pulldown') || name.includes('lat_pulldown') ||
      name.includes('pull-up') || name.includes('pendlay')) {
    return 'back';
  }
  
  // Pectorals (Chest)
  if (name.includes('bench') || name.includes('press') && 
      (name.includes('chest') || name.includes('close-grip') || name.includes('wide_grip') || 
       name.includes('hex') || name.includes('dive-bomber'))) {
    return 'pectorals';
  }
  
  // Triceps
  if (name.includes('tricep') || name.includes('pushdown') || name.includes('push-up')) {
    return 'triceps';
  }
  
  // Quadriceps (Legs)
  if (name.includes('squat') || name.includes('lunge')) {
    return 'quadriceps';
  }
  
  // Hamstrings
  if (name.includes('deadlift') || name.includes('nordic') || name.includes('romanian')) {
    return 'hamstrings';
  }
  
  // Glutes
  if (name.includes('glute') || name.includes('hip-thrust')) {
    return 'glutes';
  }
  
  // Abdominals
  if (name.includes('leg-raise') || name.includes('plank') || name.includes('chair')) {
    return 'abdominals';
  }
  
  // Traps
  if (name.includes('upright')) {
    return 'traps';
  }
  
  // Compound
  if (name.includes('devils') || name.includes('jerk') || name.includes('tire')) {
    return 'compound';
  }
  
  // Default fallback based on common patterns
  if (name.includes('pull')) return 'back';
  if (name.includes('push')) return 'pectorals';
  if (name.includes('curl')) return 'biceps';
  
  return 'unknown';
}

async function analyzeCriticalFiles() {
  console.log('=== Ultra-Careful Analysis of 42 Critical Files ===\n');
  
  const categorization = {};
  const unknownFiles = [];
  const missingFiles = [];
  const existingFiles = [];
  
  console.log('🔍 Categorizing critical files by muscle group...\n');
  
  for (const filename of criticalFiles) {
    const category = categorizeCriticalFile(filename);
    
    if (category === 'unknown') {
      unknownFiles.push(filename);
      console.log(`❓ UNKNOWN: ${filename} - needs manual categorization`);
    } else {
      if (!categorization[category]) {
        categorization[category] = [];
      }
      categorization[category].push(filename);
      console.log(`✅ ${category.toUpperCase()}: ${filename}`);
    }
    
    // Check if file exists in flat structure locally or in Supabase
    // For now, we'll assume they exist since they're referenced in the database
    existingFiles.push(filename);
  }
  
  console.log(`\n📊 Categorization Summary:`);
  console.log(`   Total critical files: ${criticalFiles.length}`);
  console.log(`   Successfully categorized: ${criticalFiles.length - unknownFiles.length}`);
  console.log(`   Need manual review: ${unknownFiles.length}`);
  
  // Display categorization results
  for (const [category, files] of Object.entries(categorization)) {
    console.log(`\n📂 ${category.toUpperCase()} (${files.length} files):`);
    files.forEach(file => console.log(`     - ${file}`));
  }
  
  if (unknownFiles.length > 0) {
    console.log(`\n❓ UNKNOWN CATEGORIZATION (${unknownFiles.length} files):`);
    unknownFiles.forEach(file => console.log(`     - ${file}`));
  }
  
  // Create action plan
  const actionPlan = {
    timestamp: new Date().toISOString(),
    totalCriticalFiles: criticalFiles.length,
    categorized: criticalFiles.length - unknownFiles.length,
    needsManualReview: unknownFiles.length,
    categorization: categorization,
    unknownFiles: unknownFiles,
    nextSteps: [
      '1. Review and manually categorize unknown files',
      '2. Verify files exist in Supabase flat structure', 
      '3. Copy files to appropriate categorized folders',
      '4. Upload categorized versions to Supabase',
      '5. Update database URLs to point to categorized versions'
    ]
  };
  
  // Save the analysis
  fs.writeFileSync('./critical-files-categorization.json', JSON.stringify(actionPlan, null, 2));
  
  console.log(`\n✅ Analysis complete. Action plan saved to critical-files-categorization.json`);
  
  if (unknownFiles.length === 0) {
    console.log(`\n🟢 READY TO PROCEED: All files successfully categorized`);
  } else {
    console.log(`\n🟡 MANUAL REVIEW NEEDED: ${unknownFiles.length} files need manual categorization`);
  }
  
  return actionPlan;
}

// Run the analysis
if (require.main === module) {
  analyzeCriticalFiles()
    .then(() => {
      console.log('\n✅ Critical files analysis completed');
      process.exit(0);
    })
    .catch(error => {
      console.error('\n❌ Analysis failed:', error);
      process.exit(1);
    });
}

module.exports = { analyzeCriticalFiles, categorizeCriticalFile };
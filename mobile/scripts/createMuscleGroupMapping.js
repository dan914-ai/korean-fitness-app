const fs = require('fs');
const path = require('path');

// Define the new muscle-specific categories
const muscleGroupCategories = {
  // Upper Body - Arms
  'biceps': {
    keywords: ['bicep', 'curl', 'preacher', 'concentration', 'hammer', 'spider'],
    excludeKeywords: ['tricep', 'reverse-curl']
  },
  'triceps': {
    keywords: ['tricep', 'extension', 'kickback', 'pushdown', 'overhead-tricep', 'close-grip'],
    excludeKeywords: ['bicep']
  },
  'forearms': {
    keywords: ['wrist', 'forearm', 'reverse-curl'],
    excludeKeywords: []
  },
  
  // Upper Body - Back
  'lats': {
    keywords: ['pulldown', 'lat', 'pull-up', 'pullup', 'chin-up'],
    excludeKeywords: ['upright']
  },
  'rhomboids-traps': {
    keywords: ['row', 'shrug', 't-bar', 'face-pull', 'reverse-fly'],
    excludeKeywords: ['upright-row']
  },
  'erector-spinae': {
    keywords: ['deadlift', 'good-morning', 'hyperextension'],
    excludeKeywords: []
  },
  
  // Upper Body - Chest
  'pectorals': {
    keywords: ['bench', 'press', 'fly', 'chest', 'pec', 'push-up', 'pushup', 'dips'],
    excludeKeywords: ['shoulder', 'military', 'overhead']
  },
  
  // Upper Body - Shoulders
  'anterior-deltoids': {
    keywords: ['front-raise', 'military-press', 'shoulder-press', 'overhead-press'],
    excludeKeywords: ['lateral', 'rear']
  },
  'lateral-deltoids': {
    keywords: ['lateral-raise', 'side-raise', 'upright-row'],
    excludeKeywords: ['front', 'rear']
  },
  'posterior-deltoids': {
    keywords: ['rear-delt', 'reverse-fly', 'face-pull'],
    excludeKeywords: ['front', 'lateral']
  },
  'trapezius': {
    keywords: ['shrug'],
    excludeKeywords: []
  },
  
  // Lower Body - Legs
  'quadriceps': {
    keywords: ['squat', 'leg-extension', 'leg-press', 'lunge', 'front-squat'],
    excludeKeywords: ['curl', 'deadlift', 'calf', 'glute', 'hip']
  },
  'hamstrings': {
    keywords: ['leg-curl', 'deadlift', 'good-morning', 'stiff-leg'],
    excludeKeywords: ['extension', 'calf', 'press']
  },
  'glutes': {
    keywords: ['hip-thrust', 'glute', 'bridge', 'kickback', 'abduction'],
    excludeKeywords: ['calf']
  },
  'calves': {
    keywords: ['calf-raise', 'calf'],
    excludeKeywords: []
  },
  
  // Core
  'abdominals': {
    keywords: ['crunch', 'abs', 'plank', 'sit-up', 'heel-touches'],
    excludeKeywords: []
  },
  'obliques': {
    keywords: ['oblique', 'side-bend', 'russian-twist'],
    excludeKeywords: []
  },
  
  // Cardio & Full Body
  'cardio': {
    keywords: ['treadmill', 'bike', 'elliptical', 'step-mill', 'run', 'walk'],
    excludeKeywords: []
  },
  'compound': {
    keywords: ['clean', 'snatch', 'thruster', 'burpee', 'mountain-climber', 'power'],
    excludeKeywords: []
  }
};

// Load current local organization
function analyzeCurrentFiles() {
  console.log('=== Creating Muscle Group Mapping ===\n');
  
  const localGifsPath = path.join(__dirname, '../assets/exercise-gifs');
  const currentCategories = ['arms', 'back', 'cardio', 'chest', 'core', 'legs', 'shoulders'];
  
  const allFiles = [];
  const currentOrganization = {};
  
  // Collect all files from current categories
  currentCategories.forEach(cat => {
    const catPath = path.join(localGifsPath, cat);
    if (fs.existsSync(catPath)) {
      const files = fs.readdirSync(catPath).filter(f => f.endsWith('.gif'));
      currentOrganization[cat] = files;
      files.forEach(file => {
        allFiles.push({
          file: file,
          currentCategory: cat,
          fileName: file.replace('.gif', '').toLowerCase()
        });
      });
    }
  });
  
  console.log(`Found ${allFiles.length} total files across ${currentCategories.length} categories\n`);
  
  // Map files to new muscle groups
  const newOrganization = {};
  const unmappedFiles = [];
  
  allFiles.forEach(({ file, currentCategory, fileName }) => {
    let mapped = false;
    
    // Try to map to muscle groups
    for (const [muscleGroup, criteria] of Object.entries(muscleGroupCategories)) {
      const hasKeyword = criteria.keywords.some(keyword => fileName.includes(keyword));
      const hasExcludeKeyword = criteria.excludeKeywords.some(keyword => fileName.includes(keyword));
      
      if (hasKeyword && !hasExcludeKeyword) {
        if (!newOrganization[muscleGroup]) {
          newOrganization[muscleGroup] = [];
        }
        newOrganization[muscleGroup].push({
          file,
          currentCategory,
          confidence: 'high'
        });
        mapped = true;
        break;
      }
    }
    
    if (!mapped) {
      unmappedFiles.push({ file, currentCategory, fileName });
    }
  });
  
  // Display results
  console.log('New muscle group organization:');
  Object.entries(newOrganization)
    .sort(([a], [b]) => a.localeCompare(b))
    .forEach(([group, files]) => {
      console.log(`\n${group.toUpperCase()} (${files.length} files):`);
      files.slice(0, 5).forEach(({ file, currentCategory }) => {
        console.log(`  - ${file} (from ${currentCategory})`);
      });
      if (files.length > 5) {
        console.log(`  ... and ${files.length - 5} more`);
      }
    });
  
  if (unmappedFiles.length > 0) {
    console.log(`\nUNMAPPED FILES (${unmappedFiles.length}):`);
    unmappedFiles.slice(0, 10).forEach(({ file, currentCategory }) => {
      console.log(`  - ${file} (from ${currentCategory})`);
    });
    if (unmappedFiles.length > 10) {
      console.log(`  ... and ${unmappedFiles.length - 10} more`);
    }
  }
  
  // Statistics
  const totalMapped = Object.values(newOrganization).reduce((sum, arr) => sum + arr.length, 0);
  
  console.log('\n=== Statistics ===');
  console.log(`Total files: ${allFiles.length}`);
  console.log(`Mapped to muscle groups: ${totalMapped}`);
  console.log(`Unmapped: ${unmappedFiles.length}`);
  console.log(`Mapping success rate: ${((totalMapped / allFiles.length) * 100).toFixed(1)}%`);
  
  // Save the mapping
  const mapping = {
    timestamp: new Date().toISOString(),
    muscleGroupCategories,
    currentOrganization: Object.entries(currentOrganization).reduce((acc, [cat, files]) => {
      acc[cat] = files.length;
      return acc;
    }, {}),
    newOrganization: Object.entries(newOrganization).reduce((acc, [group, files]) => {
      acc[group] = files.map(f => ({ ...f, newPath: `${group}/${f.file}` }));
      return acc;
    }, {}),
    unmappedFiles,
    statistics: {
      total: allFiles.length,
      mapped: totalMapped,
      unmapped: unmappedFiles.length,
      successRate: ((totalMapped / allFiles.length) * 100).toFixed(1)
    }
  };
  
  fs.writeFileSync(
    path.join(__dirname, 'muscle-group-mapping.json'),
    JSON.stringify(mapping, null, 2)
  );
  
  console.log('\n✅ Muscle group mapping saved to muscle-group-mapping.json');
  
  // Next steps
  console.log('\n=== Next Steps ===');
  console.log('1. Review unmapped files and manually assign them');
  console.log('2. Create script to reorganize local files into muscle groups');
  console.log('3. Update database URLs to use new muscle group paths');
  console.log('4. Upload reorganized files to Supabase');
  
  return mapping;
}

// Run the analysis
analyzeCurrentFiles();
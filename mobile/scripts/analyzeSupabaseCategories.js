const fs = require('fs');
const path = require('path');

// Analyze Supabase file organization
function analyzeSupabaseCategories() {
  console.log('=== Analyzing Supabase Exercise Categorization ===\n');
  
  // Load the analysis from previous scan
  const analysisPath = path.join(__dirname, 'supabase-analysis.json');
  const analysis = JSON.parse(fs.readFileSync(analysisPath, 'utf8'));
  
  const supabaseFiles = analysis.supabaseFiles;
  
  // Categorize files by their structure
  const categories = {
    flat: [],  // Files with no category prefix (e.g., "barbell-squat.gif")
    categorized: {},  // Files with category prefix (e.g., "legs/barbell-squat.gif")
    unknown: []
  };
  
  // Exercise type patterns for auto-categorization
  const exercisePatterns = {
    chest: ['bench-press', 'chest', 'fly', 'dips', 'push-up', 'pec'],
    back: ['row', 'pull-up', 'pulldown', 'lat', 'deadlift', 'pull-down'],
    shoulders: ['shoulder', 'delt', 'raise', 'press', 'military', 'arnold', 'shrug', 'upright', 'face-pull'],
    arms: ['bicep', 'tricep', 'curl', 'extension', 'hammer', 'preacher', 'kickback'],
    legs: ['squat', 'lunge', 'leg', 'calf', 'glute', 'hip', 'hamstring', 'quad'],
    core: ['abs', 'crunch', 'plank', 'core', 'oblique'],
    cardio: ['run', 'bike', 'elliptical', 'treadmill', 'cardio']
  };
  
  // Analyze each file
  supabaseFiles.forEach(file => {
    if (file.includes('/')) {
      // File has category prefix
      const parts = file.split('/');
      const category = parts[0];
      const fileName = parts.slice(1).join('/');
      
      if (!categories.categorized[category]) {
        categories.categorized[category] = [];
      }
      categories.categorized[category].push(fileName);
    } else {
      // Flat file - try to determine category
      categories.flat.push(file);
    }
  });
  
  // Display results
  console.log(`Total files in Supabase: ${supabaseFiles.length}\n`);
  
  console.log('=== Current Organization ===\n');
  console.log(`Flat files (no category): ${categories.flat.length}`);
  console.log(`Categorized files: ${Object.values(categories.categorized).reduce((sum, arr) => sum + arr.length, 0)}\n`);
  
  if (Object.keys(categories.categorized).length > 0) {
    console.log('Files organized by category:');
    Object.entries(categories.categorized)
      .sort(([a], [b]) => a.localeCompare(b))
      .forEach(([cat, files]) => {
        console.log(`  ${cat}/: ${files.length} files`);
      });
  }
  
  // Auto-categorize flat files
  console.log('\n=== Auto-Categorization of Flat Files ===\n');
  
  const suggestedCategories = {};
  const uncategorizable = [];
  
  categories.flat.forEach(file => {
    let found = false;
    const fileName = file.toLowerCase();
    
    for (const [category, patterns] of Object.entries(exercisePatterns)) {
      if (patterns.some(pattern => fileName.includes(pattern))) {
        if (!suggestedCategories[category]) {
          suggestedCategories[category] = [];
        }
        suggestedCategories[category].push(file);
        found = true;
        break;
      }
    }
    
    if (!found) {
      uncategorizable.push(file);
    }
  });
  
  console.log('Suggested categorization for flat files:');
  Object.entries(suggestedCategories)
    .sort(([a], [b]) => a.localeCompare(b))
    .forEach(([cat, files]) => {
      console.log(`\n${cat.toUpperCase()} (${files.length} files):`);
      files.slice(0, 5).forEach(f => console.log(`  - ${f}`));
      if (files.length > 5) {
        console.log(`  ... and ${files.length - 5} more`);
      }
    });
  
  if (uncategorizable.length > 0) {
    console.log(`\nUncategorizable files (${uncategorizable.length}):`);
    uncategorizable.slice(0, 10).forEach(f => console.log(`  - ${f}`));
    if (uncategorizable.length > 10) {
      console.log(`  ... and ${uncategorizable.length - 10} more`);
    }
  }
  
  // Compare with local organization
  console.log('\n\n=== Local vs Supabase Organization ===\n');
  
  const localGifsPath = path.join(__dirname, '../assets/exercise-gifs');
  const localCategories = ['arms', 'back', 'cardio', 'chest', 'core', 'legs', 'shoulders'];
  const localOrganization = {};
  
  localCategories.forEach(cat => {
    const catPath = path.join(localGifsPath, cat);
    if (fs.existsSync(catPath)) {
      const files = fs.readdirSync(catPath).filter(f => f.endsWith('.gif'));
      localOrganization[cat] = files;
    }
  });
  
  console.log('Local organization:');
  Object.entries(localOrganization).forEach(([cat, files]) => {
    console.log(`  ${cat}: ${files.length} files`);
  });
  
  console.log('\nSupabase organization:');
  console.log(`  Flat (no folders): ${categories.flat.length} files`);
  if (Object.keys(categories.categorized).length > 0) {
    Object.entries(categories.categorized).forEach(([cat, files]) => {
      console.log(`  ${cat}: ${files.length} files`);
    });
  }
  
  // Recommendations
  console.log('\n=== Recommendations ===\n');
  
  if (categories.flat.length > 0) {
    console.log(`1. ${categories.flat.length} files in Supabase are not in category folders`);
    console.log('   These should be organized into folders matching local structure\n');
  }
  
  const localHasButSupabaseFlat = [];
  Object.entries(localOrganization).forEach(([cat, localFiles]) => {
    localFiles.forEach(file => {
      if (categories.flat.includes(file)) {
        localHasButSupabaseFlat.push({ file, suggestedCategory: cat });
      }
    });
  });
  
  if (localHasButSupabaseFlat.length > 0) {
    console.log(`2. ${localHasButSupabaseFlat.length} files exist locally in categories but are flat in Supabase:`);
    localHasButSupabaseFlat.slice(0, 10).forEach(({ file, suggestedCategory }) => {
      console.log(`   - ${file} → ${suggestedCategory}/${file}`);
    });
    if (localHasButSupabaseFlat.length > 10) {
      console.log(`   ... and ${localHasButSupabaseFlat.length - 10} more`);
    }
  }
  
  // Save detailed report
  const report = {
    timestamp: new Date().toISOString(),
    summary: {
      totalFiles: supabaseFiles.length,
      flatFiles: categories.flat.length,
      categorizedFiles: Object.values(categories.categorized).reduce((sum, arr) => sum + arr.length, 0)
    },
    currentOrganization: categories,
    suggestedCategorization: suggestedCategories,
    localOrganization: Object.entries(localOrganization).reduce((acc, [cat, files]) => {
      acc[cat] = files.length;
      return acc;
    }, {}),
    recommendations: localHasButSupabaseFlat
  };
  
  fs.writeFileSync(
    path.join(__dirname, 'supabase-category-analysis.json'),
    JSON.stringify(report, null, 2)
  );
  
  console.log('\n✅ Detailed report saved to supabase-category-analysis.json');
}

// Run the analysis
analyzeSupabaseCategories();
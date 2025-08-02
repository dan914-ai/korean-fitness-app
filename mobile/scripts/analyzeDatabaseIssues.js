const fs = require('fs');
const path = require('path');

async function analyzeDatabaseIssues() {
  console.log('=== Exercise Database Analysis ===\n');
  
  // 1. Analyze GIF files
  const gifAnalysis = analyzeGifFiles();
  
  // 2. Check for problematic files
  const issues = findIssues(gifAnalysis);
  
  // 3. Generate report
  generateReport(gifAnalysis, issues);
}

function analyzeGifFiles() {
  const baseDir = path.join(__dirname, '../assets/exercise-gifs');
  const analysis = {
    totalFiles: 0,
    byCategory: {},
    duplicates: [],
    problematicNames: [],
    koreanFiles: [],
    englishFiles: []
  };
  
  function scanDirectory(dir, category) {
    try {
      const files = fs.readdirSync(dir);
      
      files.forEach(file => {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        
        if (stat.isDirectory()) {
          scanDirectory(fullPath, file);
        } else if (file.endsWith('.gif')) {
          analysis.totalFiles++;
          
          if (!analysis.byCategory[category]) {
            analysis.byCategory[category] = [];
          }
          analysis.byCategory[category].push(file);
          
          // Check for Korean characters
          if (/[\u3131-\uD79D]/.test(file)) {
            analysis.koreanFiles.push({ file, category });
          } else {
            analysis.englishFiles.push({ file, category });
          }
          
          // Check for problematic names
          if (file.match(/^[_\s]+\.gif$/) || file.match(/^.\.gif$/)) {
            analysis.problematicNames.push({ file, category, issue: 'Invalid name' });
          }
        }
      });
    } catch (err) {
      console.error(`Error scanning ${dir}:`, err.message);
    }
  }
  
  scanDirectory(baseDir, 'root');
  return analysis;
}

function findIssues(analysis) {
  const issues = {
    duplicateNames: {},
    categoryMismatches: [],
    namingInconsistencies: []
  };
  
  // Find duplicate names across categories
  const allFiles = [];
  Object.entries(analysis.byCategory).forEach(([category, files]) => {
    files.forEach(file => {
      allFiles.push({ file, category });
    });
  });
  
  // Check for duplicates
  allFiles.forEach(item => {
    const baseName = item.file.toLowerCase().replace('.gif', '');
    
    allFiles.forEach(other => {
      if (item !== other && other.file.toLowerCase().replace('.gif', '') === baseName) {
        if (!issues.duplicateNames[baseName]) {
          issues.duplicateNames[baseName] = [];
        }
        if (!issues.duplicateNames[baseName].some(i => i.category === item.category)) {
          issues.duplicateNames[baseName].push(item);
        }
      }
    });
  });
  
  // Check for exercises in wrong categories
  Object.entries(analysis.byCategory).forEach(([category, files]) => {
    files.forEach(file => {
      const fileName = file.toLowerCase();
      
      // Chest exercises
      if (fileName.includes('bench') || fileName.includes('fly') || fileName.includes('chest')) {
        if (category !== 'chest' && !fileName.includes('tricep')) {
          issues.categoryMismatches.push({
            file,
            currentCategory: category,
            suggestedCategory: 'chest'
          });
        }
      }
      
      // Back exercises
      if (fileName.includes('row') || fileName.includes('pulldown') || fileName.includes('pull-up')) {
        if (category !== 'back' && !fileName.includes('upright')) {
          issues.categoryMismatches.push({
            file,
            currentCategory: category,
            suggestedCategory: 'back'
          });
        }
      }
      
      // Leg exercises
      if (fileName.includes('squat') || fileName.includes('lunge') || fileName.includes('leg')) {
        if (category !== 'legs' && !fileName.includes('split')) {
          issues.categoryMismatches.push({
            file,
            currentCategory: category,
            suggestedCategory: 'legs'
          });
        }
      }
    });
  });
  
  return issues;
}

function generateReport(analysis, issues) {
  console.log(`Total GIF files: ${analysis.totalFiles}`);
  console.log(`Korean-named files: ${analysis.koreanFiles.length}`);
  console.log(`English-named files: ${analysis.englishFiles.length}`);
  console.log(`Problematic names: ${analysis.problematicNames.length}\n`);
  
  console.log('=== Files by Category ===');
  Object.entries(analysis.byCategory).forEach(([cat, files]) => {
    console.log(`${cat}: ${files.length} files`);
  });
  
  console.log('\n=== Issues Found ===\n');
  
  // Problematic names
  if (analysis.problematicNames.length > 0) {
    console.log('1. Problematic File Names:');
    analysis.problematicNames.slice(0, 10).forEach(item => {
      console.log(`   - ${item.category}/${item.file} - ${item.issue}`);
    });
    if (analysis.problematicNames.length > 10) {
      console.log(`   ... and ${analysis.problematicNames.length - 10} more`);
    }
  }
  
  // Duplicates
  const duplicateCount = Object.keys(issues.duplicateNames).length;
  if (duplicateCount > 0) {
    console.log(`\n2. Duplicate Exercise Names: ${duplicateCount}`);
    Object.entries(issues.duplicateNames).slice(0, 5).forEach(([name, locations]) => {
      console.log(`   - "${name}" found in:`);
      locations.forEach(loc => console.log(`     • ${loc.category}/${loc.file}`));
    });
    if (duplicateCount > 5) {
      console.log(`   ... and ${duplicateCount - 5} more duplicates`);
    }
  }
  
  // Category mismatches
  if (issues.categoryMismatches.length > 0) {
    console.log(`\n3. Possible Category Mismatches: ${issues.categoryMismatches.length}`);
    issues.categoryMismatches.slice(0, 10).forEach(item => {
      console.log(`   - ${item.file}: ${item.currentCategory} → ${item.suggestedCategory}`);
    });
  }
  
  // Korean files needing English IDs
  console.log(`\n4. Korean Files Needing English IDs: ${analysis.koreanFiles.length}`);
  analysis.koreanFiles.slice(0, 5).forEach(item => {
    console.log(`   - ${item.category}/${item.file}`);
  });
  if (analysis.koreanFiles.length > 5) {
    console.log(`   ... and ${analysis.koreanFiles.length - 5} more`);
  }
  
  console.log('\n=== Recommendations ===');
  console.log('1. Fix problematic file names (underscores, single letters)');
  console.log('2. Resolve duplicate exercises - keep best quality');
  console.log('3. Move exercises to correct category folders');
  console.log('4. Create English IDs for all Korean-named files');
  console.log('5. Update database to match cleaned structure');
  
  // Save detailed report
  const report = {
    summary: {
      totalFiles: analysis.totalFiles,
      koreanFiles: analysis.koreanFiles.length,
      englishFiles: analysis.englishFiles.length,
      problematicNames: analysis.problematicNames.length,
      duplicates: duplicateCount,
      categoryMismatches: issues.categoryMismatches.length
    },
    details: {
      problematicNames: analysis.problematicNames,
      duplicates: issues.duplicateNames,
      categoryMismatches: issues.categoryMismatches,
      categories: Object.entries(analysis.byCategory).map(([cat, files]) => ({
        category: cat,
        fileCount: files.length,
        sampleFiles: files.slice(0, 5)
      }))
    }
  };
  
  fs.writeFileSync(
    path.join(__dirname, 'database-analysis-report.json'),
    JSON.stringify(report, null, 2)
  );
  
  console.log('\nDetailed report saved to: database-analysis-report.json');
}

// Run analysis
analyzeDatabaseIssues();
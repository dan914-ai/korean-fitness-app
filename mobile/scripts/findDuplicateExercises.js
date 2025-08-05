const fs = require('fs');
const path = require('path');

function findDuplicateExercises() {
  console.log('🔍 Finding duplicate exercises with different names...\n');

  // Read the analysis file to get unused files
  const analysisPath = path.join(__dirname, '../current-supabase-analysis.json');
  const analysis = JSON.parse(fs.readFileSync(analysisPath, 'utf8'));
  
  // Get unused files (excluding corrupted ones)
  const unusedFiles = analysis.issues.missingInDatabase
    .filter(f => f.isValid)
    .map(f => ({
      folder: f.folder,
      name: f.name,
      url: f.url,
      cleanName: f.name.replace('.gif', '').toLowerCase()
    }));

  // Get used files from database
  const usedUrls = analysis.database.urls.map(url => {
    const urlParts = url.split('/');
    const folder = urlParts[urlParts.length - 2];
    const filename = urlParts[urlParts.length - 1];
    return {
      folder,
      name: filename,
      url,
      cleanName: filename.replace('.gif', '').toLowerCase()
    };
  });

  console.log(`📊 Analyzing ${unusedFiles.length} unused files against ${usedUrls.length} used files...\n`);

  // Find potential duplicates by comparing clean names and folders
  const potentialDuplicates = [];
  
  unusedFiles.forEach(unusedFile => {
    usedUrls.forEach(usedFile => {
      // Same folder check
      if (unusedFile.folder === usedFile.folder) {
        const unusedClean = unusedFile.cleanName;
        const usedClean = usedFile.cleanName;
        
        // Different similarity checks
        let isDuplicate = false;
        let reason = '';
        
        // 1. Exact match (shouldn't happen but check)
        if (unusedClean === usedClean) {
          isDuplicate = true;
          reason = 'Exact match';
        }
        
        // 2. One contains the other
        else if (unusedClean.includes(usedClean) || usedClean.includes(unusedClean)) {
          isDuplicate = true;
          reason = 'Contains match';
        }
        
        // 3. Similar with number suffix (-2, -3, etc.)
        else if (unusedClean.replace(/-\d+$/, '') === usedClean.replace(/-\d+$/, '')) {
          isDuplicate = true;
          reason = 'Number suffix variant';
        }
        
        // 4. Common exercise name patterns
        else {
          // Remove common prefixes/suffixes and compare
          const cleanUnused = unusedClean
            .replace(/^(barbell|dumbbell|cable|machine|ez-bar|single-arm|bodyweight|smith-machine)-?/, '')
            .replace(/-?(2|machine|standard|exercise)$/, '');
          
          const cleanUsed = usedClean
            .replace(/^(barbell|dumbbell|cable|machine|ez-bar|single-arm|bodyweight|smith-machine)-?/, '')
            .replace(/-?(2|machine|standard|exercise)$/, '');
          
          if (cleanUnused === cleanUsed && cleanUnused.length > 3) {
            isDuplicate = true;
            reason = 'Same exercise, different equipment/variation';
          }
        }
        
        if (isDuplicate) {
          potentialDuplicates.push({
            unused: unusedFile,
            used: usedFile,
            reason
          });
        }
      }
    });
  });

  // Remove duplicates and sort by folder
  const uniqueDuplicates = potentialDuplicates.reduce((acc, curr) => {
    const key = `${curr.unused.name}-${curr.used.name}`;
    if (!acc.find(d => `${d.unused.name}-${d.used.name}` === key)) {
      acc.push(curr);
    }
    return acc;
  }, []);

  uniqueDuplicates.sort((a, b) => {
    if (a.unused.folder !== b.unused.folder) {
      return a.unused.folder.localeCompare(b.unused.folder);
    }
    return a.unused.name.localeCompare(b.unused.name);
  });

  console.log(`🔍 Found ${uniqueDuplicates.length} potential duplicate exercises:\n`);

  // Group by folder for better display
  const duplicatesByFolder = {};
  uniqueDuplicates.forEach(dup => {
    const folder = dup.unused.folder;
    if (!duplicatesByFolder[folder]) {
      duplicatesByFolder[folder] = [];
    }
    duplicatesByFolder[folder].push(dup);
  });

  Object.keys(duplicatesByFolder).sort().forEach(folder => {
    const dups = duplicatesByFolder[folder];
    console.log(`📁 ${folder.toUpperCase()} (${dups.length} duplicates):`);
    
    dups.forEach(dup => {
      console.log(`   🔄 UNUSED: ${dup.unused.name}`);
      console.log(`      USED:   ${dup.used.name}`);
      console.log(`      REASON: ${dup.reason}\n`);
    });
  });

  // Also look for completely different names that might be the same exercise
  console.log('🔍 Looking for same exercises with completely different names...\n');
  
  const exercisePatterns = {
    'bicep-curl': ['bicep-curl', 'arm-curl', 'curl'],
    'bench-press': ['bench-press', 'chest-press'],
    'squat': ['squat'],
    'deadlift': ['deadlift'],
    'pulldown': ['pulldown', 'lat-pull'],
    'row': ['row'],
    'extension': ['extension'],
    'fly': ['fly', 'flye'],
    'press': ['press'],
    'raise': ['raise', 'lateral'],
    'shrug': ['shrug'],
    'curl': ['curl'],
    'kickback': ['kickback'],
    'thrust': ['thrust'],
    'lunge': ['lunge']
  };

  const semanticMatches = [];
  
  unusedFiles.forEach(unusedFile => {
    usedUrls.forEach(usedFile => {
      if (unusedFile.folder === usedFile.folder) {
        // Check if they match any exercise pattern
        Object.keys(exercisePatterns).forEach(pattern => {
          const patterns = exercisePatterns[pattern];
          const unusedMatches = patterns.some(p => unusedFile.cleanName.includes(p));
          const usedMatches = patterns.some(p => usedFile.cleanName.includes(p));
          
          if (unusedMatches && usedMatches && unusedFile.cleanName !== usedFile.cleanName) {
            // Additional check: they should have similar equipment or body position
            const unusedWords = unusedFile.cleanName.split('-');
            const usedWords = usedFile.cleanName.split('-');
            const commonWords = unusedWords.filter(w => usedWords.includes(w));
            
            if (commonWords.length >= 1) {
              semanticMatches.push({
                unused: unusedFile,
                used: usedFile,
                pattern,
                commonWords
              });
            }
          }
        });
      }
    });
  });

  // Remove duplicates from semantic matches
  const uniqueSemanticMatches = semanticMatches.reduce((acc, curr) => {
    const key = `${curr.unused.name}-${curr.used.name}`;
    if (!acc.find(d => `${d.unused.name}-${d.used.name}` === key)) {
      acc.push(curr);
    }
    return acc;
  }, []);

  if (uniqueSemanticMatches.length > 0) {
    console.log(`📝 Found ${uniqueSemanticMatches.length} semantic matches (same exercise, different naming):\n`);
    
    uniqueSemanticMatches.forEach(match => {
      console.log(`   🎯 ${match.unused.folder}:`);
      console.log(`      UNUSED: ${match.unused.name}`);
      console.log(`      USED:   ${match.used.name}`);
      console.log(`      PATTERN: ${match.pattern} (common: ${match.commonWords.join(', ')})\n`);
    });
  }

  // Save results
  const results = {
    potentialDuplicates: uniqueDuplicates,
    semanticMatches: uniqueSemanticMatches,
    summary: {
      totalUnused: unusedFiles.length,
      totalUsed: usedUrls.length,
      potentialDuplicates: uniqueDuplicates.length,
      semanticMatches: uniqueSemanticMatches.length
    }
  };

  fs.writeFileSync(
    path.join(__dirname, '../duplicate-exercises-analysis.json'),
    JSON.stringify(results, null, 2)
  );

  console.log('💾 Saved detailed analysis to duplicate-exercises-analysis.json');
  
  return results;
}

if (require.main === module) {
  try {
    findDuplicateExercises();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

module.exports = { findDuplicateExercises };
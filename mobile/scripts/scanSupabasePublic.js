const fs = require('fs');
const path = require('path');

// Extract unique Supabase GIF URLs from the database
async function scanSupabaseFromDatabase() {
  console.log('=== Scanning Supabase GIFs from Database ===\n');
  
  const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
  const dbContent = fs.readFileSync(dbPath, 'utf8');
  
  // Extract all supabaseGifUrl values
  const supabaseUrlPattern = /supabaseGifUrl:\s*['"]([^'"]+)['"]/g;
  const matches = [...dbContent.matchAll(supabaseUrlPattern)];
  
  console.log(`Found ${matches.length} Supabase GIF references in database\n`);
  
  // Extract unique filenames
  const supabaseFiles = new Set();
  const baseUrl = 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/';
  
  matches.forEach(match => {
    const url = match[1];
    if (url.startsWith(baseUrl)) {
      const fileName = url.substring(baseUrl.length);
      supabaseFiles.add(fileName);
    }
  });
  
  const uniqueFiles = Array.from(supabaseFiles).sort();
  
  console.log(`Unique files referenced: ${uniqueFiles.length}\n`);
  
  // Analyze the files
  const stats = {
    total: uniqueFiles.length,
    korean: [],
    english: [],
    duplicates: [],
    byCategory: {}
  };
  
  uniqueFiles.forEach(file => {
    // Check for Korean characters
    if (/[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/.test(file)) {
      stats.korean.push(file);
    } else {
      stats.english.push(file);
    }
    
    // Check for -2 duplicates
    if (file.includes('-2.gif')) {
      stats.duplicates.push(file);
    }
    
    // Categorize by prefix (if any)
    const parts = file.split('/');
    if (parts.length > 1) {
      const category = parts[0];
      stats.byCategory[category] = (stats.byCategory[category] || 0) + 1;
    }
  });
  
  // Display results
  console.log('File Analysis:');
  console.log(`  English names: ${stats.english.length}`);
  console.log(`  Korean names: ${stats.korean.length}`);
  console.log(`  Duplicates (-2): ${stats.duplicates.length}\n`);
  
  if (stats.korean.length > 0) {
    console.log('Korean named files in Supabase:');
    stats.korean.slice(0, 10).forEach(f => console.log(`  - ${f}`));
    if (stats.korean.length > 10) {
      console.log(`  ... and ${stats.korean.length - 10} more`);
    }
    console.log();
  }
  
  if (Object.keys(stats.byCategory).length > 0) {
    console.log('Files with category prefixes:');
    Object.entries(stats.byCategory).forEach(([cat, count]) => {
      console.log(`  ${cat}/: ${count} files`);
    });
    console.log();
  }
  
  // Compare with local files
  console.log('=== Comparing with Local Files ===\n');
  
  const localGifsPath = path.join(__dirname, '../assets/exercise-gifs');
  const categories = ['arms', 'back', 'cardio', 'chest', 'core', 'legs', 'shoulders'];
  let localFiles = new Set();
  
  categories.forEach(cat => {
    const catPath = path.join(localGifsPath, cat);
    if (fs.existsSync(catPath)) {
      const files = fs.readdirSync(catPath).filter(f => f.endsWith('.gif'));
      files.forEach(f => localFiles.add(f));
    }
  });
  
  const localArray = Array.from(localFiles);
  
  // Find files that need to be uploaded
  const needsUpload = localArray.filter(f => !uniqueFiles.includes(f));
  const inSupabaseButNotLocal = uniqueFiles.filter(f => !localFiles.has(f) && !f.includes('/'));
  
  console.log(`Local GIF files: ${localArray.length}`);
  console.log(`Supabase references: ${uniqueFiles.length}`);
  console.log(`\nFiles needing upload: ${needsUpload.length}`);
  
  if (needsUpload.length > 0 && needsUpload.length <= 20) {
    console.log('\nFiles to upload:');
    needsUpload.forEach(f => console.log(`  - ${f}`));
  } else if (needsUpload.length > 20) {
    console.log('\nFirst 20 files to upload:');
    needsUpload.slice(0, 20).forEach(f => console.log(`  - ${f}`));
    console.log(`  ... and ${needsUpload.length - 20} more`);
  }
  
  if (inSupabaseButNotLocal.length > 0) {
    console.log(`\nFiles in Supabase but not local: ${inSupabaseButNotLocal.length}`);
    if (inSupabaseButNotLocal.length <= 10) {
      inSupabaseButNotLocal.forEach(f => console.log(`  - ${f}`));
    }
  }
  
  // Save analysis
  const analysis = {
    timestamp: new Date().toISOString(),
    supabaseFiles: uniqueFiles,
    localFiles: localArray,
    needsUpload,
    stats
  };
  
  fs.writeFileSync(
    path.join(__dirname, 'supabase-analysis.json'),
    JSON.stringify(analysis, null, 2)
  );
  
  console.log('\n✅ Analysis saved to supabase-analysis.json');
  
  // Summary
  console.log('\n=== Summary ===');
  console.log(`✅ ${stats.english.length} files already in Supabase with English names`);
  console.log(`❌ ${stats.korean.length} files in Supabase with Korean names`);
  console.log(`📤 ${needsUpload.length} local files need to be uploaded`);
  console.log(`⚠️  ${stats.duplicates.length} duplicate files with -2 suffix in Supabase`);
}

// Run the scan
scanSupabaseFromDatabase();
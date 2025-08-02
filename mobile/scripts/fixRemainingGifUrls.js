const fs = require('fs');
const path = require('path');

// Read the database file
const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
let dbContent = fs.readFileSync(dbPath, 'utf8');

console.log('=== Fixing Remaining GIF URL Issues ===\n');

// Fix the partial Korean references
const partialKoreanFixes = [
  {
    pattern: /체스트 서포티드 dumbbell-row\.gif/g,
    replacement: 'chest-supported-dumbbell-row.gif',
    description: '체스트 서포티드 dumbbell-row.gif → chest-supported-dumbbell-row.gif'
  }
];

let totalFixes = 0;

partialKoreanFixes.forEach(fix => {
  const matches = dbContent.match(fix.pattern);
  if (matches) {
    dbContent = dbContent.replace(fix.pattern, fix.replacement);
    console.log(`✅ Fixed: ${fix.description} (${matches.length} occurrences)`);
    totalFixes += matches.length;
  }
});

// Check for and report on -2 references
console.log('\n=== Checking -2 Duplicate References ===\n');

const duplicate2Pattern = /gifUrl:\s*['"]\.\/assets\/exercise-gifs\/[^'"]*-2\.gif['"]/g;
const duplicate2Matches = dbContent.match(duplicate2Pattern);

if (duplicate2Matches) {
  console.log(`Found ${duplicate2Matches.length} references to -2 files:`);
  const unique2Files = [...new Set(duplicate2Matches.map(m => {
    const match = m.match(/([^/]+\.gif)/);
    return match ? match[1] : m;
  }))];
  
  unique2Files.forEach(file => {
    console.log(`  - ${file}`);
  });
  
  console.log('\nNote: These -2 files are duplicates. You may want to:');
  console.log('1. Check which version (original or -2) is better quality');
  console.log('2. Update the database to use the better version');
  console.log('3. Delete the duplicate files');
}

// Write the updated content
fs.writeFileSync(dbPath, dbContent);

// Final verification
const remainingKorean = [...dbContent.matchAll(/gifUrl:.*([가-힣]+).*\.gif/g)];
if (remainingKorean.length > 0) {
  console.log('\n❌ Still found Korean characters in GIF URLs:');
  remainingKorean.slice(0, 5).forEach(match => {
    const lineNum = dbContent.substring(0, match.index).split('\n').length;
    console.log(`  Line ${lineNum}: ${match[0].trim()}`);
  });
} else {
  console.log('\n✅ All Korean characters have been removed from GIF URLs!');
}

console.log(`\nTotal fixes applied: ${totalFixes}`);

// List all unique GIF paths for verification
console.log('\n=== Sample of Current GIF Paths ===');
const allGifPaths = [...dbContent.matchAll(/gifUrl:\s*['"]\.\/assets\/exercise-gifs\/([^'"]+)\.gif['"]/g)];
const uniquePaths = [...new Set(allGifPaths.map(m => m[1]))];
const categoryCounts = {};

uniquePaths.forEach(path => {
  const category = path.split('/')[0];
  categoryCounts[category] = (categoryCounts[category] || 0) + 1;
});

console.log('\nGIF references by category:');
Object.entries(categoryCounts).sort().forEach(([cat, count]) => {
  console.log(`  ${cat}: ${count} unique files`);
});
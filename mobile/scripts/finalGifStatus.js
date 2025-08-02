const fs = require('fs');
const path = require('path');

const basePath = path.join(__dirname, '../assets/exercise-gifs');

console.log('=== Final GIF Organization Status ===\n');

const directories = fs.readdirSync(basePath).filter(item => {
  const fullPath = path.join(basePath, item);
  return fs.statSync(fullPath).isDirectory();
});

let totalGifs = 0;
const categoryStats = {};

directories.sort().forEach(dir => {
  const dirPath = path.join(basePath, dir);
  const files = fs.readdirSync(dirPath).filter(f => f.endsWith('.gif'));
  
  categoryStats[dir] = {
    count: files.length,
    hasKorean: files.some(f => /[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/.test(f)),
    duplicates: files.filter(f => f.includes('-2.gif')).length
  };
  
  totalGifs += files.length;
});

// Display results
console.log('Category Statistics:');
console.log('-------------------');
for (const [category, stats] of Object.entries(categoryStats)) {
  const status = stats.count === 0 ? '✅ EMPTY' : 
                 stats.hasKorean ? '❌ Has Korean' : '✅ OK';
  console.log(`${category.padEnd(12)} : ${stats.count.toString().padStart(3)} files ${status}`);
  if (stats.duplicates > 0) {
    console.log(`              └─ ${stats.duplicates} duplicates (-2.gif files)`);
  }
}

console.log('\n=== Summary ===');
console.log(`Total directories: ${directories.length}`);
console.log(`Total GIF files: ${totalGifs}`);
console.log(`Empty directories: ${Object.values(categoryStats).filter(s => s.count === 0).length}`);
console.log(`Directories with Korean files: ${Object.values(categoryStats).filter(s => s.hasKorean).length}`);

// Check for issues
const issues = [];
if (categoryStats.all && categoryStats.all.count > 0) {
  issues.push(`- 'all' folder still contains ${categoryStats.all.count} files`);
}
if (Object.values(categoryStats).some(s => s.hasKorean)) {
  issues.push('- Some directories still contain Korean-named files');
}
const totalDuplicates = Object.values(categoryStats).reduce((sum, s) => sum + s.duplicates, 0);
if (totalDuplicates > 0) {
  issues.push(`- ${totalDuplicates} duplicate files with -2 suffix need review`);
}

if (issues.length > 0) {
  console.log('\n⚠️  Issues to Address:');
  issues.forEach(issue => console.log(issue));
} else {
  console.log('\n✅ All GIFs are properly organized!');
}
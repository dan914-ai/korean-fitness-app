const fs = require('fs');
const path = require('path');

// Load the Korean to English mapping
const mapping = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'korean-to-english-mapping-complete.json'), 'utf8')
);

// Create a map of Korean names to English names
const koreanToEnglish = {};
mapping.mappings.forEach(item => {
  if (item.koreanName && item.englishName) {
    koreanToEnglish[item.koreanName] = item.englishName;
  }
});

// Additional mappings for any missed items
const additionalMappings = {
  '디클라인 바벨 벤치프레스': 'decline-barbell-bench-press',
  '바벨 벤치프레스': 'barbell-bench-press',
  '딥스': 'dips',
  '케이블 페이스 풀': 'cable-face-pull',
  '랫 풀 다운': 'lat-pulldown',
  '티 바 로우': 't-bar-row',
  '인클라인 덤벨 플라이': 'incline-dumbbell-fly',
  '스미스 벤치 프레스': 'smith-bench-press',
  '체스트 서포티드 덤벨 로우': 'chest-supported-dumbbell-row',
  '체스트 서포티드 바벨로우': 'chest-supported-barbell-row',
  '머신 숄더 프레스': 'machine-shoulder-press',
  '아놀드 프레스': 'arnold-press',
  '케이블 시티드 로우': 'cable-seated-row',
  '시티드 바벨 숄더 프레스': 'seated-barbell-shoulder-press',
  '풀업': 'pull-up',
  '원 암 덤벨 숄더 프레스': 'single-arm-dumbbell-shoulder-press'
};

// Merge mappings
Object.assign(koreanToEnglish, additionalMappings);

// Read the database file
const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
let dbContent = fs.readFileSync(dbPath, 'utf8');

// Create backup
const backupPath = dbPath.replace('.ts', `.backup-${new Date().toISOString().replace(/:/g, '-')}.ts`);
fs.writeFileSync(backupPath, dbContent);
console.log(`✅ Created backup: ${path.basename(backupPath)}\n`);

// Track changes
let changeCount = 0;
const changes = [];

// Replace Korean GIF references with English ones
for (const [korean, english] of Object.entries(koreanToEnglish)) {
  const koreanPattern = new RegExp(`${korean}\\.gif`, 'g');
  const englishReplacement = `${english}.gif`;
  
  const matches = dbContent.match(koreanPattern);
  if (matches) {
    dbContent = dbContent.replace(koreanPattern, englishReplacement);
    changeCount += matches.length;
    changes.push(`  ${korean}.gif → ${english}.gif (${matches.length} occurrences)`);
  }
}

// Also fix the shoulder/ path to shoulders/
const shoulderMatches = dbContent.match(/\/shoulder\//g);
if (shoulderMatches) {
  dbContent = dbContent.replace(/\/shoulder\//g, '/shoulders/');
  changeCount += shoulderMatches.length;
  changes.push(`  shoulder/ → shoulders/ (${shoulderMatches.length} occurrences)`);
}

// Write the updated content
fs.writeFileSync(dbPath, dbContent);

console.log('=== Database Update Summary ===\n');
console.log('Changes made:');
changes.forEach(change => console.log(change));
console.log(`\nTotal replacements: ${changeCount}`);

// Verify no Korean characters remain in GIF URLs
const remainingKorean = dbContent.match(/gifUrl:.*[가-힣].*\.gif/g);
if (remainingKorean) {
  console.log('\n⚠️  WARNING: Some Korean GIF references may still remain:');
  remainingKorean.slice(0, 5).forEach(match => console.log(`  ${match}`));
} else {
  console.log('\n✅ All Korean GIF references have been updated to English!');
}

// Check for any duplicate -2 references
const duplicate2Refs = dbContent.match(/[a-z-]+-2\.gif/g);
if (duplicate2Refs) {
  console.log(`\n⚠️  Found ${duplicate2Refs.length} references to -2 duplicate files`);
  const unique2Refs = [...new Set(duplicate2Refs)];
  console.log('Unique -2 files referenced:');
  unique2Refs.forEach(ref => console.log(`  ${ref}`));
}
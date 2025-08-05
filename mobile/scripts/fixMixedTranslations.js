const fs = require('fs');
const path = require('path');

// Additional translations for terms we missed
const additionalTranslations = {
  'Concentration': '컨센트레이션',
  'Over': '오버',
  'Bench': '벤치',
  'Thrust': '쓰러스트',
  'Y': 'Y'
};

// Read the database
const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
let content = fs.readFileSync(dbPath, 'utf8');

console.log('🔄 Fixing mixed English/Korean exercise names...\n');

// Specific fixes for remaining mixed names
const fixes = [
  { old: '덤벨 Concentration 컬', new: '덤벨 컨센트레이션 컬' },
  { old: '덤벨 벤트 Over 래터럴 레이즈', new: '덤벨 벤트 오버 래터럴 레이즈' },
  { old: '프론 Y 레이즈', new: '프론트 Y 레이즈' },
  { old: '스미스 머신 힙 Thrust', new: '스미스 머신 힙 쓰러스트' },
  { old: 'Bench 딥스', new: '벤치 딥스' },
  { old: '디클라인 바벨 Bench 프레스', new: '디클라인 바벨 벤치 프레스' },
  { old: '인클라인 바벨 Bench 프레스 2', new: '인클라인 바벨 벤치 프레스 2' },
  { old: '스미스 Bench 프레스', new: '스미스 벤치 프레스' }
];

let fixedCount = 0;

for (const fix of fixes) {
  if (content.includes(`"name": "${fix.old}"`)) {
    content = content.replace(`"name": "${fix.old}"`, `"name": "${fix.new}"`);
    console.log(`✅ Fixed: "${fix.old}" → "${fix.new}"`);
    fixedCount++;
  }
}

// Write the updated content
fs.writeFileSync(dbPath, content, 'utf8');

console.log(`\n✅ Fixed ${fixedCount} mixed English/Korean exercise names!`);
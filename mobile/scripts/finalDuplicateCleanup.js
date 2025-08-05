const fs = require('fs');
const path = require('path');

const remainingDuplicates = [
  '케이블 더블 이두근 컬',
  '싱글 암 케이블 이두근 컬',
  '싱글 암 덤벨 프리처 컬',
  '싱글 암 덤벨 업라이트 로우',
  '케이블 싱글 암 리버스 그립 삼두근 푸시다운',
  '펙덱 플라이',
  '케이블 V-바 삼두근 푸시다운',
  '싱글 암 케이블 삼두근 익스텐션',
  '싱글 암 덤벨 삼두근 익스텐션'
];

const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
let content = fs.readFileSync(dbPath, 'utf8');

console.log('🧹 Final duplicate cleanup...\n');

// Process each duplicate
for (const koreanName of remainingDuplicates) {
  console.log(`🔍 Processing: "${koreanName}"`);
  
  // Find all occurrences
  const regex = new RegExp(`\\{[^{}]*"korean":\\s*"${koreanName}"[^{}]*?(?:\\{[^{}]*\\}[^{}]*?)*\\}`, 'gs');
  const matches = content.match(regex);
  
  if (matches && matches.length > 1) {
    console.log(`   Found ${matches.length} occurrences`);
    
    // Keep only the first occurrence
    let isFirst = true;
    content = content.replace(regex, (match) => {
      if (isFirst) {
        isFirst = false;
        console.log('   ✅ Keeping first occurrence');
        return match;
      } else {
        console.log('   🗑️  Removing duplicate');
        return ''; // Remove duplicate
      }
    });
  }
}

// Fix remaining English words
content = content.replace(/광배근 풀다운 standard/g, '랫 풀다운');
content = content.replace(/리버스 v 스쿼트/g, '리버스 V-스쿼트');

// Clean up empty spaces and extra commas
content = content.replace(/,\s*,/g, ',');
content = content.replace(/\[\s*,/g, '[');
content = content.replace(/,\s*\]/g, ']');
content = content.replace(/\}\s*\n\s*\n\s*\{/g, '},\n  {');
content = content.replace(/\}\s*\{/g, '},\n  {');

// Count remaining exercises
const exerciseCount = (content.match(/"id":\s*"/g) || []).length;
console.log(`\n📊 Exercises remaining: ${exerciseCount}`);

// Update EXERCISE_COUNT
content = content.replace(
  /export const EXERCISE_COUNT = \d+;/,
  `export const EXERCISE_COUNT = ${exerciseCount};`
);

// Write the cleaned file
fs.writeFileSync(dbPath, content, 'utf8');

console.log('\n✅ Final cleanup complete!');
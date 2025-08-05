const fs = require('fs');
const path = require('path');

async function manualRemoval() {
  console.log('🧹 Manual duplicate removal...\n');
  
  const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
  let content = fs.readFileSync(dbPath, 'utf8');
  
  // List of Korean names that appear multiple times
  const duplicateNames = [
    '로잉 머신',
    '덤벨 리버스 손목 컬',
    '덤벨 손목 컬',
    '둔근 킥백 힙 익스텐션',
    '둔근 킥백 머신',
    '싱글 다리 케이블 킥백',
    '어시스트 딥스',
    '케이블 크로스오버 2',
    '딥스 2',
    '덤벨 벤치 프레스',
    '인클라인 바벨 벤치 프레스 2',
    '머신 딥스',
    '리버스 V-스쿼트',
    '케이블 리버스 그립 삼두근 푸시다운',
    '케이블 삼두근 킥백',
    '클로즈그립 벤치 프레스',
    '덤벨 삼두근 킥백 2',
    '힙 어덕션 이너 허벅지 머신'
  ];
  
  // Process each duplicate
  for (const koreanName of duplicateNames) {
    console.log(`\n🔍 Processing: "${koreanName}"`);
    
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
  
  // Clean up empty spaces and extra commas
  content = content.replace(/,\s*,/g, ',');
  content = content.replace(/\[\s*,/g, '[');
  content = content.replace(/,\s*\]/g, ']');
  content = content.replace(/\}\s*\n\s*\n\s*\{/g, '},\n  {');
  content = content.replace(/\}\s*\{/g, '},\n  {');
  
  // Fix the last English word issue
  content = content.replace(/bench 딥스/g, '벤치 딥스');
  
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
  
  console.log('\n✅ Manual cleanup complete!');
}

manualRemoval().catch(console.error);
const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
let content = fs.readFileSync(dbPath, 'utf8');

console.log('🗑️ Deleting specific exercises as requested...\n');

// IDs to delete based on the grep results
const exercisesToDelete = [
  { id: 28, name: "덤벨 로우 시티드" },
  { id: 35, name: "랫 풀다운 스탠다드" },
  { id: 36, name: "랫 풀 다운 (duplicate)" }, // Delete one of the 랫 풀 다운
  { id: 47, name: "풀 업스" },
  { id: 70, name: "덤벨 컬" },
  { id: 69, name: "덤벨 바이셉 컬 2" },
  { id: 75, name: "해머 컬" },
  { id: 76, name: "하이 풀리 케이블 컬" },
  { id: 80, name: "프리처 컬" },
  { id: 84, name: "스파이더 컬" },
  { id: 85, name: "스파이더 EZ바 컬" },
  { id: 107, name: "행 클린" },
  { id: 190, name: "일시정지 데드리프트" },
  { id: 193, name: "루마니안 데드리프트 (duplicate)" }, // Delete one of the 루마니안 데드리프트
  { id: 197, name: "스트레이트 레그 데드리프트" },
  { id: 210, name: "케이블 크로스오버" },
  { id: 219, name: "딥스 2" },
  { id: 227, name: "인클라인 바벨 벤치 프레스 2" },
  { id: 239, name: "펙 덱" },
  { id: 271, name: "프론트 스쿼트" },
  { id: 299, name: "스미스 머신 스쿼트 1754132897721" },
  { id: 309, name: "바벨 슈러그 2" }
];

// Count before deletion
const beforeCount = (content.match(/"id":\s*\d+/g) || []).length;
console.log(`📊 Total exercises before: ${beforeCount}\n`);

// Delete each exercise
for (const exercise of exercisesToDelete) {
  console.log(`❌ Deleting ID ${exercise.id}: ${exercise.name}`);
  
  // Use a regex that matches the entire exercise object
  const regex = new RegExp(`\\s*\\{\\s*"id":\\s*${exercise.id},[^}]*\\}(?=\\s*,|\\s*\\])`, 'gs');
  content = content.replace(regex, '');
}

// Clean up any double commas or trailing commas
content = content.replace(/,(\s*,)+/g, ',');
content = content.replace(/,(\s*\])/g, '$1');
content = content.replace(/\[(\s*,)/g, '[');

// Write the file back
fs.writeFileSync(dbPath, content, 'utf8');

// Count after deletion
const afterCount = (content.match(/"id":\s*\d+/g) || []).length;
const deletedCount = beforeCount - afterCount;

console.log('\n✅ Successfully deleted requested exercises!');
console.log(`📊 Total exercises after: ${afterCount}`);
console.log(`🗑️ Deleted: ${deletedCount} exercises`);

// Verify deletions
console.log('\n🔍 Verification:');
for (const exercise of exercisesToDelete) {
  const stillExists = content.includes(`"id": ${exercise.id}`);
  if (stillExists) {
    console.log(`ID ${exercise.id}: ❌ STILL EXISTS`);
  }
}
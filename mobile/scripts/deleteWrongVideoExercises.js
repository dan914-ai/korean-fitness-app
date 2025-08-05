const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
let content = fs.readFileSync(dbPath, 'utf8');

console.log('🗑️ Deleting exercises with wrong video content...\n');

// IDs of exercises with wrong videos (content doesn't match exercise name)
const exercisesToDelete = [
  { id: 67, name: "컨센트레이션 컬" },
  { id: 92, name: "시티드 카프 레이즈" },
  { id: 212, name: "클래핑 푸시업" },
  { id: 218, name: "다이아몬드 푸시업" },
  { id: 272, name: "고블릿 스쿼트" },
  { id: 301, name: "스미스 머신 스쿼트" },
  { id: 306, name: "트랩바 데드리프트" }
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

console.log('\n✅ Successfully deleted exercises with wrong videos!');
console.log(`📊 Total exercises after: ${afterCount}`);
console.log(`🗑️ Deleted: ${deletedCount} exercises`);

// Verify deletions
console.log('\n🔍 Verification:');
for (const exercise of exercisesToDelete) {
  const stillExists = content.includes(`"id": ${exercise.id}`);
  console.log(`ID ${exercise.id}: ${stillExists ? '❌ STILL EXISTS' : '✅ DELETED'}`);
}
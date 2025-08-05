const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
const content = fs.readFileSync(dbPath, 'utf8');

console.log('🔍 Checking exercises with "2" in their names...\n');

// Exercises with "2" in their names
const exercisesWith2 = [
  { id: 89, name: "레그 프레스 카프 레이즈 2", baseName: "레그 프레스 카프 레이즈" },
  { id: 91, name: "시티드 카프 레이즈 2", baseName: "시티드 카프 레이즈" },
  { id: 129, name: "머신 래터럴 레이즈 2", baseName: "머신 래터럴 레이즈" },
  { id: 132, name: "머신 숄더 프레스 2", baseName: "머신 숄더 프레스" },
  { id: 209, name: "케이블 크로스오버 2", baseName: "케이블 크로스오버" },
  { id: 262, name: "불가리안 스플릿 스쿼트 2", baseName: "불가리안 스플릿 스쿼트" },
  { id: 267, name: "덤벨 스쿼트 2", baseName: "덤벨 스쿼트" },
  { id: 280, name: "랜드마인 스쿼트 2", baseName: "랜드마인 스쿼트" },
  { id: 282, name: "레그 익스텐션 2", baseName: "레그 익스텐션" },
  { id: 300, name: "스미스 머신 스쿼트 2", baseName: "스미스 머신 스쿼트" },
  { id: 335, name: "덤벨 트라이셉 익스텐션 2", baseName: "덤벨 트라이셉 익스텐션" },
  { id: 337, name: "덤벨 트라이셉 킥백 2", baseName: "덤벨 트라이셉 킥백" },
  { id: 340, name: "머신 트라이셉 익스텐션 2", baseName: "머신 트라이셉 익스텐션" }
];

const toRename = [];
const hasBaseVersion = [];

for (const exercise of exercisesWith2) {
  // Check if there's a version without "2"
  const baseExists = content.includes(`"name": "${exercise.baseName}"`);
  
  if (baseExists) {
    console.log(`✅ ${exercise.name} - Base version exists ("${exercise.baseName}")`);
    hasBaseVersion.push(exercise);
  } else {
    console.log(`❌ ${exercise.name} - No base version, should rename`);
    toRename.push(exercise);
  }
}

console.log('\n📊 Summary:');
console.log(`Exercises to rename (no base version): ${toRename.length}`);
console.log(`Exercises to keep as-is (base version exists): ${hasBaseVersion.length}`);

console.log('\n🔄 Exercises that need renaming:');
toRename.forEach(ex => {
  console.log(`  ID ${ex.id}: "${ex.name}" → "${ex.baseName}"`);
});

// Save the list for the next script
fs.writeFileSync(
  path.join(__dirname, 'exercises-to-rename.json'),
  JSON.stringify(toRename, null, 2)
);

console.log('\n✅ Saved list to exercises-to-rename.json');
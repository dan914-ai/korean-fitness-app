const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
let content = fs.readFileSync(dbPath, 'utf8');

console.log('🔄 Renaming exercises to remove "2" where no base version exists...\n');

// Exercises to rename (from the previous script)
const exercisesToRename = [
  { id: 89, oldName: "레그 프레스 카프 레이즈 2", newName: "레그 프레스 카프 레이즈", 
    oldEnglish: "Leg Press Calf Raise 2", newEnglish: "Leg Press Calf Raise" },
  { id: 91, oldName: "시티드 카프 레이즈 2", newName: "시티드 카프 레이즈",
    oldEnglish: "Seated Calf Raise 2", newEnglish: "Seated Calf Raise" },
  { id: 209, oldName: "케이블 크로스오버 2", newName: "케이블 크로스오버",
    oldEnglish: "Cable Crossover 2", newEnglish: "Cable Crossover" },
  { id: 282, oldName: "레그 익스텐션 2", newName: "레그 익스텐션",
    oldEnglish: "Leg Extension 2", newEnglish: "Leg Extension" },
  { id: 300, oldName: "스미스 머신 스쿼트 2", newName: "스미스 머신 스쿼트",
    oldEnglish: "Smith Machine Squat 2", newEnglish: "Smith Machine Squat" }
];

let renamedCount = 0;

for (const exercise of exercisesToRename) {
  // Replace Korean name
  if (content.includes(`"name": "${exercise.oldName}"`)) {
    content = content.replace(
      `"name": "${exercise.oldName}"`,
      `"name": "${exercise.newName}"`
    );
    console.log(`✅ Renamed: "${exercise.oldName}" → "${exercise.newName}"`);
    
    // Also replace English name
    content = content.replace(
      `"englishName": "${exercise.oldEnglish}"`,
      `"englishName": "${exercise.newEnglish}"`
    );
    
    renamedCount++;
  } else {
    console.log(`❌ Not found: "${exercise.oldName}"`);
  }
}

// Write the updated content
fs.writeFileSync(dbPath, content, 'utf8');

console.log(`\n✅ Successfully renamed ${renamedCount} exercises!`);

// Verify the changes
console.log('\n🔍 Verification:');
for (const exercise of exercisesToRename) {
  const hasOld = content.includes(`"name": "${exercise.oldName}"`);
  const hasNew = content.includes(`"name": "${exercise.newName}"`);
  
  if (hasOld) {
    console.log(`❌ ID ${exercise.id}: Still has old name "${exercise.oldName}"`);
  } else if (hasNew) {
    console.log(`✅ ID ${exercise.id}: Successfully renamed to "${exercise.newName}"`);
  } else {
    console.log(`⚠️  ID ${exercise.id}: Not found`);
  }
}
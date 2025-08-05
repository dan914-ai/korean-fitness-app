const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
let content = fs.readFileSync(dbPath, 'utf8');

console.log('🗑️ Deleting problematic exercises directly...\n');

// Exercise 106: Hang Clean And Jerk (corrupted GIF)
console.log('❌ Deleting ID 106: Hang Clean And Jerk');
content = content.replace(/\s*{\s*"id": 106,[\s\S]*?"thumbnailUrl": "https:\/\/nwpyliujuimufkfjolsj\.supabase\.co\/storage\/v1\/object\/public\/exercise-gifs\/compound\/hang-clean-and-jerk\.gif"\s*},?/, '');

// Exercise 108: Kettlebell Clean And Jerk (corrupted GIF)
console.log('❌ Deleting ID 108: Kettlebell Clean And Jerk');
content = content.replace(/\s*{\s*"id": 108,[\s\S]*?"thumbnailUrl": "https:\/\/nwpyliujuimufkfjolsj\.supabase\.co\/storage\/v1\/object\/public\/exercise-gifs\/compound\/kettlebell-clean-and-jerk\.gif"\s*},?/, '');

// Exercise 279: 닐링 스쿼트 (missing thumbnail)
console.log('❌ Deleting ID 279: 닐링 스쿼트');
content = content.replace(/\s*{\s*"id": 279,[\s\S]*?"thumbnailUrl": "https:\/\/nwpyliujuimufkfjolsj\.supabase\.co\/storage\/v1\/object\/public\/exercise-gifs\/quadriceps\/kneeling_squat\.gif"\s*},?/, '');

// Exercise 283: 레그 익스텐션 (missing thumbnail)
console.log('❌ Deleting ID 283: 레그 익스텐션');
content = content.replace(/\s*{\s*"id": 283,[\s\S]*?"thumbnailUrl": "https:\/\/nwpyliujuimufkfjolsj\.supabase\.co\/storage\/v1\/object\/public\/exercise-gifs\/quadriceps\/leg-extension\.gif"\s*},?/, '');

// Exercise 305: 트랩바 데드리프트 (missing thumbnail - but keep 306)
console.log('❌ Deleting ID 305: 트랩바 데드리프트 (keeping ID 306)');
content = content.replace(/\s*{\s*"id": 305,[\s\S]*?"thumbnailUrl": "https:\/\/nwpyliujuimufkfjolsj\.supabase\.co\/storage\/v1\/object\/public\/exercise-gifs\/quadriceps\/trap_bar_deadlift\.gif"\s*},?/, '');

// Exercise 307: 와이드 스탠스 스쿼트 (missing thumbnail)
console.log('❌ Deleting ID 307: 와이드 스탠스 스쿼트');
content = content.replace(/\s*{\s*"id": 307,[\s\S]*?"thumbnailUrl": "https:\/\/nwpyliujuimufkfjolsj\.supabase\.co\/storage\/v1\/object\/public\/exercise-gifs\/quadriceps\/wide_stance_squat\.gif"\s*},?/, '');

// Clean up any double commas or trailing commas
content = content.replace(/,(\s*,)+/g, ',');
content = content.replace(/,(\s*\])/g, '$1');
content = content.replace(/\[(\s*,)/g, '[');

// Write the file back
fs.writeFileSync(dbPath, content, 'utf8');

console.log('\n✅ Successfully deleted all problematic exercises!');

// Verify
const exerciseCount = (content.match(/"id":\s*\d+/g) || []).length;
console.log(`📊 Total exercises remaining: ${exerciseCount}`);

// Check if any of the deleted IDs still exist
const deletedIds = [106, 108, 279, 283, 305, 307];
for (const id of deletedIds) {
  const stillExists = content.includes(`"id": ${id}`);
  console.log(`ID ${id}: ${stillExists ? '❌ STILL EXISTS' : '✅ DELETED'}`);
}
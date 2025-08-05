const fs = require('fs');
const path = require('path');

// Phonetic translation mapping for common exercise terms
const translations = {
  // Equipment
  'Cable': '케이블',
  'Barbell': '바벨',
  'Dumbbell': '덤벨',
  'Machine': '머신',
  'Smith': '스미스',
  'EZ Bar': 'EZ바',
  'Ez Bar': 'EZ바',
  'Plate': '플레이트',
  'Kettlebell': '케틀벨',
  'Belt': '벨트',
  
  // Body parts
  'Chest': '체스트',
  'Lat': '랫',
  'Bicep': '바이셉',
  'Tricep': '트라이셉',
  'Shoulder': '숄더',
  'Leg': '레그',
  'Calf': '카프',
  'Hip': '힙',
  'Glute': '글루트',
  'Pec': '펙',
  
  // Movement types
  'Press': '프레스',
  'Pull': '풀',
  'Pulldown': '풀다운',
  'Pullover': '풀오버',
  'Row': '로우',
  'Curl': '컬',
  'Extension': '익스텐션',
  'Raise': '레이즈',
  'Fly': '플라이',
  'Squat': '스쿼트',
  'Lunge': '런지',
  'Dips': '딥스',
  'Shrug': '슈러그',
  'Kickback': '킥백',
  'Pushdown': '푸시다운',
  
  // Position/Direction
  'Seated': '시티드',
  'Standing': '스탠딩',
  'Lying': '라잉',
  'Incline': '인클라인',
  'Decline': '디클라인',
  'Single': '싱글',
  'Double': '더블',
  'Front': '프론트',
  'Rear': '리어',
  'Side': '사이드',
  'Lateral': '래터럴',
  'Reverse': '리버스',
  'Wide': '와이드',
  'Standard': '스탠다드',
  'High': '하이',
  'Low': '로우',
  'Inner': '이너',
  'Outer': '아우터',
  'Behind': '비하인드',
  'Overhead': '오버헤드',
  'Upright': '업라이트',
  'Bent': '벤트',
  'Supported': '서포티드',
  'Kneeling': '닐링',
  'Leaning': '리닝',
  
  // Other exercise terms
  'Arm': '암',
  'Arms': '암즈',
  'Rope': '로프',
  'Grip': '그립',
  'Bar': '바',
  'V Bar': 'V바',
  'T Bar': 'T바',
  'Crossover': '크로스오버',
  'Preacher': '프리처',
  'Spider': '스파이더',
  'Bulgarian': '불가리안',
  'Split': '스플릿',
  'Nordic': '노르딕',
  'Good Morning': '굿모닝',
  'Adduction': '어덕션',
  'Abduction': '어브덕션',
  'Thigh': '타이',
  'Delt': '델트',
  'Dec': '덱',
  'Ups': '업스',
  'Mill': '밀',
  'Jumping': '점핑',
  'Assisted': '어시스티드',
  'Bodyweight': '바디웨이트',
  'Gym Ball': '짐볼',
  'Landmine': '랜드마인',
  'Wrist': '리스트',
  'Neck': '넥',
  
  // Cardio equipment
  'Bike': '바이크',
  'Elliptical': '일립티컬',
  'Treadmill': '트레드밀',
  'Step': '스텝',
  'Rowing': '로잉'
};

// Read the database
const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
let content = fs.readFileSync(dbPath, 'utf8');

console.log('🔄 Converting English exercise names to Korean...\n');

// Find all exercises with English names
const exerciseMatches = [...content.matchAll(/"id":\s*(\d+),\s*"name":\s*"([A-Za-z][^"]+)"/g)];

let translatedCount = 0;
const translatedExercises = [];

for (const match of exerciseMatches) {
  const id = match[1];
  const englishName = match[2];
  
  // Skip if already has Korean (contains Korean characters)
  if (/[\u3131-\uD79D]/.test(englishName)) {
    continue;
  }
  
  // Translate the name
  let koreanName = englishName;
  
  // Apply translations in order (longest matches first to avoid partial replacements)
  const sortedKeys = Object.keys(translations).sort((a, b) => b.length - a.length);
  
  for (const eng of sortedKeys) {
    const kor = translations[eng];
    // Use word boundary regex to avoid partial matches
    const regex = new RegExp(`\\b${eng}\\b`, 'gi');
    koreanName = koreanName.replace(regex, kor);
  }
  
  // Handle numbers at the end
  koreanName = koreanName.replace(/\s+(\d+)$/, ' $1');
  
  // Clean up any remaining untranslated words (optional - could keep mixed)
  // For now, we'll keep mixed English/Korean if some terms aren't in our dictionary
  
  if (koreanName !== englishName) {
    console.log(`ID ${id}: "${englishName}" → "${koreanName}"`);
    
    // Replace in content
    const oldPattern = `"id": ${id},\\s*"name": "${englishName}"`;
    const newPattern = `"id": ${id},\n    "name": "${koreanName}"`;
    content = content.replace(new RegExp(oldPattern), newPattern);
    
    translatedCount++;
    translatedExercises.push({ id, english: englishName, korean: koreanName });
  }
}

// Write the updated content
fs.writeFileSync(dbPath, content, 'utf8');

console.log(`\n✅ Successfully translated ${translatedCount} exercise names!`);

// Show summary
if (translatedExercises.length > 0) {
  console.log('\n📋 Translated exercises:');
  translatedExercises.forEach((ex, i) => {
    if (i < 10) {
      console.log(`   ${ex.english} → ${ex.korean}`);
    }
  });
  if (translatedExercises.length > 10) {
    console.log(`   ... and ${translatedExercises.length - 10} more`);
  }
}
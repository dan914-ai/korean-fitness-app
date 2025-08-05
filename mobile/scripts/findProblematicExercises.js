const fs = require('fs');
const path = require('path');

// Read the TypeScript file as text and extract the data
const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
const dbContent = fs.readFileSync(dbPath, 'utf8');

// Extract the exercises array from the file
const startMatch = dbContent.match(/const EXERCISE_DATABASE[^\[]*\[/);
const endMatch = dbContent.match(/];\s*export/);
if (!startMatch || !endMatch) {
  throw new Error('Could not parse exercise database');
}

const startIndex = startMatch.index + startMatch[0].length - 1;
const endIndex = endMatch.index + 1;
const arrayContent = dbContent.substring(startIndex, endIndex);

const exercises = JSON.parse(arrayContent);

const problematicNames = [
  '다이아몬드 푸시업', // Diamond Push-up
  'kettlebell clean and jerk',
  'hang clean and jerk', 
  '행 클린', // Hang Clean
  '시티드 카프 레이즈', // Seated Calf Raise
  '컨센트레이션 컬', // Concentration Curl
  '와이드 스탠스 스쿼트', // Wide Stance Squat
  '트랩바 데드리프트', // Trap Bar Deadlift
  '스미스 머신 스쿼트', // Smith Machine Squat
  'smith machine squat 1754132897721',
  '레그 익스텐션', // Leg Extension
  '닐링 스쿼트', // Kneeling Squat
  '고블릿 스쿼트', // Goblet Squat
  '클래핑 푸시업' // Clapping Push-up
];

function findProblematicExercises() {
  console.log('🔍 Searching for problematic exercises...\n');
  
  const foundExercises = [];
  const notFound = [];
  
  for (const searchName of problematicNames) {
    console.log(`🔎 Searching for: "${searchName}"`);
    
    const matches = exercises.filter(exercise => {
      const englishMatch = exercise.name.toLowerCase().includes(searchName.toLowerCase());
      const koreanMatch = exercise.englishName && exercise.englishName.includes(searchName);
      return englishMatch || koreanMatch;
    });
    
    if (matches.length > 0) {
      console.log(`  ✅ Found ${matches.length} match(es):`);
      matches.forEach((match, index) => {
        console.log(`    ${index + 1}. "${match.name}" (English: "${match.englishName || 'N/A'}")`);
        console.log(`       ID: ${match.id}`);
        console.log(`       GIF/Image: ${match.imageUrl || match.videoUrl || 'N/A'}`);
        console.log(`       Category: ${match.category}`);
        foundExercises.push({
          searchTerm: searchName,
          exercise: match
        });
      });
    } else {
      console.log(`  ❌ No matches found`);
      notFound.push(searchName);
    }
    console.log();
  }
  
  console.log('\n📊 SUMMARY:');
  console.log(`Found exercises: ${foundExercises.length}`);
  console.log(`Not found: ${notFound.length}`);
  
  if (notFound.length > 0) {
    console.log('\n❌ Not found:');
    notFound.forEach(name => console.log(`  - ${name}`));
  }
  
  console.log('\n🎯 FOUND EXERCISES TO REVIEW:');
  foundExercises.forEach((item, index) => {
    console.log(`${index + 1}. Search: "${item.searchTerm}"`);
    console.log(`   Exercise: "${item.exercise.name}" (${item.exercise.englishName || 'No English'})`);
    console.log(`   ID: ${item.exercise.id}`);
    console.log(`   GIF/Image: ${item.exercise.imageUrl || item.exercise.videoUrl || 'N/A'}`);
    console.log();
  });
  
  return foundExercises;
}

const results = findProblematicExercises();
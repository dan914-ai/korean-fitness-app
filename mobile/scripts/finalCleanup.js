const fs = require('fs');
const path = require('path');

async function finalCleanup() {
  console.log('🧹 Final cleanup of exercise database...\n');
  
  const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
  let content = fs.readFileSync(dbPath, 'utf8');
  
  // Remove remaining duplicates
  const duplicatesToRemove = [
    '케이블 더블 이두근 컬',
    '펙덱 플라이',
    '케이블 V-바 삼두근 푸시다운'
  ];
  
  // Translation fixes for remaining English words
  const translations = {
    ' standard': '',
    '로우ing': '로잉',
    ' arm': '암',
    ' wrist': ' 손목',
    'kick등': '킥백',
    ' t하이': ' 허벅지',
    '딥스s': '딥스',
    ' bench': ' 벤치',
    ' crossover': ' 크로스오버',
    ' v ': ' V-',
    ' supported': ' 서포티드',
    ' pushdown': ' 푸시다운',
    'Hack_squat': '핵 스쿼트'
  };
  
  // First, find and mark duplicates for removal
  const seenNames = new Set();
  let inExerciseArray = false;
  let exerciseDepth = 0;
  let currentExercise = '';
  let shouldRemove = false;
  let modifiedContent = '';
  
  const lines = content.split('\n');
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    // Track when we're in the exercise array
    if (line.includes('export const EXERCISE_DATABASE')) {
      inExerciseArray = true;
    }
    
    if (inExerciseArray) {
      // Track exercise object boundaries
      if (line.includes('{')) exerciseDepth++;
      if (line.includes('}')) exerciseDepth--;
      
      // Start of new exercise
      if (exerciseDepth === 1 && line.trim() === '{') {
        currentExercise = '';
        shouldRemove = false;
      }
      
      // Accumulate current exercise
      if (exerciseDepth > 0) {
        currentExercise += line + '\n';
      }
      
      // Check Korean name
      const koreanMatch = line.match(/"korean": "([^"]+)"/);
      if (koreanMatch && !koreanMatch[1].includes('타겟으로') && !koreanMatch[1].includes('효과적인')) {
        const koreanName = koreanMatch[1];
        if (seenNames.has(koreanName) || duplicatesToRemove.includes(koreanName)) {
          shouldRemove = true;
          console.log(`🗑️  Removing duplicate: ${koreanName}`);
        } else {
          seenNames.add(koreanName);
        }
      }
      
      // End of exercise object
      if (exerciseDepth === 0 && currentExercise.trim() && line.includes('}')) {
        if (!shouldRemove) {
          modifiedContent += currentExercise;
          // Add comma if not the last exercise
          if (i < lines.length - 1 && !lines[i + 1].includes('];')) {
            modifiedContent = modifiedContent.trim() + ',\n';
          }
        }
        currentExercise = '';
      }
    } else {
      modifiedContent += line + '\n';
    }
  }
  
  content = modifiedContent;
  
  // Apply translation fixes
  console.log('\n📝 Fixing remaining English words in Korean names...');
  Object.entries(translations).forEach(([english, korean]) => {
    const regex = new RegExp(`("korean": "[^"]*)(${english})([^"]*")`, 'gi');
    content = content.replace(regex, `$1${korean}$3`);
  });
  
  // Count final exercises
  const finalCount = (content.match(/"id": "/g) || []).length;
  
  // Update EXERCISE_COUNT
  content = content.replace(
    /export const EXERCISE_COUNT = \d+;/,
    `export const EXERCISE_COUNT = ${finalCount};`
  );
  
  // Write the cleaned content
  fs.writeFileSync(dbPath, content, 'utf8');
  
  console.log(`\n✅ Final cleanup complete!`);
  console.log(`📊 Final exercise count: ${finalCount}`);
}

finalCleanup().catch(console.error);
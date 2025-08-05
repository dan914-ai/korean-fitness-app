const fs = require('fs');
const path = require('path');

async function aggressiveCleanup() {
  console.log('🧹 Aggressive cleanup - keeping only unique exercises...\n');
  
  const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
  const content = fs.readFileSync(dbPath, 'utf8');
  
  // Extract exercise objects
  const exerciseRegex = /\{[^{}]*id:[^{}]*name:[^{}]*\{[^{}]*\}[^{}]*(?:targetMuscles:[^{}]*\{[^{}]*\})?[^{}]*\}/gs;
  const exercises = [];
  let match;
  
  while ((match = exerciseRegex.exec(content)) !== null) {
    const exerciseStr = match[0];
    
    // Extract Korean name
    const koreanMatch = exerciseStr.match(/"korean":\s*"([^"]+)"/);
    if (koreanMatch && !koreanMatch[1].includes('타겟으로') && !koreanMatch[1].includes('효과적인')) {
      // Fix remaining English words
      let fixedExercise = exerciseStr
        .replace(/bench 딥스/g, '벤치 딥스')
        .replace(/싱글 arm/gi, '싱글암')
        .replace(/\barm\b/gi, '암')
        .replace(/\bwrist\b/gi, '손목')
        .replace(/\bkick등\b/gi, '킥백')
        .replace(/\bt하이\b/gi, '허벅지')
        .replace(/\bcrossover\b/gi, '크로스오버')
        .replace(/\bpushdown\b/gi, '푸시다운')
        .replace(/\bsupported\b/gi, '서포티드')
        .replace(/\bbench\b/gi, '벤치')
        .replace(/\bv\s+/gi, 'V-');
      
      exercises.push({
        content: fixedExercise,
        koreanName: koreanMatch[1]
      });
    }
  }
  
  // Keep only unique exercises by Korean name
  const seen = new Set();
  const uniqueExercises = [];
  
  exercises.forEach(ex => {
    // Re-extract Korean name after fixes
    const koreanMatch = ex.content.match(/"korean":\s*"([^"]+)"/);
    if (koreanMatch) {
      const koreanName = koreanMatch[1];
      if (!koreanName.includes('타겟으로') && !koreanName.includes('효과적인') && !seen.has(koreanName)) {
        seen.add(koreanName);
        uniqueExercises.push(ex.content);
        console.log(`✅ Keeping: ${koreanName}`);
      } else if (seen.has(koreanName)) {
        console.log(`🗑️  Removing duplicate: ${koreanName}`);
      }
    }
  });
  
  console.log(`\n📊 Kept ${uniqueExercises.length} unique exercises`);
  
  // Get the file structure
  const beforeArray = content.substring(0, content.indexOf('export const EXERCISE_DATABASE'));
  const afterArray = content.substring(content.lastIndexOf('];') + 2);
  
  // Build new content
  const newContent = beforeArray + 
    'export const EXERCISE_DATABASE: ExerciseData[] = [\n  ' +
    uniqueExercises.join(',\n  ') +
    '\n];' +
    afterArray;
  
  // Update EXERCISE_COUNT
  const finalContent = newContent.replace(
    /export const EXERCISE_COUNT = \d+;/,
    `export const EXERCISE_COUNT = ${uniqueExercises.length};`
  );
  
  // Write the file
  fs.writeFileSync(dbPath, finalContent, 'utf8');
  
  console.log('\n✅ Aggressive cleanup complete!');
}

aggressiveCleanup().catch(console.error);
const fs = require('fs');
const path = require('path');

function cleanupDatabase() {
  console.log('🧹 Cleaning up database issues...\n');

  const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
  let dbContent = fs.readFileSync(dbPath, 'utf8');
  
  let fixCount = 0;

  // 1. Remove "Standard" from Korean names
  console.log('🔧 Removing "Standard" from Korean names...');
  dbContent = dbContent.replace(/korean:\s*['"]([^'"]*)\s*[Ss]tandard['"]/g, (match, koreanText) => {
    fixCount++;
    return `korean: '${koreanText.trim()}'`;
  });

  // 2. Fix specific problematic Korean names
  const nameFixes = {
    '캐틀근 풀다운': '랫 풀다운',
    '캐틀근 컬다운': '랫 풀다운',
    '로잉 머신': '로잉 머신',
    '로임 머신': '로잉 머신',
    '덤벨 로우 시티드': '덤벨 시티드 로우'
  };

  Object.entries(nameFixes).forEach(([wrong, correct]) => {
    const regex = new RegExp(`korean:\\s*['"]${wrong}['"]`, 'g');
    const count = (dbContent.match(regex) || []).length;
    if (count > 0) {
      dbContent = dbContent.replace(regex, `korean: '${correct}'`);
      fixCount += count;
      console.log(`   ✅ Fixed "${wrong}" → "${correct}" (${count} times)`);
    }
  });

  // 3. Find and mark duplicate exercises for removal
  console.log('\n🔍 Finding duplicates...');
  const exercises = [];
  const exerciseRegex = /{\s*id:\s*['"]([^'"]+)['"][\s\S]*?korean:\s*['"]([^'"]+)['"][\s\S]*?supabaseGifUrl:\s*['"]([^'"]+)['"][\s\S]*?}/g;
  
  let match;
  const seenExercises = new Map();
  const duplicatesToRemove = [];
  
  while ((match = exerciseRegex.exec(dbContent)) !== null) {
    const id = match[1];
    const korean = match[2];
    const gifUrl = match[3];
    const key = `${korean}-${gifUrl}`;
    
    if (seenExercises.has(key)) {
      duplicatesToRemove.push({
        id,
        korean,
        match: match[0],
        index: match.index
      });
      console.log(`   ⚠️  Duplicate found: ${id} (${korean})`);
    } else {
      seenExercises.set(key, { id, korean, gifUrl });
    }
  }

  // 4. Remove duplicates
  if (duplicatesToRemove.length > 0) {
    console.log(`\n🗑️  Removing ${duplicatesToRemove.length} duplicates...`);
    
    // Sort by index in reverse order to remove from end to beginning
    duplicatesToRemove.sort((a, b) => b.index - a.index);
    
    duplicatesToRemove.forEach(dup => {
      // Find the exercise and remove it
      const exercisePattern = new RegExp(`{[^}]*id:\\s*['"]${dup.id}['"][^}]*},?\\s*`, 'gs');
      dbContent = dbContent.replace(exercisePattern, '');
      fixCount++;
    });
  }

  // 5. Update exercise count
  const finalCount = (dbContent.match(/id:\s*['"]/g) || []).length;
  dbContent = dbContent.replace(/export const EXERCISE_COUNT = \d+;/, `export const EXERCISE_COUNT = ${finalCount};`);

  // Write back
  fs.writeFileSync(dbPath, dbContent, 'utf8');

  console.log(`\n✅ Fixed ${fixCount} issues!`);
  console.log(`📊 Final exercise count: ${finalCount}`);
  
  return { fixCount, finalCount };
}

if (require.main === module) {
  try {
    cleanupDatabase();
    console.log('\n🎉 Database cleanup complete!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

module.exports = { cleanupDatabase };
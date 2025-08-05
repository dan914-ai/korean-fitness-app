const fs = require('fs');
const path = require('path');

function updateDatabaseCounts() {
  console.log('📊 Updating database counts...\n');

  const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
  let dbContent = fs.readFileSync(dbPath, 'utf8');

  // Count exercises by finding all exercise objects
  const exercisePattern = /{\s*id:\s*['"][^'"]+['"]/g;
  const exerciseMatches = dbContent.match(exercisePattern) || [];
  const totalExercises = exerciseMatches.length;

  console.log(`📊 Total exercises found: ${totalExercises}`);

  // Count by muscle group
  const muscleGroups = {};
  const bodyPartMatches = [...dbContent.matchAll(/"bodyParts":\s*\["([^"]+)"\]/g)];
  
  bodyPartMatches.forEach(match => {
    const muscle = match[1];
    muscleGroups[muscle] = (muscleGroups[muscle] || 0) + 1;
  });

  console.log('\n📁 Exercises by muscle group:');
  Object.entries(muscleGroups).sort(([a], [b]) => a.localeCompare(b)).forEach(([muscle, count]) => {
    console.log(`   ${muscle}: ${count}`);
  });

  // Update EXERCISE_COUNT
  dbContent = dbContent.replace(
    /export const EXERCISE_COUNT = \d+;/,
    `export const EXERCISE_COUNT = ${totalExercises};`
  );

  // Update EXERCISES_BY_MUSCLE
  const muscleGroupExport = `export const EXERCISES_BY_MUSCLE = {
${Object.entries(muscleGroups)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([muscle, count]) => `  ${muscle}: ${count}`)
  .join(',\n')}
};`;

  dbContent = dbContent.replace(
    /export const EXERCISES_BY_MUSCLE = {[\s\S]*?};/,
    muscleGroupExport
  );

  // Write back
  fs.writeFileSync(dbPath, dbContent, 'utf8');

  console.log('\n✅ Database counts updated!');
  
  return { totalExercises, muscleGroups };
}

if (require.main === module) {
  try {
    updateDatabaseCounts();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

module.exports = { updateDatabaseCounts };
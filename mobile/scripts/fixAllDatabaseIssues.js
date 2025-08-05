const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

const supabase = createClient(
  'https://nwpyliujuimufkfjolsj.supabase.co',
  process.env.SUPABASE_ANON_KEY
);

// Better Korean translation mappings
const improvedKoreanMappings = {
  'dumbbell-row-seated': '덤벨 시티드 로우',
  'lat-pulldown-standard': '랫 풀다운',
  'rowing-machine': '로잉 머신',
  'barbell-bicep-curl': '바벨 이두근 컬',
  'barbell-preacher-curl': '바벨 프리처 컬',
  'cable-bicep-curl': '케이블 이두근 컬',
  'cable-double-bicep-curl': '케이블 더블 이두근 컬',
  'cable-rope-bicep-curl': '케이블 로프 이두근 컬',
  'dumbbell-concentration-curl': '덤벨 컨센트레이션 컬',
  'ez-bar-bicep-curl': '이지바 이두근 컬',
  'ez-bar-reverse-bicep-curl': '이지바 리버스 이두근 컬',
  'single-arm-cable-bicep-curl': '싱글암 케이블 이두근 컬',
  'single-arm-dumbbell-preacher-curl': '싱글암 덤벨 프리처 컬',
  'spider-bicep-curl': '스파이더 이두근 컬',
  'spider-ez-bar-curl': '스파이더 이지바 컬',
  'leg-press-calf-raise': '레그 프레스 카프 레이즈',
  'seated-calf-raise': '시티드 카프 레이즈',
  'standing-calf-raise': '스탠딩 카프 레이즈',
  'dumbbell-rear-delt-raise': '덤벨 리어 델트 레이즈',
  'dumbbell-reverse-wrist-curl': '덤벨 리버스 리스트 컬',
  'dumbbell-wrist-curl': '덤벨 리스트 컬',
  'barbell-hip-thrust': '바벨 힙 쓰러스트',
  'cable-hip-adduction': '케이블 힙 어덕션',
  'glute-kickback-hip-extension': '글루트 킥백 힙 익스텐션',
  'glute-kickback-machine': '글루트 킥백 머신',
  'hip-abduction': '힙 압덕션',
  'hip-adduction-inner-thigh-machine': '힙 어덕션 이너 타이 머신',
  'machine-standing-hip-abduction': '머신 스탠딩 힙 압덕션',
  'single-leg-cable-kickback': '싱글레그 케이블 킥백',
  'smith-machine-hip-thrust': '스미스 머신 힙 쓰러스트',
  'barbell-good-morning': '바벨 굿모닝',
  'dumbbell-stiff-leg-deadlift': '덤벨 스티프 레그 데드리프트',
  'kneeling-leg-curl': '니링 레그 컬',
  'lying-leg-curl': '라잉 레그 컬',
  'seated-leg-curl': '시티드 레그 컬',
  'single-leg-curl': '싱글 레그 컬',
  'stiff-leg-deadlift': '스티프 레그 데드리프트',
  'sumo-deadlift': '스모 데드리프트',
  'prone-y-raises': '프론 Y 레이즈',
  'romanian-deadlift': '루마니안 데드리프트'
};

async function fixAllDatabaseIssues() {
  console.log('🔧 Fixing all database issues...\n');

  // Read the database
  const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
  let dbContent = fs.readFileSync(dbPath, 'utf8');
  
  let fixCount = 0;

  // 1. Remove exercises that reference corrupted files
  console.log('🗑️  Removing exercises with corrupted files...');
  const corruptedFiles = [
    'back/close-grip-pull-up.gif',
    'back/scapular-pull-up.gif',
    'calves/donkey-calf-raise.gif',
    'calves/leg-press-calf-raise.gif',
    'forearms/forearm-push-up.gif',
    'forearms/hercules_hold.gif',
    'forearms/reverse-curl.gif',
    'glutes/dumbbell-hip-thrust.gif',
    'hamstrings/dumbbell-sumo-deadlift.gif',
    'pectorals/assisted-push-up.gif',
    'pectorals/negative-push-up.gif',
    'quadriceps/sissy_squat.gif'
  ];

  // Remove exercises that use corrupted files
  corruptedFiles.forEach(file => {
    const regex = new RegExp(`{[^}]*supabaseGifUrl.*?${file.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[^}]*},?\\s*`, 'gs');
    const before = dbContent.length;
    dbContent = dbContent.replace(regex, '');
    if (dbContent.length < before) {
      fixCount++;
      console.log(`   ✅ Removed exercise using ${file}`);
    }
  });

  // 2. Fix Korean translations
  console.log('\n🌏 Fixing Korean translations...');
  Object.entries(improvedKoreanMappings).forEach(([english, korean]) => {
    // Find and fix translations
    const idRegex = new RegExp(`id: ['"]${english}['"]`, 'g');
    const matches = dbContent.match(idRegex);
    
    if (matches) {
      // For each match, find the Korean name and fix it
      const exerciseRegex = new RegExp(`(id: ['"]${english}['"][\\s\\S]*?korean: ['"]).+?(['"])`, 'g');
      dbContent = dbContent.replace(exerciseRegex, `$1${korean}$2`);
      fixCount++;
      console.log(`   ✅ Fixed translation: ${english} → ${korean}`);
    }
  });

  // 3. Fix other translation issues (remove English characters from Korean)
  console.log('\n🔤 Cleaning Korean translations...');
  dbContent = dbContent.replace(/korean: ['"]([^'"]+)['"]/g, (match, korean) => {
    // Check if it needs fixing
    if (korean.match(/[a-zA-Z]/) && !korean.includes('(')) {
      // Has English letters not in parentheses
      const cleaned = korean.replace(/[a-zA-Z-]/g, ' ').replace(/\s+/g, ' ').trim();
      if (cleaned !== korean) {
        fixCount++;
        console.log(`   ✅ Cleaned: "${korean}" → "${cleaned}"`);
        return `korean: '${cleaned}'`;
      }
    }
    return match;
  });

  // 4. Update exercise count
  const exerciseCount = (dbContent.match(/{[\s\S]*?id: ['"][^'"]+['"][\s\S]*?}/g) || []).length;
  dbContent = dbContent.replace(/export const EXERCISE_COUNT = \d+;/, `export const EXERCISE_COUNT = ${exerciseCount};`);
  
  // 5. Update muscle group counts
  console.log('\n📊 Updating muscle group counts...');
  const muscleGroups = {};
  const bodyPartMatches = [...dbContent.matchAll(/bodyParts: \["([^"]+)"\]/g)];
  bodyPartMatches.forEach(match => {
    const muscle = match[1];
    muscleGroups[muscle] = (muscleGroups[muscle] || 0) + 1;
  });

  // Create updated muscle group export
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

  console.log(`\n✅ Fixed ${fixCount} issues!`);
  console.log(`📊 Total exercises: ${exerciseCount}`);
  
  return { fixCount, exerciseCount };
}

if (require.main === module) {
  fixAllDatabaseIssues()
    .then(results => {
      console.log('\n🎉 All issues fixed!');
      process.exit(0);
    })
    .catch(error => {
      console.error('❌ Fix failed:', error);
      process.exit(1);
    });
}

module.exports = { fixAllDatabaseIssues };
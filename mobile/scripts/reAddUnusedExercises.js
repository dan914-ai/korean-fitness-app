const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

const supabase = createClient(
  'https://nwpyliujuimufkfjolsj.supabase.co',
  process.env.SUPABASE_ANON_KEY
);

// Korean translation mappings
const koreanMappings = {
  'barbell': '바벨',
  'dumbbell': '덤벨',
  'cable': '케이블',
  'machine': '머신',
  'smith': '스미스',
  'ez-bar': '이지바',
  'kettlebell': '케틀벨',
  'plate': '플레이트',
  'band': '밴드',
  'bodyweight': '맨몸',
  'gym-ball': '짐볼',
  'belt': '벨트',
  'bicep': '이두근',
  'tricep': '삼두근',
  'chest': '가슴',
  'back': '등',
  'shoulder': '어깨',
  'leg': '다리',
  'calf': '종아리',
  'glute': '둔근',
  'trap': '승모근',
  'forearm': '전완근',
  'hamstring': '햄스트링',
  'quad': '대퇴사두근',
  'hip': '힙',
  'rear-delt': '후면 삼각근',
  'curl': '컬',
  'press': '프레스',
  'bench-press': '벤치프레스',
  'squat': '스쿼트',
  'deadlift': '데드리프트',
  'row': '로우',
  'pulldown': '풀다운',
  'fly': '플라이',
  'raise': '레이즈',
  'extension': '익스텐션',
  'kickback': '킥백',
  'shrug': '슈러그',
  'dip': '딥스',
  'lunge': '런지',
  'thrust': '쓰러스트',
  'seated': '시티드',
  'standing': '스탠딩',
  'lying': '라잉',
  'incline': '인클라인',
  'decline': '디클라인',
  'single': '싱글',
  'single-arm': '싱글암',
  'single-leg': '싱글레그',
  'wide': '와이드',
  'close': '클로즈',
  'reverse': '리버스',
  'overhead': '오버헤드',
  'front': '프론트',
  'bulgarian': '불가리안',
  'split': '스플릿',
  'concentration': '컨센트레이션',
  'preacher': '프리처',
  'hammer': '해머',
  'spider': '스파이더',
  'rope': '로프',
  'v-bar': 'V바',
  'upright': '업라이트',
  'good-morning': '굿모닝',
  'stiff': '스티프',
  'kneeling': '니링',
  'assisted': '어시스트',
  'grip': '그립',
  'lat': '광배근',
  'pullover': '풀오버',
  'rowing': '로잉',
  'adduction': '어덕션',
  'abduction': '압덕션',
  'sumo': '스모',
  'hack': '핵',
  'landmine': '랜드마인'
};

function translateToKorean(englishName) {
  let korean = englishName.toLowerCase();
  
  Object.keys(koreanMappings).forEach(eng => {
    const kor = koreanMappings[eng];
    korean = korean.replace(new RegExp(`\\b${eng}\\b`, 'g'), kor);
  });
  
  korean = korean.replace(/-/g, ' ').trim();
  
  // Capitalize first letter of each word in Korean
  return korean.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

async function reAddUnusedExercises() {
  console.log('🔍 Finding and re-adding valid unused exercises...\n');

  // Get all files from Supabase
  const folders = ['back', 'biceps', 'calves', 'deltoids', 'forearms', 'glutes', 'hamstrings', 'pectorals', 'quadriceps', 'traps', 'triceps'];
  const allSupabaseFiles = [];

  for (const folder of folders) {
    try {
      const { data: files, error } = await supabase.storage
        .from('exercise-gifs')
        .list(folder);
      
      if (error) continue;

      const validFiles = files
        .filter(f => f.name.endsWith('.gif') && f.metadata?.size > 50000)
        .map(f => ({
          folder,
          name: f.name,
          url: `https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/${folder}/${f.name}`
        }));
      
      allSupabaseFiles.push(...validFiles);
    } catch (error) {
      console.error(`Error with ${folder}:`, error.message);
    }
  }

  console.log(`📊 Found ${allSupabaseFiles.length} valid GIFs in Supabase`);

  // Read current database
  const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
  const dbContent = fs.readFileSync(dbPath, 'utf8');
  
  // Extract current GIF URLs
  const currentUrls = [...dbContent.matchAll(/supabaseGifUrl:\s*['"]([^'"]+)['"]/g)]
    .map(match => match[1]);
  
  console.log(`📊 Current database has ${currentUrls.length} exercises`);

  // Find unused files
  const unusedFiles = allSupabaseFiles.filter(file => !currentUrls.includes(file.url));
  
  console.log(`📊 Found ${unusedFiles.length} unused valid GIFs to add\n`);

  if (unusedFiles.length === 0) {
    console.log('✅ All valid GIFs are already in the database!');
    return;
  }

  // Generate exercise data for unused files
  const newExercises = unusedFiles.map(file => {
    const cleanName = file.name.replace('.gif', '');
    const englishName = cleanName.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    const koreanName = translateToKorean(cleanName);
    
    // Determine primary muscles
    const muscleMappings = {
      'back': ['lats', 'rhomboids', 'middle back'],
      'biceps': ['biceps'],
      'calves': ['calves'],
      'deltoids': ['shoulders', 'deltoids'],
      'forearms': ['forearms'],
      'glutes': ['glutes'],
      'hamstrings': ['hamstrings'],
      'pectorals': ['chest'],
      'quadriceps': ['quadriceps'],
      'traps': ['traps'],
      'triceps': ['triceps']
    };
    
    const primaryMuscles = muscleMappings[file.folder] || [file.folder];
    
    // Determine equipment
    let equipment = ['bodyweight'];
    if (cleanName.includes('barbell')) equipment = ['barbell'];
    else if (cleanName.includes('dumbbell')) equipment = ['dumbbell'];
    else if (cleanName.includes('cable')) equipment = ['cable'];
    else if (cleanName.includes('machine')) equipment = ['machine'];
    else if (cleanName.includes('smith')) equipment = ['smith machine'];
    else if (cleanName.includes('kettlebell')) equipment = ['kettlebell'];
    else if (cleanName.includes('band')) equipment = ['resistance band'];
    else if (cleanName.includes('plate')) equipment = ['weight plate'];
    
    return {
      id: cleanName,
      name: {
        english: englishName,
        korean: koreanName,
        romanization: cleanName.toLowerCase()
      },
      description: {
        english: `${englishName} is an effective exercise for targeting the ${primaryMuscles.join(', ')}.`,
        korean: `${koreanName}은(는) ${primaryMuscles.join(', ')}을(를) 타겟으로 하는 효과적인 운동입니다.`
      },
      targetMuscles: {
        primary: primaryMuscles,
        secondary: [],
        stabilizers: []
      },
      equipment: equipment,
      category: ['squat', 'deadlift', 'bench-press', 'row', 'press', 'pulldown', 'dip', 'pull-up']
        .some(ex => cleanName.includes(ex)) ? 'compound' : 'isolation',
      bodyParts: [file.folder],
      difficulty: 'intermediate',
      instructions: {
        english: [
          `Set up the ${equipment[0]} in the starting position`,
          `Perform the movement with controlled tempo`,
          `Focus on contracting the target muscles`,
          `Return to the starting position`
        ],
        korean: [
          `${equipment[0]}을(를) 시작 위치에 설정하세요`,
          `통제된 템포로 동작을 수행하세요`,
          `타겟 근육을 수축하는 데 집중하세요`,
          `시작 위치로 돌아가세요`
        ]
      },
      sets: {
        recommended: '3-4',
        beginner: '2-3',
        intermediate: '3-4',
        advanced: '4-5'
      },
      reps: {
        recommended: '8-12',
        beginner: '10-15',
        intermediate: '8-12',
        advanced: '6-10'
      },
      media: {
        supabaseGifUrl: file.url,
        supabaseThumbnailUrl: file.url // Use GIF as thumbnail
      },
      tags: [file.folder, ...equipment, koreanName],
      tips: {
        english: ['Maintain proper form throughout the movement'],
        korean: ['동작 전체에서 적절한 자세를 유지하세요']
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  });

  // Display what will be added
  const byFolder = {};
  newExercises.forEach(ex => {
    const folder = ex.bodyParts[0];
    byFolder[folder] = (byFolder[folder] || 0) + 1;
  });
  
  Object.entries(byFolder).forEach(([folder, count]) => {
    console.log(`📁 ${folder}: ${count} exercises`);
  });

  // Read current database structure
  let currentDb = fs.readFileSync(dbPath, 'utf8');
  
  // Find where to insert (before the closing bracket)
  const insertPoint = currentDb.lastIndexOf('];');
  
  // Format new exercises
  const newExercisesCode = newExercises.map(ex => {
    return `  ${JSON.stringify(ex, null, 2).replace(/\n/g, '\n  ')}`;
  }).join(',\n');
  
  // Insert new exercises
  currentDb = currentDb.slice(0, insertPoint - 1) + ',\n' + newExercisesCode + '\n' + currentDb.slice(insertPoint);
  
  // Update counts
  const totalExercises = (currentDb.match(/{[\s\S]*?id: ['"][^'"]+['"][\s\S]*?}/g) || []).length;
  currentDb = currentDb.replace(/export const EXERCISE_COUNT = \d+;/, `export const EXERCISE_COUNT = ${totalExercises};`);
  
  // Write back
  fs.writeFileSync(dbPath, currentDb, 'utf8');
  
  console.log(`\n✅ Successfully added ${newExercises.length} exercises!`);
  console.log(`📊 Total exercises now: ${totalExercises}`);
}

if (require.main === module) {
  reAddUnusedExercises()
    .then(() => {
      console.log('\n🎉 Done!');
      process.exit(0);
    })
    .catch(error => {
      console.error('❌ Error:', error);
      process.exit(1);
    });
}

module.exports = { reAddUnusedExercises };
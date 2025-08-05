const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');

const supabase = createClient(
  'https://nwpyliujuimufkfjolsj.supabase.co',
  process.env.SUPABASE_ANON_KEY
);

// Korean translations for muscle groups
const muscleGroupTranslations = {
  'abdominals': '복근',
  'back': '등',
  'biceps': '이두근',
  'calves': '종아리',
  'cardio': '유산소',
  'compound': '복합운동',
  'deltoids': '어깨',
  'forearms': '전완근',
  'glutes': '둔근',
  'hamstrings': '햄스트링',
  'pectorals': '가슴',
  'quadriceps': '대퇴사두근',
  'traps': '승모근',
  'triceps': '삼두근'
};

// Exercise name translations (will be populated as we scan)
const exerciseNameMap = {
  // Back exercises
  'assisted-pull-up': '어시스트 풀업',
  'barbell-row': '바벨 로우',
  'bent-over-dumbbell-row': '벤트오버 덤벨 로우',
  'cable-row': '케이블 로우',
  'chin-up': '친업',
  'close-grip-lat-pulldown': '클로즈 그립 랫 풀다운',
  'dead-hang': '데드 행',
  'inverted-row': '인버티드 로우',
  'lat-pulldown': '랫 풀다운',
  'pull-up': '풀업',
  't-bar-row': 'T바 로우',
  'wide-grip-lat-pulldown': '와이드 그립 랫 풀다운',
  
  // Chest exercises
  'barbell-bench-press': '바벨 벤치 프레스',
  'cable-chest-fly': '케이블 체스트 플라이',
  'chest-press-machine': '체스트 프레스 머신',
  'close-grip-bench-press': '클로즈 그립 벤치 프레스',
  'dumbbell-fly': '덤벨 플라이',
  'incline-barbell-bench-press': '인클라인 바벨 벤치 프레스',
  'incline-dumbbell-press': '인클라인 덤벨 프레스',
  'push-up': '푸시업',
  
  // Leg exercises
  'barbell-squat': '바벨 스쿼트',
  'bulgarian-split-squat': '불가리안 스플릿 스쿼트',
  'front-squat': '프론트 스쿼트',
  'goblet-squat': '고블릿 스쿼트',
  'hack-squat': '핵 스쿼트',
  'leg-extension': '레그 익스텐션',
  'leg-press': '레그 프레스',
  'lunge': '런지',
  'pistol-squat': '피스톨 스쿼트',
  'squat': '스쿼트',
  
  // Deadlift variations
  'barbell_deadlift': '바벨 데드리프트',
  'deadlift': '데드리프트',
  'deficit-deadlift': '디피싯 데드리프트',
  'pause-deadlift': '일시정지 데드리프트',
  'romanian_deadlift': '루마니안 데드리프트',
  'romanian-deadlift': '루마니안 데드리프트',
  'stiff-leg-deadlift': '스티프 레그 데드리프트',
  'sumo_deadlift': '스모 데드리프트',
  'sumo-deadlift': '스모 데드리프트',
  'trap_bar_deadlift': '트랩바 데드리프트',
  'trap-bar-deadlift': '트랩바 데드리프트',
  
  // Shoulder exercises
  'arnold-press': '아놀드 프레스',
  'barbell-shoulder-press': '바벨 숄더 프레스',
  'dumbbell-shoulder-press': '덤벨 숄더 프레스',
  'lateral-raise': '레터럴 레이즈',
  'military-press': '밀리터리 프레스',
  'overhead-press': '오버헤드 프레스',
  'rear-delt-fly': '리어 델트 플라이',
  'shoulder-press': '숄더 프레스',
  
  // Arm exercises
  'barbell-bicep-curl': '바벨 컬',
  'dumbbell-bicep-curl': '덤벨 컬',
  'hammer-curl': '해머 컬',
  'preacher-curl': '프리처 컬',
  'cable-pushdown': '케이블 푸시다운',
  'dips': '딥스',
  'overhead-tricep-extension': '오버헤드 트라이셉 익스텐션',
  'tricep-pushdown': '트라이셉 푸시다운',
  'triceps-pushdown': '트라이셉스 푸시다운',
  
  // Core exercises
  'ab-wheel': '복근 휠',
  'crunch': '크런치',
  'hanging-leg-raise': '행잉 레그 레이즈',
  'plank': '플랭크',
  'russian-twist': '러시안 트위스트',
  'sit-up': '싯업'
};

async function scanSupabaseAndBuildDatabase() {
  console.log('🔄 REBUILDING DATABASE FROM SUPABASE\n');
  console.log('=====================================\n');

  try {
    const allExercises = [];
    let exerciseId = 1;

    // Get all folders (muscle groups)
    const { data: folders, error: foldersError } = await supabase.storage
      .from('exercise-gifs')
      .list('', { limit: 100 });

    if (foldersError) {
      console.error('Error fetching folders:', foldersError);
      return;
    }

    // Filter only actual folders (not GIF files)
    const muscleGroups = folders.filter(item => 
      !item.name.endsWith('.gif') && 
      Object.keys(muscleGroupTranslations).includes(item.name)
    );

    console.log(`📁 Found ${muscleGroups.length} muscle group folders\n`);

    // Scan each muscle group folder
    for (const folder of muscleGroups) {
      const { data: files, error: filesError } = await supabase.storage
        .from('exercise-gifs')
        .list(folder.name, { limit: 1000 });

      if (filesError) {
        console.error(`Error fetching files from ${folder.name}:`, filesError);
        continue;
      }

      const gifFiles = files.filter(file => file.name.endsWith('.gif'));
      console.log(`📁 ${folder.name}: ${gifFiles.length} exercises`);

      // Process each exercise
      for (const file of gifFiles) {
        const exerciseKey = file.name.replace('.gif', '').replace(/_/g, '-');
        const koreanName = exerciseNameMap[exerciseKey] || formatExerciseName(exerciseKey);
        
        const exercise = {
          id: exerciseId++,
          name: koreanName,
          englishName: formatExerciseName(exerciseKey),
          category: getCategoryFromMuscleGroup(folder.name),
          muscleGroup: muscleGroupTranslations[folder.name] || folder.name,
          equipment: getEquipmentFromName(exerciseKey),
          difficulty: getDifficultyFromExercise(exerciseKey),
          instructions: [],
          imageUrl: `https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/${folder.name}/${file.name}`,
          videoUrl: '',
          thumbnailUrl: `https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/${folder.name}/${file.name}`
        };

        allExercises.push(exercise);
      }
    }

    console.log(`\n✅ Total exercises found: ${allExercises.length}\n`);

    // Generate the TypeScript database file
    const databaseContent = `// Auto-generated from Supabase storage on ${new Date().toISOString()}
// DO NOT EDIT MANUALLY - Run rebuildDatabaseFromSupabase.js to update

export interface Exercise {
  id: number;
  name: string;
  englishName: string;
  category: string;
  muscleGroup: string;
  equipment: string;
  difficulty: string;
  instructions: string[];
  imageUrl: string;
  videoUrl: string;
  thumbnailUrl: string;
}

export const exercises: Exercise[] = ${JSON.stringify(allExercises, null, 2)};

export const getExerciseById = (id: number): Exercise | undefined => {
  return exercises.find(exercise => exercise.id === id);
};

export const getExercisesByCategory = (category: string): Exercise[] => {
  return exercises.filter(exercise => exercise.category === category);
};

export const getExercisesByMuscleGroup = (muscleGroup: string): Exercise[] => {
  return exercises.filter(exercise => exercise.muscleGroup === muscleGroup);
};

export const searchExercises = (query: string): Exercise[] => {
  const lowercaseQuery = query.toLowerCase();
  return exercises.filter(exercise => 
    exercise.name.toLowerCase().includes(lowercaseQuery) ||
    exercise.englishName.toLowerCase().includes(lowercaseQuery) ||
    exercise.muscleGroup.toLowerCase().includes(lowercaseQuery) ||
    exercise.equipment.toLowerCase().includes(lowercaseQuery)
  );
};
`;

    // Backup current database
    const backupName = `exerciseDatabase.backup-${new Date().toISOString().replace(/:/g, '-')}.ts`;
    if (fs.existsSync('src/data/exerciseDatabase.ts')) {
      fs.copyFileSync('src/data/exerciseDatabase.ts', `src/data/${backupName}`);
      console.log(`📋 Backed up current database to ${backupName}`);
    }

    // Write new database
    fs.writeFileSync('src/data/exerciseDatabase.ts', databaseContent);
    console.log('✅ New database written to src/data/exerciseDatabase.ts');

    // Also save a JSON version for reference
    fs.writeFileSync('supabase-exercises.json', JSON.stringify({
      totalExercises: allExercises.length,
      byMuscleGroup: muscleGroups.map(folder => ({
        muscleGroup: folder.name,
        koreanName: muscleGroupTranslations[folder.name],
        count: allExercises.filter(e => e.imageUrl.includes(`/${folder.name}/`)).length
      })),
      exercises: allExercises
    }, null, 2));

    console.log('📋 Exercise data saved to supabase-exercises.json');

  } catch (error) {
    console.error('Error:', error);
  }
}

// Helper functions
function formatExerciseName(name) {
  return name
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function getCategoryFromMuscleGroup(muscleGroup) {
  const compoundGroups = ['compound', 'cardio'];
  if (compoundGroups.includes(muscleGroup)) return '복합운동';
  
  const upperBodyGroups = ['pectorals', 'back', 'deltoids', 'biceps', 'triceps', 'forearms', 'traps'];
  if (upperBodyGroups.includes(muscleGroup)) return '상체';
  
  const lowerBodyGroups = ['quadriceps', 'hamstrings', 'calves', 'glutes'];
  if (lowerBodyGroups.includes(muscleGroup)) return '하체';
  
  if (muscleGroup === 'abdominals') return '코어';
  
  return '기타';
}

function getEquipmentFromName(exerciseName) {
  if (exerciseName.includes('barbell')) return '바벨';
  if (exerciseName.includes('dumbbell')) return '덤벨';
  if (exerciseName.includes('cable')) return '케이블';
  if (exerciseName.includes('machine')) return '머신';
  if (exerciseName.includes('band')) return '밴드';
  if (exerciseName.includes('kettlebell')) return '케틀벨';
  if (exerciseName.includes('pull-up') || exerciseName.includes('push-up') || 
      exerciseName.includes('dip') || exerciseName.includes('plank')) return '맨몸';
  return '기타';
}

function getDifficultyFromExercise(exerciseName) {
  const beginnerExercises = ['push-up', 'lat-pulldown', 'leg-press', 'dumbbell-curl', 'plank'];
  const advancedExercises = ['muscle-up', 'handstand', 'pistol-squat', 'front-lever'];
  
  if (beginnerExercises.some(ex => exerciseName.includes(ex))) return '초급';
  if (advancedExercises.some(ex => exerciseName.includes(ex))) return '고급';
  return '중급';
}

// Run the rebuild
scanSupabaseAndBuildDatabase();
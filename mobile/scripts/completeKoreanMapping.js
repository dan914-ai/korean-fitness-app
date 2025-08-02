const fs = require('fs');
const path = require('path');

// Load existing mapping
const existingMapping = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'korean-to-english-mapping.json'), 'utf8')
);

// Extended Korean to English mappings
const extendedMappings = {
  // Arms - Biceps
  '덤벨 바이셉 컬': 'dumbbell-bicep-curl',
  '덤벨 컨센트레이션 컬': 'dumbbell-concentration-curl',
  '덤벨 해머 컬': 'dumbbell-hammer-curl',
  '바벨 바이셉 컬': 'barbell-bicep-curl',
  '바벨 프리처 컬': 'barbell-preacher-curl',
  '스파이더 바이셉 컬': 'spider-bicep-curl',
  '원 암 덤벨 프리처 컬': 'single-arm-dumbbell-preacher-curl',
  '원 암 케이블 바이셉 컬': 'single-arm-cable-bicep-curl',
  '이지 바 바이셉 컬': 'ez-bar-bicep-curl',
  '이지바 리버스 바이셉 컬': 'ez-bar-reverse-bicep-curl',
  '케이블 더블 바이셉 컬': 'cable-double-bicep-curl',
  '케이블 로프 바이셉 컬': 'cable-rope-bicep-curl',
  '케이블 바이셉 컬': 'cable-bicep-curl',
  
  // Arms - Triceps
  '닐링 케이블 오버헤드 트라이셉 익스텐션': 'kneeling-cable-overhead-tricep-extension',
  '덤벨 트라이센 익스텐션': 'dumbbell-tricep-extension',
  '덤벨 트라이셉 익스텐션': 'dumbbell-tricep-extension',
  '덤벨 트라이셉 킥백': 'dumbbell-tricep-kickback',
  '머신 딥스': 'machine-dips',
  '머신 트라이셉 익스텐션': 'machine-tricep-extension',
  '머신 트라이셉 익스텐션 2': 'machine-tricep-extension-2',
  '바벨 라잉 트라이셉 익스텐션': 'barbell-lying-tricep-extension',
  '바벨 인클라인 트라이셉 익스텐션': 'barbell-incline-tricep-extension',
  '바벨 트라이셉 익스텐션': 'barbell-tricep-extension',
  '벤치 딥스': 'bench-dips',
  '어시스트 딥스': 'assisted-dips',
  '원 암 덤벨 트라이셉 익스텐션': 'single-arm-dumbbell-tricep-extension',
  '원 암 케이블 트라이셉 익스텐션': 'single-arm-cable-tricep-extension',
  '케이블 v-bar 트라이셉 푸시다운': 'cable-v-bar-tricep-pushdown',
  '케이블 로프 트라이셉 익스텐션': 'cable-rope-tricep-extension',
  '케이블 리버스 그립 트라이셉 푸시다운': 'cable-reverse-grip-tricep-pushdown',
  '케이블 오버헤드 트라이셉 익스텐션': 'cable-overhead-tricep-extension',
  '케이블 원 암 리버스 그립 트라이셉 푸시다운': 'cable-single-arm-reverse-grip-tricep-pushdown',
  '케이블 인클라인 트라이셉 익스텐션': 'cable-incline-tricep-extension',
  '케이블 트라이셉 킥백': 'cable-tricep-kickback',
  '클로즈 그립 랫 풀다운': 'close-grip-lat-pulldown',
  '클로즈 그립 벤치 프레스': 'close-grip-bench-press',
  
  // Chest
  '덤벨 벤치프레스': 'dumbbell-bench-press',
  '디클라인 덤벨 플라이': 'decline-dumbbell-fly',
  '디클라인 케이블 플라이': 'decline-cable-fly',
  '머신 체스트 플라이': 'machine-chest-fly',
  '플레이트 체스트 프레스': 'plate-chest-press',
  
  // Legs - Quads/Hamstrings
  '덤벨 스쿼트': 'dumbbell-squat',
  '덤벨 스티프 레그 데드리프트': 'dumbbell-stiff-leg-deadlift',
  '닐링 레그컬': 'kneeling-leg-curl',
  '라잉 레그컬': 'lying-leg-curl',
  '랜드마인 스쿼트': 'landmine-squat',
  '레그 익스텐션': 'leg-extension',
  '레그 프레스': 'leg-press',
  '루마니안 데드리프트': 'romanian-deadlift',
  '리버스 브이 스쿼트': 'reverse-v-squat',
  '맨몸 런지': 'bodyweight-lunge',
  '맨몸 스쿼트': 'bodyweight-squat',
  '머신 레그 프레스': 'machine-leg-press',
  '바벨 굿모닝': 'barbell-good-morning',
  '바벨 불가리안 스필릿 스쿼트': 'barbell-bulgarian-split-squat',
  '벨트 스쿼트': 'belt-squat',
  '불가리안 스플릿 스쿼트': 'bulgarian-split-squat',
  '스모 데드리프트': 'sumo-deadlift',
  '스미스 머신 스쿼트': 'smith-machine-squat',
  '스티프 레그 데드리프트': 'stiff-leg-deadlift',
  '시티드 레그컬': 'seated-leg-curl',
  '싱글 레그 익스텐션': 'single-leg-extension',
  '싱글 레그 컬': 'single-leg-curl',
  '싱글 레그 프레스': 'single-leg-press',
  '짐볼 스쿼트': 'gym-ball-squat',
  '케틀벨 스쿼트': 'kettlebell-squat',
  '트랩 바 데드리프트': 'trap-bar-deadlift',
  '핵 스쿼트': 'hack-squat',
  
  // Legs - Calves
  '레그 프레스 카프 레이즈': 'leg-press-calf-raise',
  '스탠딩 카프 레이즈': 'standing-calf-raise',
  '시티드 카프 레이즈': 'seated-calf-raise',
  
  // Legs - Glutes/Hips
  '글루트 킥 백 (힙 익스텐션)': 'glute-kickback-hip-extension',
  '글루트 킥 백 머신': 'glute-kickback-machine',
  '머신 스탠딩 힙 어브덕션 (스탠딩 아웃 타이 머신)': 'machine-standing-hip-abduction',
  '스미스 머신 힙 쓰러스트': 'smith-machine-hip-thrust',
  '싱글 레그 케이블 킥백': 'single-leg-cable-kickback',
  '케이블 힙 어덕션': 'cable-hip-adduction',
  '힙 어덕션 (이너싸이 머신)': 'hip-adduction-inner-thigh-machine',
  '힙 어브덕션': 'hip-abduction',
  
  // Legs - Wrists (should be in arms)
  '덤벨 리버스 리스트 컬': 'dumbbell-reverse-wrist-curl',
  '덤벨 리스트 컬': 'dumbbell-wrist-curl',
  '바벨 리버스 리스트 컬': 'barbell-reverse-wrist-curl',
  '바벨 리스트 컬': 'barbell-wrist-curl',
  
  // Cardio
  '스텝 밀': 'step-mill',
  '싸이클': 'bike',
  '일립티컬 머신': 'elliptical-machine',
  '트레드밀 (런닝머신)': 'treadmill'
};

// Update mappings
const updatedMappings = existingMapping.mappings.map(item => {
  if (!item.englishName) {
    const englishName = extendedMappings[item.koreanName];
    if (englishName) {
      return {
        ...item,
        englishName: englishName,
        newFileName: `${englishName}.gif`
      };
    }
  }
  return item;
});

// Save updated mapping
const updatedData = {
  ...existingMapping,
  mappings: updatedMappings
};

fs.writeFileSync(
  path.join(__dirname, 'korean-to-english-mapping-complete.json'),
  JSON.stringify(updatedData, null, 2)
);

// Display results
console.log('=== Updated Korean to English Mappings ===\n');

const stillUnmapped = updatedMappings.filter(m => !m.englishName);
const newlyMapped = updatedMappings.filter(m => m.englishName && !existingMapping.mappings.find(em => em.fileName === m.fileName && em.englishName));

console.log(`Newly mapped: ${newlyMapped.length} files`);
console.log(`Still unmapped: ${stillUnmapped.length} files\n`);

if (stillUnmapped.length > 0) {
  console.log('Remaining unmapped files:');
  stillUnmapped.forEach(item => {
    console.log(`  - ${item.directory}/${item.fileName}`);
  });
}

console.log('\n✅ Complete mapping saved to korean-to-english-mapping-complete.json');
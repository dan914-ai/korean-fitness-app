const fs = require('fs');
const path = require('path');

const basePath = path.join(__dirname, '../assets/exercise-gifs');

// Korean to English mappings
const koreanToEnglish = {
  // Back exercises
  '덤벨 로우': 'dumbbell-row',
  '랫 풀 다운': 'lat-pulldown',
  '머신 시티드 로우': 'machine-seated-row',
  '바벨 로우': 'barbell-row',
  '체스트 서포티드 덤벨 로우': 'chest-supported-dumbbell-row',
  '체스트 서포티드 바벨로우': 'chest-supported-barbell-row',
  '케이블 로우': 'cable-row',
  '케이블 시티드 로우': 'cable-seated-row',
  '케이블 풀오버': 'cable-pullover',
  '티 바 로우': 't-bar-row',
  '풀업': 'pull-up',
  
  // Shoulder exercises
  '덤벨 레터럴 레이즈': 'dumbbell-lateral-raise',
  '머신 레터럴 레이즈': 'machine-lateral-raise',
  '머신 숄더 프레스': 'machine-shoulder-press',
  '바벨 숄더프레스': 'barbell-shoulder-press',
  '바벨 프론트 레이즈': 'barbell-front-raise',
  '시티드 덤벨 숄더 프레스': 'seated-dumbbell-shoulder-press',
  '시티드 바벨 숄더 프레스': 'seated-barbell-shoulder-press',
  '아놀드 프레스': 'arnold-press',
  '원 암 덤벨 숄더 프레스': 'single-arm-dumbbell-shoulder-press',
  '케이블 페이스 풀': 'cable-face-pull',
  '덤벨 리어 델트 레이즈': 'dumbbell-rear-delt-raise',
  '덤벨 슈러그': 'dumbbell-shrug',
  '덤벨 업라이트 로우': 'dumbbell-upright-row',
  '바벨 슈러그': 'barbell-shrug',
  '바벨 업라이트 로우': 'barbell-upright-row',
  '스미스 머신 슈러그': 'smith-machine-shrug',
  '원 암 덤벨 업라이트 로우': 'single-arm-dumbbell-upright-row',
  '이지바 업라이트 로우': 'ez-bar-upright-row',
  '체스트 서포티드 덤벨 슈러그': 'chest-supported-dumbbell-shrug',
  '케이블 슈러그': 'cable-shrug',
  '케이블 업라이트 로우': 'cable-upright-row',
  
  // Chest exercises
  '바벨 벤치프레스': 'barbell-bench-press',
  '딥스': 'dips',
  '디클라인 바벨 벤치프레스': 'decline-barbell-bench-press',
  '머신 체스트 프레스': 'machine-chest-press',
  '바벨 인클라인 벤치 프레스': 'incline-barbell-bench-press',
  '케이블 크로스오버': 'cable-crossover',
  '덤벨 체스트 플라이': 'dumbbell-chest-fly',
  '스미스 벤치 프레스': 'smith-bench-press',
  '인클라인 덤벨 플라이': 'incline-dumbbell-fly',
  
  // Leg exercises
  '덤벨 런지': 'dumbbell-lunge',
  '덤벨 스텝업': 'dumbbell-step-up',
  '덤벨 스플릿 스쿼트': 'dumbbell-split-squat',
  '덤벨 플리에 스쿼트': 'dumbbell-plie-squat',
  '디클라인 레그프레스': 'decline-leg-press',
  '디클라인 싱글 레그프레스': 'decline-single-leg-press',
  '머신 런지': 'machine-lunge',
  '머신 리버스 런지': 'machine-reverse-lunge',
  '머신 레그 익스텐션': 'machine-leg-extension',
  '머신 레그컬': 'machine-leg-curl',
  '머신 싱글 레그 익스텐션': 'machine-single-leg-extension',
  '머신 싱글 레그컬': 'machine-single-leg-curl',
  '머신 스텝업': 'machine-step-up',
  '머신 어브덕션': 'machine-abduction',
  '머신 카프 레이즈': 'machine-calf-raise',
  '바벨 런지': 'barbell-lunge',
  '바벨 스텝업': 'barbell-step-up',
  '바벨 스플릿 스쿼트': 'barbell-split-squat',
  '바벨 스쿼트': 'barbell-squat',
  '바벨 프론트 스쿼트': 'barbell-front-squat',
  '스미스 레그프레스': 'smith-leg-press',
  '스미스 리버스 런지': 'smith-reverse-lunge',
  '스미스 머신 싱글 레그프레스': 'smith-single-leg-press',
  '스미스 머신 카프 레이즈': 'smith-machine-calf-raise',
  '스미스머신 런지': 'smith-machine-lunge',
  '스미스머신 스텝업': 'smith-machine-step-up',
  '스미스머신 스쿼트': 'smith-machine-squat',
  '시티드 카프레이즈': 'seated-calf-raise',
  '인클라인 레그프레스': 'incline-leg-press',
  '인클라인 런지': 'incline-lunge',
  '인클라인 싱글 레그프레스': 'incline-single-leg-press',
  '카프 레이즈': 'calf-raise',
  '케이블 레그 익스텐션': 'cable-leg-extension',
  '케이블 레그컬': 'cable-leg-curl',
  '케이블 런지': 'cable-lunge',
  '케이블 스쿼트': 'cable-squat',
  '케이블 스플릿 스쿼트': 'cable-split-squat',
  
  // Arm exercises
  '덤벨 컬': 'dumbbell-curl',
  '덤벨 킥백': 'dumbbell-kickback',
  '바벨 컬': 'barbell-curl',
  '이지바 컬': 'ez-bar-curl',
  '케이블 컬': 'cable-curl',
  '케이블 킥백': 'cable-kickback',
  '프리처 컬': 'preacher-curl',
  '해머 컬': 'hammer-curl',
  '컨센트레이션 컬': 'concentration-curl',
  '트라이셉 익스텐션': 'tricep-extension',
  '클로즈 그립 벤치프레스': 'close-grip-bench-press',
  
  // Cardio
  '런닝머신': 'treadmill',
  '사이클': 'bike',
  '일립티컬': 'elliptical',
  '스텝밀': 'step-mill',
  
  // Glutes
  '덤벨 힙 쓰러스트': 'dumbbell-hip-thrust',
  '바벨 힙 쓰러스트': 'barbell-hip-thrust',
  '싱글 레그 힙 쓰러스트': 'single-leg-hip-thrust',
  '글루트 브릿지': 'glute-bridge'
};

console.log('=== Finding Korean-named GIF Files ===\n');

const koreanFiles = [];
const directories = fs.readdirSync(basePath).filter(item => {
  const fullPath = path.join(basePath, item);
  return fs.statSync(fullPath).isDirectory() && item !== 'all';
});

// Check each directory for Korean-named files
directories.forEach(dir => {
  const dirPath = path.join(basePath, dir);
  const files = fs.readdirSync(dirPath).filter(f => f.endsWith('.gif'));
  
  files.forEach(file => {
    // Check if filename contains Korean characters
    if (/[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/.test(file)) {
      koreanFiles.push({
        directory: dir,
        fileName: file,
        filePath: path.join(dir, file)
      });
    }
  });
});

// Display results
console.log(`Found ${koreanFiles.length} Korean-named GIF files:\n`);

const byDirectory = {};
koreanFiles.forEach(file => {
  if (!byDirectory[file.directory]) {
    byDirectory[file.directory] = [];
  }
  byDirectory[file.directory].push(file.fileName);
});

for (const [dir, files] of Object.entries(byDirectory)) {
  console.log(`\n${dir.toUpperCase()} (${files.length} files):`);
  files.forEach(file => {
    const baseName = file.replace('.gif', '');
    const englishName = koreanToEnglish[baseName];
    if (englishName) {
      console.log(`  ✅ ${file} → ${englishName}.gif`);
    } else {
      console.log(`  ❌ ${file} → [NO MAPPING]`);
    }
  });
}

// Save mapping for next step
const mappingData = {
  totalKoreanFiles: koreanFiles.length,
  mappings: koreanFiles.map(file => {
    const baseName = file.fileName.replace('.gif', '');
    const englishName = koreanToEnglish[baseName];
    return {
      ...file,
      koreanName: baseName,
      englishName: englishName || null,
      newFileName: englishName ? `${englishName}.gif` : null
    };
  })
};

fs.writeFileSync(
  path.join(__dirname, 'korean-to-english-mapping.json'),
  JSON.stringify(mappingData, null, 2)
);

console.log('\n\nMapping saved to korean-to-english-mapping.json');

// Summary
const mapped = mappingData.mappings.filter(m => m.englishName).length;
const unmapped = mappingData.mappings.filter(m => !m.englishName).length;

console.log('\n=== Summary ===');
console.log(`Total Korean files: ${koreanFiles.length}`);
console.log(`Mapped to English: ${mapped}`);
console.log(`Need manual mapping: ${unmapped}`);
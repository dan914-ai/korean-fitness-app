const fs = require('fs');
const path = require('path');

const basePath = path.join(__dirname, '../assets/exercise-gifs');

// Specific mappings for remaining files
const remainingMappings = {
  'arms/덤벨 바이셉 컬.gif': 'dumbbell-bicep-curl-2.gif',
  'arms/덤벨 트라이셉 익스텐션.gif': 'dumbbell-tricep-extension-2.gif',
  'arms/덤벨 트라이셉 킥백.gif': 'dumbbell-tricep-kickback-2.gif',
  'chest/딥스.gif': 'dips-2.gif',
  'chest/바벨 인클라인 벤치 프레스.gif': 'incline-barbell-bench-press-2.gif',
  'chest/케이블 크로스오버.gif': 'cable-crossover-2.gif',
  'legs/덤벨 스쿼트.gif': 'dumbbell-squat-2.gif',
  'legs/랜드마인 스쿼트.gif': 'landmine-squat-2.gif',
  'legs/레그 익스텐션.gif': 'leg-extension-2.gif',
  'legs/레그 프레스 카프 레이즈.gif': 'leg-press-calf-raise-2.gif',
  'legs/불가리안 스플릿 스쿼트.gif': 'bulgarian-split-squat-2.gif',
  'legs/스미스 머신 스쿼트.gif': 'smith-machine-squat-2.gif',
  'legs/시티드 카프 레이즈.gif': 'seated-calf-raise-2.gif',
  'shoulders/바벨 슈러그.gif': 'barbell-shrug-2.gif'
};

console.log('=== Handling Remaining Korean Files ===\n');

let renamedCount = 0;
let errorCount = 0;

for (const [sourcePath, newFileName] of Object.entries(remainingMappings)) {
  const fullSourcePath = path.join(basePath, sourcePath);
  const directory = path.dirname(sourcePath);
  const targetPath = path.join(basePath, directory, newFileName);
  
  try {
    if (!fs.existsSync(fullSourcePath)) {
      console.log(`⚠️  Source not found: ${sourcePath}`);
      continue;
    }
    
    fs.renameSync(fullSourcePath, targetPath);
    console.log(`✅ Renamed: ${sourcePath} → ${newFileName}`);
    renamedCount++;
    
  } catch (error) {
    console.error(`❌ Failed to rename ${sourcePath}: ${error.message}`);
    errorCount++;
  }
}

// Final check for Korean files
console.log('\n=== Final Check for Korean Files ===\n');

const directories = fs.readdirSync(basePath).filter(item => {
  const fullPath = path.join(basePath, item);
  return fs.statSync(fullPath).isDirectory() && item !== 'all';
});

let remainingKorean = 0;
directories.forEach(dir => {
  const dirPath = path.join(basePath, dir);
  const files = fs.readdirSync(dirPath).filter(f => f.endsWith('.gif'));
  
  files.forEach(file => {
    if (/[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/.test(file)) {
      console.log(`  Still Korean: ${dir}/${file}`);
      remainingKorean++;
    }
  });
});

if (remainingKorean === 0) {
  console.log('✅ Success! All Korean files have been renamed to English.');
}

console.log('\n=== Summary ===');
console.log(`Files renamed: ${renamedCount}`);
console.log(`Errors: ${errorCount}`);
console.log(`Remaining Korean files: ${remainingKorean}`);
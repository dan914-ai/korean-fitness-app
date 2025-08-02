const fs = require('fs');
const path = require('path');

function reorganizeLegs(dryRun = true) {
  console.log(`=== Leg Exercises Reorganization Script ${dryRun ? '(DRY RUN)' : '(EXECUTING)'} ===\n`);
  
  const baseDir = path.join(__dirname, '../assets/exercise-gifs');
  const legsDir = path.join(baseDir, 'legs');
  const armsDir = path.join(baseDir, 'arms');
  
  // Define the new structure
  const newFolders = [
    'legs/quadriceps',
    'legs/hamstrings',
    'legs/glutes',
    'legs/calves',
    'legs/adductors',
    'legs/compound'
  ];
  
  // Exercise categorization
  const categorization = {
    quadriceps: [
      '레그 익스텐션.gif',
      '레그 프레스.gif',
      '맨몸 런지.gif',
      '머신 레그 프레스.gif',
      '바벨 런지.gif',
      '바벨 프론트 스쿼트.gif',
      '스미스머신 런지.gif',
      '싱글 레그 익스텐션.gif',
      '싱글 레그 프레스.gif',
      '핵 스쿼트.gif'
    ],
    hamstrings: [
      '닐링 레그컬.gif',
      '덤벨 스티프 레그 데드리프트.gif',
      '라잉 레그컬.gif',
      '루마니안 데드리프트.gif',
      '바벨 굿모닝.gif',
      '스티프 레그 데드리프트.gif',
      '시티드 레그컬.gif',
      '싱글 레그 컬.gif'
    ],
    glutes: [
      '글루트 킥 백 (힙 익스텐션).gif',
      '글루트 킥 백 머신.gif',
      '머신 스탠딩 힙 어브덕션 (스탠딩 아웃 타이 머신).gif',
      '바벨 힙 쓰러스트.gif',
      '스미스 머신 힙 쓰러스트.gif',
      '싱글 레그 케이블 킥백.gif',
      '힙 어브덕션.gif'
    ],
    calves: [
      '레그 프레스 카프 레이즈.gif',
      '스탠딩 카프 레이즈.gif',
      '시티드 카프 레이즈.gif'
    ],
    adductors: [
      '케이블 힙 어덕션.gif',
      '힙 어덕션 (이너싸이 머신).gif'
    ],
    compound: [
      '덤벨 스쿼트.gif',
      '랜드마인 스쿼트.gif',
      '리버스 브이 스쿼트.gif',
      '맨몸 스쿼트.gif',
      '바벨 불가리안 스필릿 스쿼트.gif',
      '벨트 스쿼트.gif',
      '불가리안 스플릿 스쿼트.gif',
      '스모 데드리프트.gif',
      '스미스 머신 스쿼트.gif',
      '짐볼 스쿼트.gif',
      '케틀벨 스쿼트.gif',
      '트랩 바 데드리프트.gif'
    ],
    forearms: [
      '덤벨 리버스 리스트 컬.gif',
      '덤벨 리스트 컬.gif',
      '바벨 리버스 리스트 컬.gif',
      '바벨 리스트 컬.gif'
    ]
  };
  
  const moveOperations = [];
  let totalMoves = 0;
  let errors = [];
  
  // Step 1: Create new folders
  if (!dryRun) {
    console.log('Creating new folder structure...');
    newFolders.forEach(folder => {
      const folderPath = path.join(baseDir, folder);
      if (!fs.existsSync(folderPath)) {
        fs.mkdirSync(folderPath, { recursive: true });
        console.log(`✅ Created: ${folder}/`);
      }
    });
  } else {
    console.log('Would create folders:');
    newFolders.forEach(folder => console.log(`  - ${folder}/`));
  }
  
  console.log('\n=== Moving Files ===\n');
  
  // Step 2: Move files to appropriate categories
  Object.entries(categorization).forEach(([category, files]) => {
    console.log(`${category.toUpperCase()} (${files.length} files):`);
    
    files.forEach(file => {
      const sourcePath = path.join(legsDir, file);
      let destFolder, destPath;
      
      if (category === 'forearms') {
        destFolder = armsDir;
        destPath = path.join(armsDir, file);
        console.log(`  ⚠️  ${file} → arms/ (misplaced forearm exercise)`);
      } else {
        destFolder = path.join(legsDir, category);
        destPath = path.join(destFolder, file);
        console.log(`  - ${file} → legs/${category}/`);
      }
      
      moveOperations.push({ source: sourcePath, dest: destPath, file, category });
      
      if (!dryRun) {
        try {
          if (fs.existsSync(sourcePath)) {
            // Ensure destination directory exists
            if (!fs.existsSync(path.dirname(destPath))) {
              fs.mkdirSync(path.dirname(destPath), { recursive: true });
            }
            
            // Move the file
            fs.renameSync(sourcePath, destPath);
            totalMoves++;
          } else {
            errors.push(`File not found: ${file}`);
            console.log(`    ❌ File not found!`);
          }
        } catch (error) {
          errors.push(`Failed to move ${file}: ${error.message}`);
          console.log(`    ❌ Error: ${error.message}`);
        }
      }
    });
    console.log();
  });
  
  // Step 3: Check for any remaining files
  if (!dryRun && fs.existsSync(legsDir)) {
    const remainingFiles = fs.readdirSync(legsDir).filter(f => 
      f.endsWith('.gif') && fs.statSync(path.join(legsDir, f)).isFile()
    );
    
    if (remainingFiles.length > 0) {
      console.log('⚠️  Uncategorized files remaining in legs folder:');
      remainingFiles.forEach(f => console.log(`  - ${f}`));
    }
  }
  
  // Summary
  console.log('\n=== Summary ===');
  if (dryRun) {
    console.log(`Would move ${moveOperations.length} files:`);
    console.log(`  - ${categorization.quadriceps.length} to quadriceps/`);
    console.log(`  - ${categorization.hamstrings.length} to hamstrings/`);
    console.log(`  - ${categorization.glutes.length} to glutes/`);
    console.log(`  - ${categorization.calves.length} to calves/`);
    console.log(`  - ${categorization.adductors.length} to adductors/`);
    console.log(`  - ${categorization.compound.length} to compound/`);
    console.log(`  - ${categorization.forearms.length} to arms/ (misplaced)`);
    
    console.log('\nTo execute this reorganization, run:');
    console.log('  node scripts/reorganizeLegs.js --execute');
  } else {
    console.log(`✅ Moved ${totalMoves} files successfully`);
    if (errors.length > 0) {
      console.log(`❌ Errors: ${errors.length}`);
      errors.forEach(e => console.log(`  - ${e}`));
    }
    
    // Save reorganization log
    const log = {
      timestamp: new Date().toISOString(),
      totalFiles: moveOperations.length,
      movedSuccessfully: totalMoves,
      errors: errors,
      operations: moveOperations
    };
    
    fs.writeFileSync(
      path.join(__dirname, 'leg-reorganization-log.json'),
      JSON.stringify(log, null, 2)
    );
    
    console.log('\nReorganization log saved to: leg-reorganization-log.json');
  }
}

// Check command line arguments
const args = process.argv.slice(2);
const shouldExecute = args.includes('--execute') || args.includes('-e');

// Run the reorganization
reorganizeLegs(!shouldExecute);
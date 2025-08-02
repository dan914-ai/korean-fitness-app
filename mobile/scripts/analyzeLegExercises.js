const fs = require('fs');
const path = require('path');

function analyzeLegExercises() {
  console.log('=== Analyzing Leg Exercises for Categorization ===\n');
  
  const legsDir = path.join(__dirname, '../assets/exercise-gifs/legs');
  
  if (!fs.existsSync(legsDir)) {
    console.log('Legs directory not found!');
    return;
  }
  
  const files = fs.readdirSync(legsDir).filter(f => f.endsWith('.gif'));
  console.log(`Total leg exercises: ${files.length}\n`);
  
  // Categorize by muscle group
  const categories = {
    quadriceps: [],
    hamstrings: [],
    glutes: [],
    calves: [],
    adductors: [],
    general: []  // Compound movements that hit multiple groups
  };
  
  files.forEach(file => {
    const fileName = file.toLowerCase();
    
    // Quadriceps dominant
    if (fileName.includes('squat') && !fileName.includes('romanian') && !fileName.includes('stiff')) {
      categories.quadriceps.push(file);
    }
    else if (fileName.includes('leg press') || fileName.includes('레그 프레스')) {
      categories.quadriceps.push(file);
    }
    else if (fileName.includes('leg extension') || fileName.includes('익스텐션') || fileName.includes('extension')) {
      categories.quadriceps.push(file);
    }
    else if (fileName.includes('lunge') || fileName.includes('런지')) {
      categories.quadriceps.push(file);
    }
    else if (fileName.includes('hack') || fileName.includes('핵')) {
      categories.quadriceps.push(file);
    }
    else if (fileName.includes('front squat') || fileName.includes('프론트 스쿼트')) {
      categories.quadriceps.push(file);
    }
    
    // Hamstrings dominant
    else if (fileName.includes('leg curl') || fileName.includes('레그컬') || fileName.includes('레그 컬')) {
      categories.hamstrings.push(file);
    }
    else if (fileName.includes('romanian') || fileName.includes('루마니안')) {
      categories.hamstrings.push(file);
    }
    else if (fileName.includes('stiff') || fileName.includes('스티프')) {
      categories.hamstrings.push(file);
    }
    else if (fileName.includes('good morning') || fileName.includes('굿모닝')) {
      categories.hamstrings.push(file);
    }
    else if (fileName.includes('deadlift') && !fileName.includes('trap')) {
      categories.hamstrings.push(file);
    }
    
    // Glutes dominant
    else if (fileName.includes('hip thrust') || fileName.includes('힙 쓰러스트')) {
      categories.glutes.push(file);
    }
    else if (fileName.includes('glute') || fileName.includes('글루트')) {
      categories.glutes.push(file);
    }
    else if (fileName.includes('kickback') || fileName.includes('킥백')) {
      categories.glutes.push(file);
    }
    else if (fileName.includes('hip abduction') || fileName.includes('힙 어브덕션')) {
      categories.glutes.push(file);
    }
    
    // Calves
    else if (fileName.includes('calf') || fileName.includes('카프') || fileName.includes('카프')) {
      categories.calves.push(file);
    }
    else if (fileName.includes('raise') && fileName.includes('calf')) {
      categories.calves.push(file);
    }
    
    // Adductors
    else if (fileName.includes('adduction') || fileName.includes('어덕션') || fileName.includes('이너')) {
      categories.adductors.push(file);
    }
    
    // Wrist curls (should be in arms/forearms)
    else if (fileName.includes('wrist') || fileName.includes('리스트')) {
      console.log(`⚠️ Found forearm exercise in legs folder: ${file}`);
    }
    
    // General/compound or unclear
    else {
      categories.general.push(file);
    }
  });
  
  // Display categorization
  console.log('=== Proposed Categorization ===\n');
  
  console.log(`QUADRICEPS (${categories.quadriceps.length}):`);
  categories.quadriceps.forEach(f => console.log(`  - ${f}`));
  
  console.log(`\nHAMSTRINGS (${categories.hamstrings.length}):`);
  categories.hamstrings.forEach(f => console.log(`  - ${f}`));
  
  console.log(`\nGLUTES (${categories.glutes.length}):`);
  categories.glutes.forEach(f => console.log(`  - ${f}`));
  
  console.log(`\nCALVES (${categories.calves.length}):`);
  categories.calves.forEach(f => console.log(`  - ${f}`));
  
  console.log(`\nADDUCTORS/ABDUCTORS (${categories.adductors.length}):`);
  categories.adductors.forEach(f => console.log(`  - ${f}`));
  
  console.log(`\nGENERAL/COMPOUND (${categories.general.length}):`);
  categories.general.forEach(f => console.log(`  - ${f}`));
  
  // Save categorization plan
  const reorganizePlan = {
    currentLocation: 'legs/',
    proposedStructure: {
      'legs/quadriceps/': categories.quadriceps,
      'legs/hamstrings/': categories.hamstrings,
      'legs/glutes/': categories.glutes,
      'legs/calves/': categories.calves,
      'legs/adductors/': categories.adductors,
      'legs/compound/': categories.general
    },
    summary: {
      total: files.length,
      quadriceps: categories.quadriceps.length,
      hamstrings: categories.hamstrings.length,
      glutes: categories.glutes.length,
      calves: categories.calves.length,
      adductors: categories.adductors.length,
      general: categories.general.length
    }
  };
  
  fs.writeFileSync(
    path.join(__dirname, 'leg-reorganization-plan.json'),
    JSON.stringify(reorganizePlan, null, 2)
  );
  
  console.log('\n=== Proposed Folder Structure ===');
  console.log('legs/');
  console.log('├── quadriceps/   (front thigh - squats, leg press, extensions)');
  console.log('├── hamstrings/   (back thigh - curls, RDLs, deadlifts)');
  console.log('├── glutes/       (hip thrusts, kickbacks)');
  console.log('├── calves/       (calf raises)');
  console.log('├── adductors/    (inner/outer thigh)');
  console.log('└── compound/     (multi-muscle exercises)');
  
  console.log('\nReorganization plan saved to: leg-reorganization-plan.json');
}

analyzeLegExercises();
const fs = require('fs');
const path = require('path');

// Base paths
const basePath = path.join(__dirname, '../assets/exercise-gifs');
const allPath = path.join(basePath, 'all');

// Exercise categorization based on names
const categories = {
  chest: [
    'bench-press', 'push-up', 'chest-fly', 'chest-press', 'dips', 'pec-deck',
    'floor-press', 'incline', 'decline', 'svend-press', 'crossover'
  ],
  back: [
    'row', 'pull-up', 'pulldown', 'deadlift', 'lat-pulldown', 'chin-up',
    'inverted-row', 'yates', 'rack-pull', 'block-pull'
  ],
  shoulders: [
    'shoulder', 'military-press', 'arnold', 'lateral-raise', 'front-raise',
    'rear-delt', 'face-pull', 'shrug', 'upright-row', 'landmine-press',
    'push-press', 'clean-and-press', 'handstand'
  ],
  arms: [
    'bicep', 'curl', 'hammer', 'preacher', 'tricep', 'kickback', 'extension',
    'pushdown', 'spider', 'zottman', 'reverse-curl', 'wrist', 'forearm'
  ],
  legs: [
    'squat', 'lunge', 'leg-press', 'leg-extension', 'calf', 'step-up',
    'bulgarian', 'pistol', 'nordic', 'sissy', 'hack', 'front-squat',
    'goblet', 'sumo', 'deadlift', 'hip-thrust', 'glute-bridge'
  ],
  core: [
    'crunch', 'plank', 'abs', 'core', 'knee-touch', 'tuck', 'heel-touches'
  ],
  cardio: [
    'sled', 'walk', 'run', 'jump'
  ]
};

// Function to determine category
function getCategory(fileName) {
  const lowerName = fileName.toLowerCase();
  
  for (const [category, keywords] of Object.entries(categories)) {
    for (const keyword of keywords) {
      if (lowerName.includes(keyword)) {
        return category;
      }
    }
  }
  
  return null;
}

// Analyze files
console.log('=== Analyzing GIF Files in /all/ Folder ===\n');

const files = fs.readdirSync(allPath).filter(f => f.endsWith('.gif'));
const categorized = {};
const uncategorized = [];

files.forEach(file => {
  const category = getCategory(file);
  
  if (category) {
    if (!categorized[category]) {
      categorized[category] = [];
    }
    categorized[category].push(file);
  } else {
    uncategorized.push(file);
  }
});

// Display results
console.log('=== Categorization Results ===\n');

for (const [category, fileList] of Object.entries(categorized)) {
  console.log(`${category.toUpperCase()} (${fileList.length} files):`);
  fileList.forEach(file => console.log(`  - ${file}`));
  console.log();
}

if (uncategorized.length > 0) {
  console.log(`UNCATEGORIZED (${uncategorized.length} files):`);
  uncategorized.forEach(file => console.log(`  - ${file}`));
  console.log();
}

// Summary
const totalCategorized = Object.values(categorized).reduce((sum, arr) => sum + arr.length, 0);
console.log('=== Summary ===');
console.log(`Total files: ${files.length}`);
console.log(`Categorized: ${totalCategorized}`);
console.log(`Uncategorized: ${uncategorized.length}`);

// Save categorization for next step
const categorization = { categorized, uncategorized };
fs.writeFileSync(
  path.join(__dirname, 'gif-categorization.json'),
  JSON.stringify(categorization, null, 2)
);

console.log('\nCategorization saved to gif-categorization.json');
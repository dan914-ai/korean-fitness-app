const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
const basePath = path.join(__dirname, '../assets/exercise-gifs');

// Create a map of GIF files in each category
const gifMap = {};
const categories = ['arms', 'back', 'cardio', 'chest', 'core', 'legs', 'shoulders'];

console.log('=== Building GIF Location Map ===\n');

categories.forEach(category => {
  const categoryPath = path.join(basePath, category);
  if (fs.existsSync(categoryPath)) {
    const files = fs.readdirSync(categoryPath).filter(f => f.endsWith('.gif'));
    files.forEach(file => {
      const baseName = file.replace('.gif', '');
      // Store without -2 suffix for matching
      const normalizedName = baseName.replace(/-2$/, '');
      
      if (!gifMap[normalizedName] || !baseName.includes('-2')) {
        // Prefer non -2 version
        gifMap[normalizedName] = {
          category,
          fileName: file,
          fullPath: `${category}/${file}`
        };
      }
    });
  }
});

console.log(`Found ${Object.keys(gifMap).length} unique GIFs across categories\n`);

// Read database
let dbContent = fs.readFileSync(dbPath, 'utf8');

// Create backup
const backupPath = dbPath.replace('.ts', `.backup-path-update-${new Date().toISOString().replace(/:/g, '-')}.ts`);
fs.writeFileSync(backupPath, dbContent);
console.log(`✅ Created backup: ${path.basename(backupPath)}\n`);

// Track changes
const changes = {
  'all-to-category': 0,
  'matched-to-category': 0,
  'not-found': [],
  'already-correct': 0
};

// Replace all GIF paths with proper category paths
const gifUrlPattern = /gifUrl:\s*['"]\.\/assets\/exercise-gifs\/([^'"]+)\/([^'"]+)\.gif['"]/g;
const matches = [...dbContent.matchAll(gifUrlPattern)];

console.log(`Found ${matches.length} GIF references to check\n`);

matches.forEach((match, index) => {
  const fullMatch = match[0];
  const currentCategory = match[1];
  const fileName = match[2];
  const normalizedName = fileName.replace(/-2$/, '');
  
  // Check if we have this GIF in our map
  const gifInfo = gifMap[normalizedName] || gifMap[fileName];
  
  if (gifInfo) {
    if (currentCategory !== gifInfo.category) {
      const oldPath = `${currentCategory}/${fileName}.gif`;
      const newPath = gifInfo.fullPath;
      
      // Replace in content
      dbContent = dbContent.replace(
        `./assets/exercise-gifs/${oldPath}`,
        `./assets/exercise-gifs/${newPath}`
      );
      
      if (currentCategory === 'all') changes['all-to-category']++;
      else if (currentCategory === 'matched') changes['matched-to-category']++;
      
      if (index < 10) { // Show first 10 changes
        console.log(`✅ Updated: ${oldPath} → ${newPath}`);
      }
    } else {
      changes['already-correct']++;
    }
  } else {
    changes['not-found'].push(`${currentCategory}/${fileName}.gif`);
  }
});

// Write updated content
fs.writeFileSync(dbPath, dbContent);

// Summary
console.log('\n=== Update Summary ===\n');
console.log(`Moved from /all/ to categories: ${changes['all-to-category']}`);
console.log(`Moved from /matched/ to categories: ${changes['matched-to-category']}`);
console.log(`Already in correct category: ${changes['already-correct']}`);
console.log(`GIFs not found in any category: ${changes['not-found'].length}`);

if (changes['not-found'].length > 0) {
  console.log('\n⚠️  GIFs referenced but not found:');
  changes['not-found'].slice(0, 10).forEach(gif => console.log(`  - ${gif}`));
  if (changes['not-found'].length > 10) {
    console.log(`  ... and ${changes['not-found'].length - 10} more`);
  }
}

// Final check
const finalAllRefs = dbContent.match(/\/all\//g);
const finalMatchedRefs = dbContent.match(/\/matched\//g);

console.log('\n=== Final Status ===');
console.log(`References to /all/: ${finalAllRefs ? finalAllRefs.length : 0}`);
console.log(`References to /matched/: ${finalMatchedRefs ? finalMatchedRefs.length : 0}`);

if (!finalAllRefs && !finalMatchedRefs) {
  console.log('\n✅ All GIF references have been updated to use category folders!');
}
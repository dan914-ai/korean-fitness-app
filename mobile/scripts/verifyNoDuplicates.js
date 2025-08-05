const fs = require('fs');
const path = require('path');

const content = fs.readFileSync(path.join(__dirname, '../src/data/exerciseDatabase.ts'), 'utf8');
const exercises = content.match(/"korean": "[^"]+"/g) || [];
const uniqueNames = new Set();
let duplicates = 0;
const duplicateList = [];

exercises.forEach(match => {
  const name = match.match(/"korean": "([^"]+)"/)[1];
  // Skip descriptions
  if (!name.includes('타겟으로') && !name.includes('효과적인')) {
    if (uniqueNames.has(name)) {
      duplicates++;
      duplicateList.push(name);
    } else {
      uniqueNames.add(name);
    }
  }
});

console.log('✅ Database Analysis Complete:\n');
console.log(`📊 Total unique exercises: ${uniqueNames.size}`);
console.log(`❌ Duplicates remaining: ${duplicates}`);

if (duplicateList.length > 0) {
  console.log('\nDuplicate names found:');
  duplicateList.forEach(name => console.log(`   - ${name}`));
} else {
  console.log('\n🎉 No duplicates found!');
}

// Check for English in Korean names
const englishInKorean = [];
uniqueNames.forEach(name => {
  if (/[A-Za-z]/.test(name) && name !== '리버스 V-스쿼트' && !name.includes('V-바')) {
    englishInKorean.push(name);
  }
});

if (englishInKorean.length > 0) {
  console.log('\n⚠️  Korean names with English characters:');
  englishInKorean.forEach(name => console.log(`   - ${name}`));
}
// Test the database service functionality
console.log('Testing database service categories...\n');

// Simulate the muscle group categories
const categories = ['가슴', '등', '어깨', '이두', '삼두', '하체', '복근', '둔근'];

// Read database file to test filtering
const fs = require('fs');
const path = require('path');
const dbContent = fs.readFileSync(path.join(__dirname, '../src/data/exerciseDatabase.ts'), 'utf8');

// Count exercises per muscle group
console.log('📊 Exercise count per muscle group:\n');
categories.forEach(category => {
  const regex = new RegExp(`"muscleGroup": "${category}"`, 'g');
  const matches = dbContent.match(regex) || [];
  console.log(`${category}: ${matches.length} exercises`);
});

// Test specific exercises that should have thumbnails
console.log('\n🔍 Testing specific exercises:\n');
const testNames = [
  '바벨 벤치 프레스',
  '바벨 스쿼트', 
  '바벨 데드리프트',
  '랫 풀다운',
  '덤벨 컬'
];

testNames.forEach(name => {
  const nameRegex = new RegExp(`"name": "${name}"[^}]*?"imageUrl": "([^"]+)"`, 's');
  const match = dbContent.match(nameRegex);
  
  if (match) {
    console.log(`✅ ${name}`);
    console.log(`   URL: ${match[1]}`);
  } else {
    console.log(`❌ ${name}: Not found or no URL`);
  }
});
const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
let content = fs.readFileSync(dbPath, 'utf8');

console.log('🔧 Fixing broken entries...\n');

// Remove entries with missing name field
// Match objects that have "name": , (empty name)
const brokenEntryRegex = /\{[^{}]*"name":\s*,[\s\S]*?\}(?:,)?/g;

let fixedCount = 0;
content = content.replace(brokenEntryRegex, (match) => {
  console.log('❌ Removing broken entry');
  fixedCount++;
  return '';
});

// Clean up any resulting issues
content = content.replace(/,\s*,/g, ',');
content = content.replace(/\[\s*,/g, '[');
content = content.replace(/,\s*\]/g, ']');
content = content.replace(/\}\s*\n\s*\n\s*\{/g, '},\n  {');

// Count final exercises
const count = (content.match(/"id":\s*"/g) || []).length;
console.log(`\n📊 Fixed ${fixedCount} broken entries`);
console.log(`📊 Final exercise count: ${count}`);

// Update EXERCISE_COUNT
content = content.replace(/export const EXERCISE_COUNT = \d+;/, `export const EXERCISE_COUNT = ${count};`);

fs.writeFileSync(dbPath, content, 'utf8');
console.log('\n✅ Fixed!');
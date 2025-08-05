const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
let content = fs.readFileSync(dbPath, 'utf8');

const finalDuplicates = ['랫 풀다운', '벤치 딥스', '리버스 V-스쿼트'];

console.log('🧹 Removing final 3 duplicates...\n');

for (const name of finalDuplicates) {
  const regex = new RegExp(`\\{[^{}]*"korean":\\s*"${name}"[^{}]*?(?:\\{[^{}]*\\}[^{}]*?)*\\}`, 'gs');
  const matches = content.match(regex);
  
  if (matches && matches.length > 1) {
    console.log(`Removing duplicate: ${name} (found ${matches.length} times)`);
    let isFirst = true;
    content = content.replace(regex, (match) => {
      if (isFirst) {
        isFirst = false;
        return match;
      } else {
        return '';
      }
    });
  }
}

// Clean up
content = content.replace(/,\s*,/g, ',');
content = content.replace(/,\s*\]/g, ']');
content = content.replace(/\}\s*\{/g, '},\n  {');

// Update count
const count = (content.match(/"id":\s*"/g) || []).length;
content = content.replace(/export const EXERCISE_COUNT = \d+;/, `export const EXERCISE_COUNT = ${count};`);

fs.writeFileSync(dbPath, content, 'utf8');
console.log(`\n✅ Final count: ${count}`);
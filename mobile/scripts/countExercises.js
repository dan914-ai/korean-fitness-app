const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
const dbContent = fs.readFileSync(dbPath, 'utf8');

// Count exercise objects
const exerciseMatches = [...dbContent.matchAll(/\{\s*"id":\s*(\d+)/g)];
console.log(`Total exercises: ${exerciseMatches.length}`);

// Check for the specific deleted IDs
const deletedIds = [279, 283, 305, 307, 106, 108];
for (const id of deletedIds) {
  const found = dbContent.includes(`"id": ${id}`);
  console.log(`ID ${id}: ${found ? '❌ STILL EXISTS' : '✅ DELETED'}`);
}
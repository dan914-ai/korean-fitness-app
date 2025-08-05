const fs = require('fs');
const path = require('path');

function fixThumbnailSyntax() {
  console.log('🔧 Fixing thumbnail syntax errors...\n');

  // Read the exercise database file
  const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
  let dbContent = fs.readFileSync(dbPath, 'utf8');

  // Fix missing commas after supabaseGifUrl lines that are followed by supabaseThumbnailUrl
  const fixPattern = /supabaseGifUrl: '[^']+'\s*\n(\s+)supabaseThumbnailUrl:/g;
  
  let fixes = 0;
  dbContent = dbContent.replace(fixPattern, (match, indent) => {
    fixes++;
    return match.replace("'\n", "',\n");
  });

  // Write the updated database back to file
  fs.writeFileSync(dbPath, dbContent, 'utf8');

  console.log(`✅ Fixed ${fixes} missing commas`);
  return fixes;
}

if (require.main === module) {
  try {
    const count = fixThumbnailSyntax();
    console.log(`🎉 Successfully fixed ${count} syntax errors!`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

module.exports = { fixThumbnailSyntax };
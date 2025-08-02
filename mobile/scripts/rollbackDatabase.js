const fs = require('fs');
const path = require('path');

// Find the most recent backup
const dataDir = path.join(__dirname, '../src/data');
const files = fs.readdirSync(dataDir);
const backups = files.filter(f => f.startsWith('exerciseDatabase.backup-'));

if (backups.length === 0) {
  console.error('❌ No backup files found');
  process.exit(1);
}

// Sort by timestamp (newest first)
backups.sort().reverse();
const latestBackup = backups[0];

console.log(`Found backup: ${latestBackup}`);
console.log('Do you want to restore this backup? (yes/no)');

process.stdin.once('data', (data) => {
  const answer = data.toString().trim().toLowerCase();
  
  if (answer === 'yes' || answer === 'y') {
    try {
      const backupPath = path.join(dataDir, latestBackup);
      const databasePath = path.join(dataDir, 'exerciseDatabase.ts');
      
      fs.copyFileSync(backupPath, databasePath);
      console.log('✅ Database restored successfully');
    } catch (error) {
      console.error('❌ Restore failed:', error.message);
    }
  } else {
    console.log('Rollback cancelled');
  }
  
  process.exit(0);
});

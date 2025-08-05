const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  'https://nwpyliujuimufkfjolsj.supabase.co',
  process.env.SUPABASE_ANON_KEY
);

// Files we supposedly deleted
const deletedFiles = [
  'back/close-grip-pull-up.gif',
  'back/scapular-pull-up.gif',
  'calves/donkey-calf-raise.gif',
  'calves/leg-press-calf-raise.gif'
];

async function checkDeletionStatus() {
  console.log('🔍 Checking if deleted files still exist...\n');
  
  for (const filePath of deletedFiles) {
    const [folder, filename] = filePath.split('/');
    
    const { data, error } = await supabase.storage
      .from('exercise-gifs')
      .list(folder, {
        search: filename
      });
    
    if (error) {
      console.log(`❌ Error checking ${filePath}: ${error.message}`);
    } else if (data && data.length > 0) {
      const found = data.find(f => f.name === filename);
      if (found) {
        console.log(`⚠️  ${filePath} STILL EXISTS!`);
        console.log(`    Size: ${found.metadata?.size}`);
      } else {
        console.log(`✅ ${filePath} successfully deleted`);
      }
    } else {
      console.log(`✅ ${filePath} successfully deleted`);
    }
  }
}

checkDeletionStatus();
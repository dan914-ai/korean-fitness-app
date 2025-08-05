const { createClient } = require('@supabase/supabase-js');
const supabase = createClient('https://nwpyliujuimufkfjolsj.supabase.co', process.env.SUPABASE_ANON_KEY);

async function checkRemainingFiles() {
  console.log('🔍 Checking the 2 remaining files...\n');
  
  const files = [
    'hamstrings/mixed_grip_deadlift.gif',
    'pectorals/deck_of_cards_pushups.gif'
  ];
  
  for (const file of files) {
    try {
      const { data, error } = await supabase.storage
        .from('exercise-gifs')
        .download(file);
      
      if (error) {
        console.log(`❌ ${file}: ${error.message}`);
      } else {
        console.log(`✅ ${file}: ${data.size} bytes`);
        if (data.size < 1000) {
          console.log(`⚠️  File is very small (${data.size} bytes) - likely corrupted`);
        }
      }
    } catch (err) {
      console.log(`❌ ${file}: Exception - ${err.message}`);
    }
  }
}

checkRemainingFiles();
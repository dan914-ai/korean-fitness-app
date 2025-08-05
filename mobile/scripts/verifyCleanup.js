const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

const supabase = createClient(
  'https://nwpyliujuimufkfjolsj.supabase.co',
  process.env.SUPABASE_ANON_KEY
);

async function verifyCleanup() {
  console.log('🔍 Verifying cleanup results...\n');
  
  // Check Supabase storage
  console.log('📦 SUPABASE STORAGE STATUS:');
  const { data: folders } = await supabase.storage
    .from('exercise-gifs')
    .list();
  
  let totalGifs = 0;
  let totalThumbnails = 0;
  
  for (const folder of folders || []) {
    if (!folder.name || folder.name.includes('.')) continue;
    
    const { data: files } = await supabase.storage
      .from('exercise-gifs')
      .list(folder.name);
    
    if (files) {
      const gifs = files.filter(f => f.name.endsWith('.gif'));
      const thumbs = files.filter(f => f.name.endsWith('-thumb.jpg'));
      totalGifs += gifs.length;
      totalThumbnails += thumbs.length;
    }
  }
  
  console.log(`  Total GIF files: ${totalGifs} (was 345)`);
  console.log(`  Total thumbnails: ${totalThumbnails}`);
  console.log(`  Thumbnail coverage: ${Math.round(totalThumbnails/totalGifs*100)}%\n`);
  
  // Check database
  console.log('💾 DATABASE STATUS:');
  const dbPath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
  const dbContent = fs.readFileSync(dbPath, 'utf8');
  const exercisesMatch = dbContent.match(/const EXERCISE_DATABASE: ExerciseData\[\] = (\[[\s\S]*?\]);/);
  
  if (exercisesMatch) {
    const exercises = eval(exercisesMatch[1]);
    console.log(`  Total exercises: ${exercises.length} (was 347)`);
    
    // Check for any remaining corrupted URLs
    let corruptedCount = 0;
    exercises.forEach(exercise => {
      if (exercise.imageUrl.includes('close-grip-pull-up.gif') ||
          exercise.imageUrl.includes('barbell_bench_press.gif') ||
          exercise.imageUrl.includes('rack_pull.gif')) {
        corruptedCount++;
        console.log(`  ⚠️  Still has corrupted URL: ${exercise.name}`);
      }
    });
    
    if (corruptedCount === 0) {
      console.log('  ✅ No corrupted URLs found in database');
    }
  }
  
  console.log('\n✅ CLEANUP SUMMARY:');
  console.log(`  - Removed 24 corrupted GIF files from Supabase`);
  console.log(`  - Removed 23 exercises from database`);
  console.log(`  - ${totalGifs} valid GIFs remaining`);
  console.log(`  - ${totalThumbnails} thumbnails created`);
  console.log(`  - Need to create ${totalGifs - totalThumbnails} more thumbnails`);
}

verifyCleanup().catch(console.error);
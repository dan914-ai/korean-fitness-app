const { createClient } = require('@supabase/supabase-js');
const supabase = createClient('https://nwpyliujuimufkfjolsj.supabase.co', process.env.SUPABASE_ANON_KEY);

// The problematic exercises we found
const exercises = [
  { id: 67, name: "컨센트레이션 컬", englishName: "Concentration Curl", 
    gifUrl: "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/concentration-curl.gif" },
  { id: 92, name: "시티드 카프 레이즈", englishName: "Seated Calf Raise", 
    gifUrl: "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/calves/seated-calf-raise.gif" },
  { id: 107, name: "행 클린", englishName: "Hang Clean", 
    gifUrl: "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/compound/hang-clean.gif" },
  { id: 212, name: "클래핑 푸시업", englishName: "Clapping Push Up", 
    gifUrl: "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/clapping-push-up.gif" },
  { id: 218, name: "다이아몬드 푸시업", englishName: "Diamond Pushup", 
    gifUrl: "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/diamond-pushup.gif" },
  { id: 272, name: "고블릿 스쿼트", englishName: "Goblet Squat", 
    gifUrl: "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/goblet-squat.gif" },
  { id: 279, name: "닐링 스쿼트", englishName: "Kneeling Squat", 
    gifUrl: "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/kneeling_squat.gif" },
  { id: 283, name: "레그 익스텐션", englishName: "Leg Extension", 
    gifUrl: "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/leg-extension.gif" },
  { id: 301, name: "스미스 머신 스쿼트", englishName: "Smith Machine Squat", 
    gifUrl: "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/smith-machine-squat.gif" },
  { id: 305, name: "트랩바 데드리프트", englishName: "Trap Bar Deadlift", 
    gifUrl: "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/trap_bar_deadlift.gif" },
  { id: 306, name: "트랩바 데드리프트", englishName: "Trap Bar Deadlift", 
    gifUrl: "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/trap-bar-deadlift.gif" },
  { id: 307, name: "와이드 스탠스 스쿼트", englishName: "Wide Stance Squat", 
    gifUrl: "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/wide_stance_squat.gif" },
  { id: 106, name: "Hang Clean And Jerk", englishName: "Hang Clean And Jerk", 
    gifUrl: "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/compound/hang-clean-and-jerk.gif" },
  { id: 108, name: "Kettlebell Clean And Jerk", englishName: "Kettlebell Clean And Jerk", 
    gifUrl: "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/compound/kettlebell-clean-and-jerk.gif" },
  { id: 299, name: "Smith Machine Squat 1754132897721", englishName: "Smith Machine Squat 1754132897721", 
    gifUrl: "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/smith-machine-squat-1754132897721.gif" }
];

async function checkThumbnails() {
  console.log('🔍 Checking thumbnails for problematic exercises...\n');
  
  const problematicOnes = [];
  const goodOnes = [];
  
  for (let i = 0; i < exercises.length; i++) {
    const exercise = exercises[i];
    console.log(`${i + 1}/${exercises.length} Checking: ${exercise.name} (ID: ${exercise.id})`);
    
    // Extract the file path from the GIF URL
    const gifPath = exercise.gifUrl.split('/exercise-gifs/')[1];
    const thumbnailPath = gifPath.replace('.gif', '-thumb.jpg');
    
    try {
      // Check if GIF exists
      const { data: gifData, error: gifError } = await supabase.storage
        .from('exercise-gifs')
        .download(gifPath);
      
      if (gifError) {
        console.log(`  ❌ GIF missing: ${gifError.message}`);
        problematicOnes.push({
          ...exercise,
          issue: 'GIF missing',
          gifPath,
          thumbnailPath
        });
        continue;
      }
      
      // Check GIF size
      const gifSize = Buffer.isBuffer(gifData) ? gifData.length : (await gifData.arrayBuffer()).byteLength;
      if (gifSize < 1000) {
        console.log(`  ⚠️  GIF corrupted (${gifSize} bytes)`);
        problematicOnes.push({
          ...exercise,
          issue: `GIF corrupted (${gifSize} bytes)`,
          gifPath,
          thumbnailPath
        });
        continue;
      }
      
      // Check if thumbnail exists
      const { data: thumbData, error: thumbError } = await supabase.storage
        .from('exercise-gifs')
        .download(thumbnailPath);
      
      if (thumbError) {
        console.log(`  ❌ Thumbnail missing: ${thumbError.message}`);
        problematicOnes.push({
          ...exercise,
          issue: 'Thumbnail missing',
          gifPath,
          thumbnailPath
        });
        continue;
      }
      
      // Check thumbnail size
      const thumbSize = Buffer.isBuffer(thumbData) ? thumbData.length : (await thumbData.arrayBuffer()).byteLength;
      if (thumbSize < 1000) {
        console.log(`  ⚠️  Thumbnail corrupted (${thumbSize} bytes)`);
        problematicOnes.push({
          ...exercise,
          issue: `Thumbnail corrupted (${thumbSize} bytes)`,
          gifPath,
          thumbnailPath
        });
        continue;
      }
      
      console.log(`  ✅ OK (GIF: ${(gifSize/1024).toFixed(1)}KB, Thumb: ${(thumbSize/1024).toFixed(1)}KB)`);
      goodOnes.push(exercise);
      
    } catch (err) {
      console.log(`  ❌ Exception: ${err.message}`);
      problematicOnes.push({
        ...exercise,
        issue: `Exception: ${err.message}`,
        gifPath,
        thumbnailPath
      });
    }
  }
  
  console.log('\n📊 SUMMARY:');
  console.log(`✅ Good exercises: ${goodOnes.length}`);
  console.log(`❌ Problematic exercises: ${problematicOnes.length}`);
  
  if (problematicOnes.length > 0) {
    console.log('\n🚨 PROBLEMATIC EXERCISES TO DELETE:');
    problematicOnes.forEach((ex, index) => {
      console.log(`${index + 1}. ID ${ex.id}: "${ex.name}" (${ex.englishName})`);
      console.log(`   Issue: ${ex.issue}`);
      console.log(`   GIF: ${ex.gifPath}`);
      console.log(`   Thumbnail: ${ex.thumbnailPath}`);
      console.log();
    });
  }
  
  return problematicOnes;
}

checkThumbnails();
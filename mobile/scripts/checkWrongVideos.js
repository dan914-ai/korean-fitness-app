const { createClient } = require('@supabase/supabase-js');
const supabase = createClient('https://nwpyliujuimufkfjolsj.supabase.co', process.env.SUPABASE_ANON_KEY);

// Exercises that user says have wrong videos
const exercisesToCheck = [
  { id: 67, name: "컨센트레이션 컬", englishName: "Concentration Curl", expectedGif: "concentration-curl.gif" },
  { id: 92, name: "시티드 카프 레이즈", englishName: "Seated Calf Raise", expectedGif: "seated-calf-raise.gif" },
  { id: 212, name: "클래핑 푸시업", englishName: "Clapping Push Up", expectedGif: "clapping-push-up.gif" },
  { id: 218, name: "다이아몬드 푸시업", englishName: "Diamond Pushup", expectedGif: "diamond-pushup.gif" },
  { id: 272, name: "고블릿 스쿼트", englishName: "Goblet Squat", expectedGif: "goblet-squat.gif" },
  { id: 301, name: "스미스 머신 스쿼트", englishName: "Smith Machine Squat", expectedGif: "smith-machine-squat.gif" },
  { id: 306, name: "트랩바 데드리프트", englishName: "Trap Bar Deadlift", expectedGif: "trap-bar-deadlift.gif" }
];

async function downloadAndCheckFirstFrame() {
  console.log('🔍 Checking exercises that might have wrong videos...\n');
  
  const fs = require('fs');
  const sharp = require('sharp');
  
  for (const exercise of exercisesToCheck) {
    console.log(`\n📌 ${exercise.name} (${exercise.englishName}) - ID: ${exercise.id}`);
    
    // Get the actual URL from database
    const path = require('path');
    const dbContent = fs.readFileSync(path.join(__dirname, '../src/data/exerciseDatabase.ts'), 'utf8');
    const exerciseMatch = dbContent.match(new RegExp(`"id": ${exercise.id},[\\s\\S]*?"imageUrl": "([^"]+)"`, 'm'));
    
    if (!exerciseMatch) {
      console.log('  ❌ Not found in database');
      continue;
    }
    
    const imageUrl = exerciseMatch[1];
    const gifPath = imageUrl.split('/exercise-gifs/')[1];
    console.log(`  📁 GIF path: ${gifPath}`);
    console.log(`  🔗 Expected: .../${exercise.expectedGif}`);
    
    // Check if the GIF filename matches what we expect
    const actualFilename = gifPath.split('/').pop();
    const isCorrectName = actualFilename === exercise.expectedGif;
    console.log(`  ${isCorrectName ? '✅' : '❌'} Filename match: ${actualFilename}`);
    
    try {
      // Download the GIF
      const { data: gifData, error } = await supabase.storage
        .from('exercise-gifs')
        .download(gifPath);
      
      if (error) {
        console.log(`  ❌ Download error: ${error.message}`);
        continue;
      }
      
      const buffer = Buffer.isBuffer(gifData) ? gifData : Buffer.from(await gifData.arrayBuffer());
      console.log(`  📊 GIF size: ${(buffer.length / 1024).toFixed(1)} KB`);
      
      // Extract first frame metadata
      try {
        const metadata = await sharp(buffer, { animated: false, pages: 1 }).metadata();
        console.log(`  📐 Dimensions: ${metadata.width}x${metadata.height}`);
        console.log(`  🎨 Format: ${metadata.format}`);
      } catch (err) {
        console.log(`  ⚠️ Cannot analyze: ${err.message}`);
      }
      
    } catch (err) {
      console.log(`  ❌ Error: ${err.message}`);
    }
  }
  
  console.log('\n\n💡 If these exercises show wrong videos, it might be because:');
  console.log('1. The GIF files were uploaded to wrong paths');
  console.log('2. The GIF files contain wrong content');
  console.log('3. The database URLs point to wrong files');
}

downloadAndCheckFirstFrame();
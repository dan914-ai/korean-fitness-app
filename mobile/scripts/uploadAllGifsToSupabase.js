const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

// Supabase configuration
const supabaseUrl = 'https://ayttqsgttuvdhvbvbnsk.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF5dHRxc2d0dHV2ZGh2YnZibnNrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTMxNzI0NzgsImV4cCI6MjA2ODc0ODQ3OH0.qUu0TNp2Q3cGBZjWJQHAype9gBN303G5yGo13CayMDA';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Find all GIF files recursively
function findAllGifs(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      findAllGifs(filePath, fileList);
    } else if (file.endsWith('.gif')) {
      fileList.push(filePath);
    }
  });
  
  return fileList;
}

// Generate English filename from Korean
function generateEnglishFilename(koreanPath) {
  const filename = path.basename(koreanPath);
  
  // Mapping of Korean names to English
  const nameMapping = {
    // Chest
    '덤벨 벤치프레스.gif': 'dumbbell_bench_press.gif',
    '바벨 벤치프레스.gif': 'barbell_bench_press.gif',
    '인클라인 덤벨 벤치프레스.gif': 'incline_dumbbell_bench_press.gif',
    '인클라인 바벨 벤치프레스.gif': 'incline_barbell_bench_press.gif',
    '디클라인 덤벨 벤치프레스.gif': 'decline_dumbbell_bench_press.gif',
    '디클라인 바벨 벤치프레스.gif': 'decline_barbell_bench_press.gif',
    '덤벨 플라이.gif': 'dumbbell_fly.gif',
    '인클라인 덤벨 플라이.gif': 'incline_dumbbell_fly.gif',
    '케이블 플라이.gif': 'cable_fly.gif',
    '케이블 크로스오버.gif': 'cable_crossover.gif',
    '푸시업.gif': 'push_up.gif',
    '딥스.gif': 'dips.gif',
    '머신 체스트 프레스.gif': 'machine_chest_press.gif',
    '스미스 머신 벤치프레스.gif': 'smith_machine_bench_press.gif',
    
    // Back
    '렛 풀 다운.gif': 'lat_pulldown.gif',
    '풀업.gif': 'pull_up.gif',
    '친업.gif': 'chin_up.gif',
    '바벨 로우.gif': 'barbell_row.gif',
    '덤벨 로우.gif': 'dumbbell_row.gif',
    '케이블 로우.gif': 'cable_row.gif',
    '티 바 로우.gif': 't_bar_row.gif',
    '시티드 로우.gif': 'seated_row.gif',
    '데드리프트.gif': 'deadlift.gif',
    '루마니안 데드리프트.gif': 'romanian_deadlift.gif',
    '랙 풀.gif': 'rack_pull.gif',
    '체스트 서포티드 로우.gif': 'chest_supported_row.gif',
    
    // Shoulders
    '덤벨 숄더 프레스.gif': 'dumbbell_shoulder_press.gif',
    '바벨 숄더 프레스.gif': 'barbell_shoulder_press.gif',
    '밀리터리 프레스.gif': 'military_press.gif',
    '사이드 레터럴 레이즈.gif': 'side_lateral_raise.gif',
    '프런트 레이즈.gif': 'front_raise.gif',
    '리어 델트 레이즈.gif': 'rear_delt_raise.gif',
    '덤벨 리어 델트 레이즈.gif': 'dumbbell_rear_delt_raise.gif',
    '업라이트 로우.gif': 'upright_row.gif',
    '아놀드 프레스.gif': 'arnold_press.gif',
    '케이블 레터럴 레이즈.gif': 'cable_lateral_raise.gif',
    '덤벨 슈러그.gif': 'dumbbell_shrug.gif',
    '바벨 슈러그.gif': 'barbell_shrug.gif',
    
    // Arms - Bicep
    '바벨 컬.gif': 'barbell_curl.gif',
    '덤벨 컬.gif': 'dumbbell_curl.gif',
    '해머 컬.gif': 'hammer_curl.gif',
    '프리처 컬.gif': 'preacher_curl.gif',
    '컨센트레이션 컬.gif': 'concentration_curl.gif',
    '케이블 컬.gif': 'cable_curl.gif',
    '이지바 컬.gif': 'ez_bar_curl.gif',
    '덤벨 바이셉 컬.gif': 'dumbbell_bicep_curl.gif',
    '바벨 바이셉 컬.gif': 'barbell_bicep_curl.gif',
    
    // Arms - Tricep
    '트라이셉 익스텐션.gif': 'tricep_extension.gif',
    '오버헤드 트라이셉 익스텐션.gif': 'overhead_tricep_extension.gif',
    '트라이셉 푸시다운.gif': 'tricep_pushdown.gif',
    '덤벨 트라이셉 익스텐션.gif': 'dumbbell_tricep_extension.gif',
    '바벨 트라이셉 익스텐션.gif': 'barbell_tricep_extension.gif',
    '클로즈 그립 벤치 프레스.gif': 'close_grip_bench_press.gif',
    '트라이셉 킥백.gif': 'tricep_kickback.gif',
    '벤치 딥스.gif': 'bench_dips.gif',
    
    // Legs
    '스쿼트.gif': 'squat.gif',
    '프론트 스쿼트.gif': 'front_squat.gif',
    '고블릿 스쿼트.gif': 'goblet_squat.gif',
    '레그 프레스.gif': 'leg_press.gif',
    '레그 익스텐션.gif': 'leg_extension.gif',
    '레그 컬.gif': 'leg_curl.gif',
    '런지.gif': 'lunge.gif',
    '불가리안 스플릿 스쿼트.gif': 'bulgarian_split_squat.gif',
    '스티프 레그 데드리프트.gif': 'stiff_leg_deadlift.gif',
    '카프 레이즈.gif': 'calf_raise.gif',
    '시티드 카프 레이즈.gif': 'seated_calf_raise.gif',
    
    // Add more mappings as needed...
  };
  
  // Check if we have a direct mapping
  if (nameMapping[filename]) {
    return nameMapping[filename];
  }
  
  // If the filename is already in English (contains only ASCII), return as is
  if (/^[\x00-\x7F]+$/.test(filename)) {
    return filename;
  }
  
  // Generate a basic English filename
  // This is a fallback - ideally all files should be in the mapping
  const timestamp = Date.now();
  return `exercise_${timestamp}.gif`;
}

async function uploadAllGifs() {
  try {
    console.log('Finding all GIF files...');
    const gifDir = path.join(__dirname, '../assets/exercise-gifs');
    const allGifs = findAllGifs(gifDir);
    
    console.log(`Found ${allGifs.length} GIF files\n`);
    
    let successCount = 0;
    let skipCount = 0;
    let failCount = 0;
    
    // Check existing files first
    const { data: existingFiles } = await supabase.storage
      .from('exercise-gifs')
      .list('', { limit: 1000 });
    
    const existingNames = existingFiles ? existingFiles.map(f => f.name) : [];
    console.log(`${existingNames.length} files already in bucket\n`);
    
    // Upload each file
    for (let i = 0; i < allGifs.length; i++) {
      const filePath = allGifs[i];
      const englishName = generateEnglishFilename(filePath);
      
      // Skip if already exists
      if (existingNames.includes(englishName)) {
        console.log(`[${i + 1}/${allGifs.length}] Skipping ${englishName} (already exists)`);
        skipCount++;
        continue;
      }
      
      console.log(`[${i + 1}/${allGifs.length}] Uploading ${englishName}...`);
      
      try {
        const fileBuffer = fs.readFileSync(filePath);
        const { data, error } = await supabase.storage
          .from('exercise-gifs')
          .upload(englishName, fileBuffer, {
            contentType: 'image/gif',
            upsert: true
          });
        
        if (error) {
          console.error(`❌ Failed: ${error.message}`);
          failCount++;
        } else {
          console.log(`✅ Success`);
          successCount++;
        }
      } catch (error) {
        console.error(`❌ Error: ${error.message}`);
        failCount++;
      }
      
      // Small delay to avoid rate limits
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    
    console.log('\n=== Upload Complete ===');
    console.log(`✅ Successful: ${successCount}`);
    console.log(`⏭️  Skipped: ${skipCount}`);
    console.log(`❌ Failed: ${failCount}`);
    console.log(`Total processed: ${allGifs.length}`);
    
    if (successCount > 0) {
      console.log('\nSample URLs:');
      console.log(`${supabaseUrl}/storage/v1/object/public/exercise-gifs/dumbbell_bench_press.gif`);
      console.log(`${supabaseUrl}/storage/v1/object/public/exercise-gifs/lat_pulldown.gif`);
      console.log(`${supabaseUrl}/storage/v1/object/public/exercise-gifs/squat.gif`);
    }
    
  } catch (error) {
    console.error('Fatal error:', error);
  }
}

// Add more mappings from the script files
async function loadAllMappings() {
  try {
    // Read mapping data from our summary files if they exist
    const mappingFiles = [
      'upload-list.txt',
      'tricep-supabase-upload-summary.md',
      'bicep-supabase-upload-summary.md',
      'legs-supabase-upload-summary.md',
      // Add more as needed
    ];
    
    // This would parse the files to get proper mappings
    // For now, we'll use the basic mapping above
  } catch (error) {
    console.log('Using default mappings');
  }
}

// Run the upload
uploadAllGifs();
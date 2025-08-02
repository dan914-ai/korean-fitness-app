const fs = require('fs');
const path = require('path');

// Comprehensive mapping of exercise IDs to Korean GIF names
// Add more mappings as needed
const exerciseToGifMapping = {
  // Chest exercises
  'barbell_bench_press': '바벨 벤치프레스.gif',
  'dumbbell_bench_press': '덤벨 벤치프레스.gif',
  'incline_bench_press': '인클라인 벤치 프레스.gif',
  'decline_bench_press': '디클라인 벤치프레스.gif',
  'dips': '딥스.gif',
  'push_ups': '푸시업.gif',
  'cable_crossover': '케이블 크로스오버.gif',
  'chest_fly': '체스트 플라이.gif',
  'dumbbell_fly': '덤벨 체스트 플라이.gif',
  
  // Back exercises
  'deadlift': '데드리프트.gif',
  'lat_pulldown': '랫 풀다운.gif',
  'pull_ups': '풀업.gif',
  'barbell_row': '바벨 로우.gif',
  'dumbbell_row': '덤벨 로우.gif',
  'cable_row': '케이블 로우.gif',
  'seated_cable_row': '시티드 케이블 로우.gif',
  't_bar_row': '티바 로우.gif',
  'face_pull': '페이스 풀.gif',
  
  // Shoulder exercises
  'shoulder_press': '숄더 프레스.gif',
  'military_press': '밀리터리 프레스.gif',
  'dumbbell_shoulder_press': '덤벨 숄더 프레스.gif',
  'lateral_raise': '레터럴 레이즈.gif',
  'front_raise': '프론트 레이즈.gif',
  'rear_delt_fly': '리어 델트 플라이.gif',
  'arnold_press': '아놀드 프레스.gif',
  'upright_row': '업라이트 로우.gif'
};

// Function to update exercises with Korean GIFs
function implementKoreanGifs() {
  const databasePath = path.join(__dirname, '../src/data/exerciseDatabase.ts');
  let databaseContent = fs.readFileSync(databasePath, 'utf-8');
  
  let updatedCount = 0;
  const updates = [];
  
  for (const [exerciseId, koreanGifName] of Object.entries(exerciseToGifMapping)) {
    // Check if exercise exists
    const exercisePattern = new RegExp(`id:\\s*['\"]${exerciseId}['\"]`, 'g');
    
    if (databaseContent.match(exercisePattern)) {
      // Determine which folder the GIF should be in
      let category = 'all';
      if (koreanGifName.includes('체스트') || koreanGifName.includes('벤치') || koreanGifName.includes('딥스')) {
        category = 'chest';
      } else if (koreanGifName.includes('로우') || koreanGifName.includes('풀') || koreanGifName.includes('데드')) {
        category = 'back';
      } else if (koreanGifName.includes('숄더') || koreanGifName.includes('레이즈') || koreanGifName.includes('프레스')) {
        category = 'shoulders';
      }
      
      const gifPath = `./assets/exercise-gifs/${category}/${koreanGifName}`;
      
      // Update the exercise
      const updatePattern = new RegExp(
        `(id:\\s*['\"]${exerciseId}['\""][\\s\\S]*?media:\\s*{[\\s\\S]*?gifUrl:\\s*)['\""][^'\"]*['\"]`,
        'g'
      );
      
      const beforeUpdate = databaseContent;
      databaseContent = databaseContent.replace(updatePattern, (match, prefix) => {
        return prefix + `'${gifPath}'`;
      });
      
      if (beforeUpdate !== databaseContent) {
        updatedCount++;
        updates.push({ exerciseId, gifPath });
      }
    }
  }
  
  // Save updated database
  fs.writeFileSync(databasePath, databaseContent);
  
  console.log(`Updated ${updatedCount} exercises with Korean GIFs`);
  console.log('\nUpdated exercises:');
  updates.forEach(u => {
    console.log(`  ${u.exerciseId} -> ${u.gifPath}`);
  });
}

// Run the implementation
implementKoreanGifs();

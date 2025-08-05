const fs = require('fs');

// Comprehensive Korean translations for all exercises
const koreanTranslations = {
  // Abdominals
  'Alternate Heel Touches': '얼터네이트 힐 터치',
  'Body Saw Plank': '바디 소 플랭크',
  'Captains Chair Leg Raise': '캡틴스 체어 레그 레이즈',
  'Knee Touch Crunch': '니 터치 크런치',
  'Tuck Crunch': '턱 크런치',
  
  // Back
  'Assisted Pull Ups': '어시스트 풀업',
  'Band Pull Apart': '밴드 풀 어파트',
  'Band Pull Aparts': '밴드 풀 어파트',
  'Banded Face Pull': '밴드 페이스 풀',
  'Barbell Pendlay Row': '바벨 펜들레이 로우',
  'Barbell Pullover': '바벨 풀오버',
  'Behind Neck Pulldown': '비하인드 넥 풀다운',
  'Bent Over Dumbbell Row': '벤트오버 덤벨 로우',
  'Cable Face Pull': '케이블 페이스 풀',
  'Cable Lat Pulldown': '케이블 랫 풀다운',
  'Cable Pulldown': '케이블 풀다운',
  'Cable Rear Delt Row': '케이블 리어 델트 로우',
  'Cable Row': '케이블 로우',
  'Chest Supported Barbell Row': '체스트 서포티드 바벨 로우',
  'Chest Supported Dumbbell Row': '체스트 서포티드 덤벨 로우',
  'Chin Up': '친업',
  'Close Grip Lat Pulldown': '클로즈 그립 랫 풀다운',
  'Close Grip Pull Up': '클로즈 그립 풀업',
  'Dead Hang': '데드 행',
  'Deficit Reverse Lunge': '디피싯 리버스 런지',
  'Dumbbell Row': '덤벨 로우',
  'Dumbbell Shrug': '덤벨 슈러그',
  'Face Pull': '페이스 풀',
  'Good Morning': '굿모닝',
  'Inverted Row': '인버티드 로우',
  'Kipping Pull Up': '키핑 풀업',
  'Lat Pulldown': '랫 풀다운',
  'Low Cable Row': '로우 케이블 로우',
  'Machine Row': '머신 로우',
  'Meadows Row': '메도우스 로우',
  'Negative Pull Up': '네거티브 풀업',
  'Neutral Grip Lat Pulldown': '뉴트럴 그립 랫 풀다운',
  'Neutral Grip Pull Up': '뉴트럴 그립 풀업',
  'One Arm Cable Row': '원암 케이블 로우',
  'One Arm Dumbbell Row': '원암 덤벨 로우',
  'Prone Y Raises': '프론 Y 레이즈',
  'Pull Up': '풀업',
  'Rack Pull': '랙 풀',
  'Ring Muscle Up': '링 머슬업',
  'Scapular Pull Up': '스캐풀러 풀업',
  'Seated Cable Row': '시티드 케이블 로우',
  'Single Arm Landmine Row': '싱글 암 랜드마인 로우',
  'Standing Straight Arm Lat Pulldown': '스탠딩 스트레이트 암 랫 풀다운',
  'Straight Arm Pulldown': '스트레이트 암 풀다운',
  'T Bar Row': 'T바 로우',
  'Underhand Barbell Row': '언더핸드 바벨 로우',
  'Underhand Cable Row': '언더핸드 케이블 로우',
  'Weighted Pull Up': '웨이티드 풀업',
  'Wide Grip Lat Pulldown': '와이드 그립 랫 풀다운',
  'Wide Grip Row': '와이드 그립 로우',
  'Yates Row': '예이츠 로우',
  
  // Biceps
  'Barbell Bicep Curl': '바벨 컬',
  'Barbell Cheat Curl': '바벨 치트 컬',
  'Cable Bicep Curl': '케이블 바이셉 컬',
  'Cable Drag Curl': '케이블 드래그 컬',
  'Cable Hammer Curl': '케이블 해머 컬',
  'Cable Preacher Curl': '케이블 프리처 컬',
  'Concentration Curl': '컨센트레이션 컬',
  'Crossbody Hammer Curl': '크로스바디 해머 컬',
  'Dumbbell Bicep Curl': '덤벨 컬',
  'Dumbbell Hammer Curl': '덤벨 해머 컬',
  'Ez Bar Bicep Curl': 'EZ바 바이셉 컬',
  'Ez Bar Preacher Curl': 'EZ바 프리처 컬',
  'Hammer Curl': '해머 컬',
  'Hammer Curls': '해머 컬',
  'High Pulley Cable Curl': '하이 풀리 케이블 컬',
  'Incline Dumbbell Curl': '인클라인 덤벨 컬',
  'Incline Hammer Curls': '인클라인 해머 컬',
  'Inner Biceps Curl': '이너 바이셉 컬',
  'Machine Bicep Curl': '머신 바이셉 컬',
  'One Arm Cable Curl': '원암 케이블 컬',
  'One Arm Chin Up': '원암 친업',
  'One Arm Dumbbell Preacher Curl': '원암 덤벨 프리처 컬',
  'Preacher Curl': '프리처 컬',
  'Preacher Curls': '프리처 컬',
  'Reverse Grip Barbell Curl': '리버스 그립 바벨 컬',
  'Spider Curl': '스파이더 컬',
  'Wide Grip Barbell Curl': '와이드 그립 바벨 컬',
  'Zottman Curl': '조트만 컬',
  
  // Calves
  'Barbell Calf Raise': '바벨 카프 레이즈',
  'Calf Press': '카프 프레스',
  'Calf Raise': '카프 레이즈',
  'Donkey Calf Raise': '동키 카프 레이즈',
  'Leg Press Calf Raise': '레그 프레스 카프 레이즈',
  'Seated Calf Raise': '시티드 카프 레이즈',
  'Single Leg Calf Raise': '싱글 레그 카프 레이즈',
  'Smith Machine Calf Raise': '스미스 머신 카프 레이즈',
  
  // Cardio
  'Burpees': '버피',
  'Jumping Jacks': '점핑 잭',
  'Mountain Climbers': '마운틴 클라이머',
  'Running': '러닝',
  'Stationary Bike': '스테이셔너리 바이크',
  
  // Compound
  'Clean And Press': '클린 앤 프레스',
  'Crossfit Cluster': '크로스핏 클러스터',
  'Dumbbell Devils Press': '덤벨 데빌스 프레스',
  'Dumbbell Push Jerk': '덤벨 푸시 저크',
  'Hang Clean': '행 클린',
  'Kettlebell Squat Clean': '케틀벨 스쿼트 클린',
  'Muscle Up': '머슬업',
  'Power Clean': '파워 클린',
  'Push Jerk': '푸시 저크',
  'Snatch': '스내치',
  'Thrusters': '스러스터',
  'Tire Flip': '타이어 플립',
  'Weighted Muscle Up': '웨이티드 머슬업',
  
  // Deltoids (Shoulders)
  'Arnold Press': '아놀드 프레스',
  'Band Lateral Raise': '밴드 래터럴 레이즈',
  'Barbell Front Raise': '바벨 프론트 레이즈',
  'Barbell Push Press': '바벨 푸시 프레스',
  'Barbell Rear Delt Row': '바벨 리어 델트 로우',
  'Barbell Shoulder Press': '바벨 숄더 프레스',
  'Barbell Shrug': '바벨 슈러그',
  'Barbell Upright Row': '바벨 업라이트 로우',
  'Cable Front Raise': '케이블 프론트 레이즈',
  'Cable Lateral Raise': '케이블 래터럴 레이즈',
  'Cable Rear Delt Fly': '케이블 리어 델트 플라이',
  'Dumbbell Face Pull': '덤벨 페이스 풀',
  'Dumbbell Front Raise': '덤벨 프론트 레이즈',
  'Dumbbell Lateral Raise': '덤벨 래터럴 레이즈',
  'Dumbbell Push Press': '덤벨 푸시 프레스',
  'Dumbbell Rear Delt Fly': '덤벨 리어 델트 플라이',
  'Dumbbell Shoulder Press': '덤벨 숄더 프레스',
  'Handstand Push Up': '핸드스탠드 푸시업',
  'Kettlebell Upright Row': '케틀벨 업라이트 로우',
  'Landmine Press': '랜드마인 프레스',
  'Machine Rear Delt Fly': '머신 리어 델트 플라이',
  'Machine Shoulder Press': '머신 숄더 프레스',
  'Military Press': '밀리터리 프레스',
  'Overhead Press': '오버헤드 프레스',
  'Pike Push Up': '파이크 푸시업',
  'Rear Delt Fly': '리어 델트 플라이',
  'Reverse Fly': '리버스 플라이',
  'Seated Dumbbell Press': '시티드 덤벨 프레스',
  'Seated Rear Delt Fly': '시티드 리어 델트 플라이',
  'Shoulder Push Up': '숄더 푸시업',
  'Single Arm Cable Lateral Raises': '싱글 암 케이블 래터럴 레이즈',
  'Smith Machine Shoulder Press': '스미스 머신 숄더 프레스',
  'Standing Dumbbell Press': '스탠딩 덤벨 프레스',
  'Upright Row': '업라이트 로우',
  
  // Forearms
  'Barbell Reverse Wrist Curl': '바벨 리버스 리스트 컬',
  'Barbell Wrist Curl': '바벨 리스트 컬',
  'Behind Back Barbell Wrist Curl': '비하인드 백 바벨 리스트 컬',
  'Dumbbell Wrist Curl': '덤벨 리스트 컬',
  'Farmers Walk': '파머스 워크',
  'Forearm Push Up': '포암 푸시업',
  'Hercules Hold': '헤라클레스 홀드',
  'Reverse Curl': '리버스 컬',
  
  // Glutes
  'Banded Hip Thrust': '밴드 힙 스러스트',
  'Barbell Hip Thrust': '바벨 힙 스러스트',
  'Cable Pull Through': '케이블 풀 스루',
  'Cossack Squat': '코사크 스쿼트',
  'Curtsy Lunge': '커트시 런지',
  'Dumbbell Glute Bridge': '덤벨 글루트 브릿지',
  'Dumbbell Hip Thrust': '덤벨 힙 스러스트',
  'Elevated Glute Bridge': '엘리베이티드 글루트 브릿지',
  'Frog Hip Thrust': '프로그 힙 스러스트',
  'Glute Bridge': '글루트 브릿지',
  'Glute Ham Raise': '글루트 햄 레이즈',
  'Hip Thrust': '힙 스러스트',
  'Kickbacks': '킥백',
  'Nordic Curl': '노르딕 컬',
  'Resistance Band Glute Bridge': '레지스턴스 밴드 글루트 브릿지',
  'Single Leg Glute Bridge': '싱글 레그 글루트 브릿지',
  'Single Leg Hip Thrust': '싱글 레그 힙 스러스트',
  
  // Hamstrings
  'Barbell Deadlift': '바벨 데드리프트',
  'Block Pull Deadlift': '블록 풀 데드리프트',
  'Deadlift': '데드리프트',
  'Deficit Deadlift': '디피싯 데드리프트',
  'Dumbbell Stiff Leg Deadlift': '덤벨 스티프 레그 데드리프트',
  'Dumbbell Sumo Deadlift': '덤벨 스모 데드리프트',
  'Good Mornings': '굿모닝',
  'Hamstring Curl': '햄스트링 컬',
  'Kettlebell Deadlift': '케틀벨 데드리프트',
  'Kettlebell Sumo Deadlift': '케틀벨 스모 데드리프트',
  'Landmine Deadlift': '랜드마인 데드리프트',
  'Leg Curl': '레그 컬',
  'Lying Leg Curl': '라잉 레그 컬',
  'Mixed Grip Deadlift': '믹스드 그립 데드리프트',
  'Nordic Hamstring Curl': '노르딕 햄스트링 컬',
  'Pause Deadlift': '일시정지 데드리프트',
  'Romanian Deadlift': '루마니안 데드리프트',
  'Seated Leg Curl': '시티드 레그 컬',
  'Stiff Leg Deadlift': '스티프 레그 데드리프트',
  'Straight Leg Deadlift': '스트레이트 레그 데드리프트',
  'Suitcase Deadlift': '수트케이스 데드리프트',
  'Sumo Deadlift': '스모 데드리프트',
  
  // Pectorals (Chest)
  'Assisted Push Up': '어시스트 푸시업',
  'Barbell Bench Press': '바벨 벤치 프레스',
  'Barbell Decline Bench Press': '바벨 디클라인 벤치 프레스',
  'Board Bench Press': '보드 벤치 프레스',
  'Cable Chest Fly': '케이블 체스트 플라이',
  'Cable Crossover': '케이블 크로스오버',
  'Cable Fly': '케이블 플라이',
  'Cable Press': '케이블 프레스',
  'Chest Press Machine': '체스트 프레스 머신',
  'Clapping Push Up': '클래핑 푸시업',
  'Close Grip Bench Press': '클로즈 그립 벤치 프레스',
  'Cobra Push Up': '코브라 푸시업',
  'Deck Of Cards Pushups': '덱 오브 카드 푸시업',
  'Deficit Push Ups': '디피싯 푸시업',
  'Diamond Pushup': '다이아몬드 푸시업',
  'Dips': '딥스',
  'Dive Bomber Push Ups': '다이브 봄버 푸시업',
  'Dumbbell Bench Press': '덤벨 벤치 프레스',
  'Dumbbell Close Grip Press': '덤벨 클로즈 그립 프레스',
  'Dumbbell Decline Bench Press': '덤벨 디클라인 벤치 프레스',
  'Dumbbell Fly': '덤벨 플라이',
  'Dumbbell Pullover': '덤벨 풀오버',
  'Finger Pushups': '핑거 푸시업',
  'Floor Press': '플로어 프레스',
  'Hex Press': '헥스 프레스',
  'Incline Barbell Bench Press': '인클라인 바벨 벤치 프레스',
  'Incline Cable Fly': '인클라인 케이블 플라이',
  'Incline Dumbbell Bench Press': '인클라인 덤벨 벤치 프레스',
  'Incline Dumbbell Fly': '인클라인 덤벨 플라이',
  'Incline Push Up': '인클라인 푸시업',
  'Knee Push Up': '니 푸시업',
  'Knuckle Pushups': '너클 푸시업',
  'Machine Chest Press': '머신 체스트 프레스',
  'Machine Fly': '머신 플라이',
  'Negative Push Up': '네거티브 푸시업',
  'Parallel Bar Dips': '패러렐 바 딥스',
  'Pec Deck': '펙 덱',
  'Pin Press': '핀 프레스',
  'Plyometric Push Up': '플라이오메트릭 푸시업',
  'Push Up': '푸시업',
  'Push Ups With Rotation': '로테이션 푸시업',
  'Resistance Band Push Up': '레지스턴스 밴드 푸시업',
  'Smith Machine Bench Press': '스미스 머신 벤치 프레스',
  'Sphinx Push Up': '스핑크스 푸시업',
  'Suicide Grip Bench Press': '수이사이드 그립 벤치 프레스',
  'Svend Press': '스벤드 프레스',
  'Tempo Bench Press': '템포 벤치 프레스',
  'Weighted Push Up': '웨이티드 푸시업',
  'Wide Grip Bench Press': '와이드 그립 벤치 프레스',
  'Wrist Push Up': '리스트 푸시업',
  
  // Quadriceps
  'Anderson Squat': '앤더슨 스쿼트',
  'Barbell Squat': '바벨 스쿼트',
  'Barbell Sumo Squat': '바벨 스모 스쿼트',
  'Box Squat': '박스 스쿼트',
  'Bulgarian Split Squat': '불가리안 스플릿 스쿼트',
  'Duck Walk': '덕 워크',
  'Dumbbell Front Squat': '덤벨 프론트 스쿼트',
  'Dumbbell Hack Squat': '덤벨 핵 스쿼트',
  'Dumbbell Squat': '덤벨 스쿼트',
  'Dumbbell Sumo Squat': '덤벨 스모 스쿼트',
  'Frog Squat': '프로그 스쿼트',
  'Front Squat': '프론트 스쿼트',
  'Goblet Squat': '고블릿 스쿼트',
  'Hack Squat': '핵 스쿼트',
  'Half Knee Bends': '하프 니 벤드',
  'High Bar Squat': '하이바 스쿼트',
  'Jump Squat': '점프 스쿼트',
  'Kneeling Squat': '닐링 스쿼트',
  'Landmine Squat': '랜드마인 스쿼트',
  'Leg Extension': '레그 익스텐션',
  'Leg Press': '레그 프레스',
  'Low Bar Squat': '로우바 스쿼트',
  'Lunge': '런지',
  'Lunges': '런지',
  'Negative Squat': '네거티브 스쿼트',
  'Overhead Squat': '오버헤드 스쿼트',
  'Pistol Squat': '피스톨 스쿼트',
  'Resistance Band Lunge': '레지스턴스 밴드 런지',
  'Reverse Squat': '리버스 스쿼트',
  'Seated Knee Extension': '시티드 니 익스텐션',
  'Shrimp Squat': '쉬림프 스쿼트',
  'Sissy Squat': '시시 스쿼트',
  'Sled Push': '슬레드 푸시',
  'Smith Machine Squat': '스미스 머신 스쿼트',
  'Split Squat': '스플릿 스쿼트',
  'Squat': '스쿼트',
  'Step Ups': '스텝 업',
  'Tempo Squat': '템포 스쿼트',
  'Tempo Squats': '템포 스쿼트',
  'Trap Bar Deadlift': '트랩바 데드리프트',
  'Wall Sit': '월 싯',
  'Wide Stance Squat': '와이드 스탠스 스쿼트',
  'Zercher Squat': '저처 스쿼트',
  
  // Traps
  'Barbell High Pull': '바벨 하이 풀',
  'Cable Shrug': '케이블 슈러그',
  'Dumbbell High Pull': '덤벨 하이 풀',
  'Face Pulls': '페이스 풀',
  'Farmers Carry': '파머스 캐리',
  'Kirk Shrug': '커크 슈러그',
  'Overhead Barbell Shrug': '오버헤드 바벨 슈러그',
  'Power Shrug': '파워 슈러그',
  'Rack Pulls': '랙 풀',
  'Shrug': '슈러그',
  'Snatch Grip Shrug': '스내치 그립 슈러그',
  'Trap Bar Shrug': '트랩바 슈러그',
  
  // Triceps
  'Barbell Tricep Extension': '바벨 트라이셉 익스텐션',
  'Cable Kickback': '케이블 킥백',
  'Cable Pushdown': '케이블 푸시다운',
  'Cable Tricep Extension': '케이블 트라이셉 익스텐션',
  'Close Grip Pin Press': '클로즈 그립 핀 프레스',
  'Diamond Push Up': '다이아몬드 푸시업',
  'Dumbbell Kickback': '덤벨 킥백',
  'Dumbbell Tricep Extension': '덤벨 트라이셉 익스텐션',
  'Dumbbell Tricep Kickback': '덤벨 트라이셉 킥백',
  'French Press': '프렌치 프레스',
  'Jm Press': 'JM 프레스',
  'Lying Tricep Extension': '라잉 트라이셉 익스텐션',
  'Machine Dip': '머신 딥',
  'Machine Tricep Extension': '머신 트라이셉 익스텐션',
  'One Arm Cable Pushdown': '원암 케이블 푸시다운',
  'One Arm Overhead Cable Extension': '원암 오버헤드 케이블 익스텐션',
  'Overhead Cable Extension': '오버헤드 케이블 익스텐션',
  'Overhead Tricep Extension': '오버헤드 트라이셉 익스텐션',
  'Overhead Tricep Stretch': '오버헤드 트라이셉 스트레치',
  'Parallel Dips': '패러렐 딥스',
  'Reverse Grip Pushdown': '리버스 그립 푸시다운',
  'Rope Pushdown': '로프 푸시다운',
  'Seated Tricep Press': '시티드 트라이셉 프레스',
  'Tricep Overhead Extension': '트라이셉 오버헤드 익스텐션',
  'Triceps Pushdown': '트라이셉스 푸시다운',
  'Underhand Tricep Pushdown': '언더핸드 트라이셉 푸시다운'
};

function updateKoreanNames() {
  console.log('📝 UPDATING KOREAN TRANSLATIONS\n');
  console.log('=================================\n');

  try {
    // Read current database
    const dbContent = fs.readFileSync('src/data/exerciseDatabase.ts', 'utf8');
    
    // Count translations
    let translatedCount = 0;
    let untranslatedCount = 0;
    
    // Replace English names with Korean names
    let updatedContent = dbContent;
    
    Object.entries(koreanTranslations).forEach(([english, korean]) => {
      const regex = new RegExp(`"name": "${english}"`, 'g');
      const matches = updatedContent.match(regex);
      
      if (matches) {
        updatedContent = updatedContent.replace(regex, `"name": "${korean}"`);
        translatedCount += matches.length;
        console.log(`✅ ${english} → ${korean} (${matches.length} occurrences)`);
      }
    });
    
    // Count remaining English names
    const nameMatches = updatedContent.match(/"name": "[A-Za-z][^"]+"/g) || [];
    untranslatedCount = nameMatches.filter(match => {
      const name = match.match(/"name": "([^"]+)"/)[1];
      return !Object.values(koreanTranslations).includes(name) && 
             !/[\u3131-\uD79D]/.test(name); // Not already Korean
    }).length;
    
    // Write updated database
    fs.writeFileSync('src/data/exerciseDatabase.ts', updatedContent);
    
    console.log('\n📊 TRANSLATION SUMMARY:');
    console.log(`   - Translated: ${translatedCount} exercise names`);
    console.log(`   - Remaining English: ${untranslatedCount} names`);
    console.log('\n✅ Database updated successfully!');
    
  } catch (error) {
    console.error('Error:', error);
  }
}

// Run the update
updateKoreanNames();
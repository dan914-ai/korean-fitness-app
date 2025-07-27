// Comprehensive Exercise Database with Korean Translations
// Data extracted from InspireUSA Foundation website

export interface ExerciseData {
  id: string;
  name: {
    english: string;
    korean: string;
    romanization: string; // for pronunciation
  };
  description: {
    english: string;
    korean: string;
  };
  targetMuscles: {
    primary: string[];
    secondary: string[];
    stabilizers?: string[];
  };
  equipment: string[];
  category: 'compound' | 'isolation';
  bodyParts: string[]; // for categorization
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  instructions: {
    english: string[];
    korean: string[];
  };
  sets: {
    recommended: string;
    beginner: string;
    intermediate: string;
    advanced: string;
  };
  reps: {
    recommended: string;
    beginner: string;
    intermediate: string;
    advanced: string;
  };
  media: {
    gifUrl?: string; // Original GIF URL
    supabaseGifUrl?: string; // Supabase hosted GIF
    thumbnailUrl?: string; // Screenshot for list view
    supabaseThumbnailUrl?: string; // Supabase hosted thumbnail
  };
  tags: string[]; // for search and filtering
  tips: {
    english: string[];
    korean: string[];
  };
  commonMistakes: {
    english: string[];
    korean: string[];
  };
  alternatives: string[]; // IDs of alternative exercises
}

// Korean muscle group translations
export const MUSCLE_GROUPS_KR = {
  // Back muscles
  'latissimus dorsi': '광배근',
  'trapezius': '승모근',
  'rhomboids': '능형근',
  'teres major': '대원근',
  'teres minor': '소원근',
  'infraspinatus': '극하근',
  'erector spinae': '척주기립근',
  
  // Chest muscles
  'pectoralis major': '대흉근',
  'pectoralis minor': '소흉근',
  
  // Shoulder muscles
  'anterior deltoid': '전면 삼각근',
  'posterior deltoid': '후면 삼각근',
  'lateral deltoid': '측면 삼각근',
  'deltoids': '삼각근',
  
  // Arm muscles
  'biceps brachii': '상완이두근',
  'triceps brachii': '상완삼두근',
  'brachialis': '상완근',
  'brachioradialis': '완요골근',
  'forearms': '전완근',
  
  // Leg muscles
  'quadriceps': '대퇴사두근',
  'hamstrings': '햄스트링',
  'gluteus maximus': '대둔근',
  'calves': '종아리근',
  'rectus femoris': '대퇴직근',
  'vastus lateralis': '외측광근',
  'vastus medialis': '내측광근',
  
  // Core muscles
  'abdominals': '복근',
  'core': '코어',
  'obliques': '복사근'
};

// Equipment translations
export const EQUIPMENT_KR = {
  'cable machine': '케이블 머신',
  'lat pulldown machine': '랫 풀다운 머신',
  'barbell': '바벨',
  'dumbbell': '덤벨',
  'pull up bar': '풀업 바',
  'exercise bench': '운동 벤치',
  'weight plates': '중량 플레이트',
  'rope attachment': '로프 어탯치먼트',
  'v-grip handle': 'V그립 핸들',
  'neutral grip handle': '뉴트럴 그립 핸들',
  'straight bar': '스트레이트 바',
  'single hand attachment': '싱글 핸드 어탯치먼트',
  'leg extension machine': '레그 익스텐션 머신',
  'hyperextension machine': '하이퍼익스텐션 머신'
};

// Body parts for categorization
export const BODY_PARTS_KR = {
  'back': '등',
  'chest': '가슴',
  'shoulders': '어깨',
  'arms': '팔',
  'biceps': '이두',
  'triceps': '삼두',
  'legs': '다리',
  'quadriceps': '허벅지 앞',
  'hamstrings': '허벅지 뒤',
  'glutes': '둔부',
  'calves': '종아리',
  'core': '코어',
  'abs': '복근'
};

// Exercise database with extracted data
export const EXERCISE_DATABASE: ExerciseData[] = [
  {
    id: 'cable-crossover',
    name: {
      english: 'Cable Crossover',
      korean: '케이블 크로스오버',
      romanization: 'keibeul keuroseuobeo'
    },
    description: {
      english: 'An isolation exercise primarily involving arm adduction as its principal biomechanical action',
      korean: '팔 내전을 주요 움직임으로 하는 가슴 고립 운동'
    },
    targetMuscles: {
      primary: ['대흉근', '소흉근'],
      secondary: ['전면 삼각근'],
      stabilizers: ['코어']
    },
    equipment: ['케이블 머신', '케이블 핸들'],
    category: 'isolation',
    bodyParts: ['가슴', '어깨'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Set cable pulleys just above shoulder height',
        'Stand between cable towers',
        'Grip a handle in each hand',
        'Feet in staggered position',
        'Spread arms out to sides with slight elbow bend',
        'Lean trunk forward 5-15 degrees',
        'Squeeze pectoral muscles',
        'Draw arms towards chest',
        'Cross one wrist over the other at top of movement',
        'Slowly return to starting position'
      ],
      korean: [
        '케이블 풀리를 어깨 높이보다 약간 높게 설정',
        '케이블 타워 사이에 서기',
        '양손에 핸들 잡기',
        '발을 앞뒤로 벌려 안정적인 자세 취하기',
        '팔꿈치를 약간 구부린 채로 팔을 옆으로 벌리기',
        '상체를 5-15도 앞으로 기울이기',
        '가슴근육에 힘주기',
        '팔을 가슴 쪽으로 모으기',
        '동작 끝에서 손목이 교차되도록 하기',
        '천천히 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '2-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '8-16회',
      beginner: '8-12회',
      intermediate: '10-14회',
      advanced: '12-16회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2024/02/cable-standing-crossover.gif'
    },
    tags: ['가슴', '케이블', '고립운동', '초급자'],
    tips: {
      english: [
        'Best used as an accessory movement with light to moderate weight',
        'Focus on squeezing chest muscles at the peak contraction',
        'Keep slight bend in elbows throughout movement'
      ],
      korean: [
        '가벼운 중량으로 보조운동으로 사용하는 것이 좋음',
        '수축 정점에서 가슴근육을 강하게 조이는 것에 집중',
        '동작 전체에서 팔꿈치를 약간 구부린 상태 유지'
      ]
    },
    commonMistakes: {
      english: [
        'Using too heavy weight',
        'Allowing arms to drift too far back',
        'Not controlling the negative portion'
      ],
      korean: [
        '너무 무거운 중량 사용',
        '팔이 너무 뒤로 가는 것',
        '내려가는 동작을 제어하지 않음'
      ]
    },
    alternatives: ['cable-fly', 'dumbbell-fly', 'push-ups']
  },

  {
    id: 'close-grip-lat-pulldown',
    name: {
      english: 'Close Grip Lat Pulldown',
      korean: '클로즈 그립 랫 풀다운',
      romanization: 'keullojeu geurip raet puldaun'
    },
    description: {
      english: 'A multi-joint compound movement that targets the entirety of the back alongside portions of the shoulders and arms',
      korean: '등 전체와 어깨, 팔 일부를 타겟으로 하는 복합 관절 운동'
    },
    targetMuscles: {
      primary: ['광배근', '능형근', '대원근', '승모근'],
      secondary: ['후면 삼각근', '상완이두근', '상완근', '완요골근'],
      stabilizers: ['전완근', '척주기립근', '삼각근']
    },
    equipment: ['랫 풀다운 머신', '스트레이트 바'],
    category: 'compound',
    bodyParts: ['등', '팔', '어깨'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Sit in lat pulldown machine',
        'Grip bar with hands shoulder-width apart',
        'Start with arms fully extended overhead',
        'Pull bar down to below chin level',
        'Draw elbows towards sides of torso',
        'Slowly return to starting position'
      ],
      korean: [
        '랫 풀다운 머신에 앉기',
        '어깨 너비로 바를 잡기',
        '팔을 머리 위로 완전히 펴고 시작',
        '바를 턱 아래까지 당기기',
        '팔꿈치를 몸통 옆으로 당기기',
        '천천히 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '6-15회',
      beginner: '8-12회',
      intermediate: '6-10회',
      advanced: '6-8회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/06/close-grip-lat-pulldown-standard-bar-attachment.gif'
    },
    tags: ['등', '랫풀다운', '복합운동', '초급자', '머신'],
    tips: {
      english: [
        'Focus on pulling with your back, not your arms',
        'Squeeze shoulder blades together at the bottom',
        'Keep chest up and core engaged'
      ],
      korean: [
        '팔이 아닌 등으로 당기는 것에 집중',
        '동작 끝에서 견갑골을 모으기',
        '가슴을 펴고 코어에 힘주기'
      ]
    },
    commonMistakes: {
      english: [
        'Pulling bar behind neck',
        'Using momentum instead of controlled movement',
        'Not achieving full range of motion'
      ],
      korean: [
        '바를 목 뒤로 당기는 것',
        '통제된 움직임 대신 반동 사용',
        '충분한 가동범위 확보하지 않음'
      ]
    },
    alternatives: ['wide-grip-lat-pulldown', 'neutral-grip-lat-pulldown', 'pull-ups']
  },

  {
    id: 'neutral-grip-lat-pulldown',
    name: {
      english: 'Neutral Grip Lat Pulldown',
      korean: '뉴트럴 그립 랫 풀다운',
      romanization: 'nyuteureal geurip raet puldaun'
    },
    description: {
      english: 'A machine-based compound resistance exercise involving significant elbow flexion and scapular retraction',
      korean: '팔꿈치 굽힘과 견갑골 수축을 포함하는 머신 기반 복합 저항 운동'
    },
    targetMuscles: {
      primary: ['광배근', '승모근'],
      secondary: ['능형근', '극하근', '소원근', '대원근', '상완근', '완요골근', '상완이두근'],
      stabilizers: ['후면 삼각근', '대흉근', '팔꿈치 굽힘근']
    },
    equipment: ['케이블 머신', 'V바', '클로즈 그립 평행바', 'D핸들'],
    category: 'compound',
    bodyParts: ['등', '팔'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Select neutral grip attachment',
        'Sit securely beneath machine pads',
        'Lean torso slightly backward',
        'Pull handle down to chin level',
        'Squeeze shoulder blades',
        'Slowly return to starting position'
      ],
      korean: [
        '뉴트럴 그립 어태치먼트 선택',
        '머신 패드 아래 안전하게 앉기',
        '상체를 약간 뒤로 기울이기',
        '핸들을 턱 높이까지 당기기',
        '견갑골 조이기',
        '천천히 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '3-5세트'
    },
    reps: {
      recommended: '8-16회',
      beginner: '10-15회',
      intermediate: '8-12회',
      advanced: '6-10회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/11/cable-neutral-grip-lat-pulldown.gif'
    },
    tags: ['등', '랫풀다운', '뉴트럴그립', '복합운동', '머신'],
    tips: {
      english: [
        'Emphasizes mid-back muscles more than wide grip',
        'Good for those with shoulder mobility issues',
        'Keep wrists straight throughout movement'
      ],
      korean: [
        '와이드 그립보다 중간 등근육에 더 집중',
        '어깨 가동성 문제가 있는 사람에게 좋음',
        '동작 전체에서 손목을 곧게 유지'
      ]
    },
    commonMistakes: {
      english: [
        'Leaning too far back',
        'Not squeezing shoulder blades',
        'Using arms instead of back muscles'
      ],
      korean: [
        '너무 많이 뒤로 기울이기',
        '견갑골을 조이지 않음',
        '등근육 대신 팔근육 사용'
      ]
    },
    alternatives: ['close-grip-lat-pulldown', 'cable-rows', 'chin-ups']
  },

  {
    id: 'barbell-row',
    name: {
      english: 'Barbell Row',
      korean: '바벨 로우',
      romanization: 'babeol rou'
    },
    description: {
      english: 'A free weight compound resistance exercise with a closed kinetic chain type movement focusing on back and biceps muscles',
      korean: '등과 이두근에 집중하는 자유중량 복합 저항 운동'
    },
    targetMuscles: {
      primary: ['광배근', '승모근', '능형근'],
      secondary: ['상완이두근', '완요골근', '후면 삼각근'],
      stabilizers: ['복근', '척주기립근', '햄스트링']
    },
    equipment: ['바벨', '중량 플레이트'],
    category: 'compound',
    bodyParts: ['등', '팔'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Load barbell with moderate weight',
        'Bend at hips and knees, hands shoulder-width apart',
        'Flex core and maintain neutral lower back',
        'Lift barbell to knee height',
        'Draw elbows behind back, pulling barbell to diaphragm',
        'Contract shoulder blades',
        'Slowly lower barbell back to starting position'
      ],
      korean: [
        '바벨에 적당한 중량을 설정',
        '엉덩이와 무릎을 구부리고 어깨 너비로 손 배치',
        '코어에 힘주고 하부 허리를 중립 유지',
        '바벨을 무릎 높이까지 들어올리기',
        '팔꿈치를 뒤로 당기며 바벨을 명치까지 당기기',
        '견갑골 수축하기',
        '천천히 바벨을 시작 자세로 내리기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '6-12회',
      beginner: '8-12회',
      intermediate: '6-10회',
      advanced: '6-8회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/08/barbell-bent-over-row.gif'
    },
    tags: ['등', '바벨', '복합운동', '중급자'],
    tips: {
      english: [
        'Keep core tight throughout movement',
        'Pull with back muscles, not arms',
        'Maintain slight knee bend'
      ],
      korean: [
        '동작 전체에서 코어에 힘주기',
        '팔이 아닌 등근육으로 당기기',
        '무릎을 약간 구부린 상태 유지'
      ]
    },
    commonMistakes: {
      english: [
        'Using too much weight',
        'Rounding the back',
        'Not squeezing shoulder blades'
      ],
      korean: [
        '너무 무거운 중량 사용',
        '등을 구부리는 것',
        '견갑골을 조이지 않음'
      ]
    },
    alternatives: ['dumbbell-row', 'cable-row', 'chest-supported-row']
  },

  {
    id: 'deficit-reverse-lunge',
    name: {
      english: 'Deficit Reverse Lunge',
      korean: '데피싯 리버스 런지',
      romanization: 'depissit ribeoseu reonji'
    },
    description: {
      english: 'Performed by standing atop an elevated platform and taking one large exaggerated step backwards',
      korean: '높은 플랫폼 위에서 한 발을 크게 뒤로 내딛는 운동'
    },
    targetMuscles: {
      primary: ['대퇴사두근', '대둔근', '햄스트링'],
      secondary: ['종아리근'],
      stabilizers: ['코어']
    },
    equipment: ['높은 플랫폼', '선택적: 덤벨'],
    category: 'compound',
    bodyParts: ['다리', '둔부'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Stand on elevated platform with feet hip-width apart',
        'Take a large step backwards with one leg',
        'Bend both knees, lowering until rear knee nearly touches ground',
        'Keep chest upright with slight forward trunk hinge (10-20 degrees)',
        'Push back up to starting platform position'
      ],
      korean: [
        '높은 플랫폼에 엉덩이 너비로 발을 놓고 서기',
        '한 다리로 크게 뒤로 한 걸음 내딛기',
        '양 무릎을 구부려 뒤쪽 무릎이 바닥에 거의 닿을 때까지 내리기',
        '가슴을 세우고 상체를 약간 앞으로 기울이기 (10-20도)',
        '시작 플랫폼 자세로 밀어 올리기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '3-5세트 (맨몸)',
      intermediate: '2-3세트 (중량)',
      advanced: '2-3세트 (중량)'
    },
    reps: {
      recommended: '8-16회',
      beginner: '12-20회 (맨몸)',
      intermediate: '6-12회 (중량)',
      advanced: '6-12회 (중량)'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/07/reverse-deficit-lunge.gif'
    },
    tags: ['다리', '런지', '플랫폼', '중급자'],
    tips: {
      english: [
        'Use nearby object for balance if needed',
        'Take wider step backwards',
        'Avoid letting rear knee touch ground',
        'Open hips when descending'
      ],
      korean: [
        '필요시 근처 물체를 잡고 균형 유지',
        '뒤로 더 넓게 걸음 내딛기',
        '뒤쪽 무릎이 바닥에 닿지 않게 하기',
        '내려갈 때 엉덩이 열기'
      ]
    },
    commonMistakes: {
      english: [
        'Working knee touching floor',
        'Stationary leg bending inwards',
        'Not stepping back far enough',
        'Excessively vertical trunk position'
      ],
      korean: [
        '운동하는 무릎이 바닥에 닿는 것',
        '고정된 다리가 안쪽으로 구부러지는 것',
        '뒤로 충분히 물러서지 않는 것',
        '상체가 너무 수직인 자세'
      ]
    },
    alternatives: ['reverse-lunge', 'walking-lunge', 'bulgarian-split-squat']
  },

  {
    id: 'single-leg-calf-raise',
    name: {
      english: 'Single Leg Calf Raise',
      korean: '한발 종아리 올리기',
      romanization: 'hanbal jong-ari olligi'
    },
    description: {
      english: 'A lower body isolation exercise meant to build mass and strength in the posterior calf muscles',
      korean: '종아리 뒤쪽 근육의 덩치와 힘을 기르는 하체 고립 운동'
    },
    targetMuscles: {
      primary: ['비복근', '가자미근'],
      secondary: [],
      stabilizers: ['코어']
    },
    equipment: ['높은 플랫폼', '선택적: 중량'],
    category: 'isolation',
    bodyParts: ['종아리'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Place both feet on an elevated platform with heels hanging off the edge',
        'Extend knee of working leg',
        'Raise non-working foot off platform',
        'Press through ball of foot to raise heel upward',
        'Slowly lower heel below toe level'
      ],
      korean: [
        '양발을 높은 플랫폼에 올리고 뒤꿈치가 가장자리에 걸치게 하기',
        '운동하는 다리의 무릎 펴기',
        '운동하지 않는 발을 플랫폼에서 떼기',
        '발가락 볼을 통해 눌러 뒤꿈치를 위로 올리기',
        '천천히 뒤꿈치를 발가락 아래로 내리기'
      ]
    },
    sets: {
      recommended: '3-5세트',
      beginner: '3-6세트 (맨몸)',
      intermediate: '2-5세트 (가벼운 중량)',
      advanced: '2-5세트 (가벼운 중량)'
    },
    reps: {
      recommended: '15-25회',
      beginner: '15-30회 (맨몸)',
      intermediate: '8-20회 (가벼운 중량)',
      advanced: '8-20회 (가벼운 중량)'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2024/01/single-leg-calf-raise.gif'
    },
    tags: ['종아리', '고립운동', '단측성', '초급자'],
    tips: {
      english: [
        'Position only forefoot on platform',
        'Maximize range of motion',
        'Control the negative/eccentric portion of movement'
      ],
      korean: [
        '발앞꿈치만 플랫폼에 올리기',
        '가동범위를 최대화하기',
        '내려가는 구간을 제어하기'
      ]
    },
    commonMistakes: {
      english: [
        'Poor range of motion',
        'Incorrect foot positioning',
        'Failing to control negative phase',
        'Pointing toes inward excessively'
      ],
      korean: [
        '가동범위가 부족한 것',
        '발 위치가 잘못된 것',
        '내려가는 구간을 제어하지 않는 것',
        '발가락을 너무 안쪽으로 향하게 하는 것'
      ]
    },
    alternatives: ['double-leg-calf-raise', 'seated-calf-raise', 'donkey-calf-raise']
  },

  {
    id: 'goblet-squat',
    name: {
      english: 'Goblet Squat',
      korean: '고블릿 스쿼트',
      romanization: 'gobeullit seukeowoteu'
    },
    description: {
      english: 'A classic form of weighted squat involving a dumbbell or kettlebell held up to chest-height in both hands',
      korean: '덤벨이나 케틀벨을 가슴 높이에서 양손으로 잡고 하는 전통적인 웨이트 스쿼트'
    },
    targetMuscles: {
      primary: ['대퇴사두근', '햄스트링', '대둔근'],
      secondary: [],
      stabilizers: ['복근', '복사근', '척주기립근', '대흉근', '삼각근']
    },
    equipment: ['덤벨 또는 케틀벨'],
    category: 'compound',
    bodyParts: ['다리', '둔부'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Hold weight at chest height with palms facing inwards',
        'Plant feet shoulder-width apart',
        'Push hips back and bend knees into full squat',
        'Descend until thighs are parallel to floor',
        'Drive through heels to return to starting position'
      ],
      korean: [
        '손바닥이 안쪽을 향하게 하여 중량을 가슴 높이에서 잡기',
        '발을 어깨 너비로 벌리기',
        '엉덩이를 뒤로 밀고 무릎을 구부려 완전한 스쿼트 자세로',
        '허벅지가 바닥과 평행할 때까지 내려가기',
        '뒤꿈치로 밀어서 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3-5세트',
      beginner: '3-4세트',
      intermediate: '3-5세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '8-16회',
      beginner: '10-15회',
      intermediate: '8-12회',
      advanced: '8-10회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/08/kettlebell-goblet-squat.gif'
    },
    tags: ['다리', '스쿼트', '덤벨', '케틀벨', '초급자'],
    tips: {
      english: [
        'Keep chest up and core engaged',
        'Sit back into the squat',
        'Keep weight close to body'
      ],
      korean: [
        '가슴을 펴고 코어에 힘주기',
        '스쿼트로 앉듯이 내려가기',
        '중량을 몸에 가깝게 유지하기'
      ]
    },
    commonMistakes: {
      english: [
        'Excessive forward trunk lean',
        'Poor range of motion',
        'Uncontrolled descent',
        'Allowing knees to bend inwards',
        'Curving upper back forwards'
      ],
      korean: [
        '상체를 과도하게 앞으로 기울이는 것',
        '가동범위가 부족한 것',
        '통제되지 않은 하강',
        '무릎이 안쪽으로 굽어지는 것',
        '상부 등을 앞으로 구부리는 것'
      ]
    },
    alternatives: ['back-squat', 'front-squat', 'dumbbell-squat']
  },

  {
    id: 'dumbbell-sumo-squat',
    name: {
      english: 'Dumbbell Sumo Squat',
      korean: '덤벨 스모 스쿼트',
      romanization: 'deombeol seumo seukeowoteu'
    },
    description: {
      english: 'A compound lower body exercise featuring a wide stance and vertical torso, targeting quadriceps, glutes, and hamstrings',
      korean: '넓은 스탠스와 수직 상체로 대퇴사두근, 둔근, 햄스트링을 타겟하는 복합 하체 운동'
    },
    targetMuscles: {
      primary: ['대퇴사두근'],
      secondary: ['대둔근', '햄스트링'],
      stabilizers: ['코어', '척주기립근', '삼각근']
    },
    equipment: ['덤벨'],
    category: 'compound',
    bodyParts: ['다리', '둔부'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Hold a dumbbell between legs or at chest',
        'Stand with feet wider than shoulder-width, toes angled outward',
        'Keep chest upright and core braced',
        'Push hips back and bend knees',
        'Descend until thighs are parallel to floor',
        'Drive through heels to return to starting position'
      ],
      korean: [
        '덤벨을 다리 사이나 가슴에서 잡기',
        '어깨 너비보다 넓게 서고 발가락을 바깥쪽으로 향하게 하기',
        '가슴을 세우고 코어에 힘주기',
        '엉덩이를 뒤로 밀고 무릎 구부리기',
        '허벅지가 바닥과 평행할 때까지 내려가기',
        '뒤꿈치로 밀어서 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3-5세트',
      beginner: '3-4세트',
      intermediate: '3-5세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '8-16회',
      beginner: '10-15회',
      intermediate: '8-12회',
      advanced: '8-10회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2021/10/dumbbell-sumo-squat.gif'
    },
    tags: ['다리', '스모스쿼트', '덤벨', '초급자'],
    tips: {
      english: [
        'Maintain vertical torso',
        'Keep knees tracking over toes',
        'Perform with controlled tempo',
        'Avoid rapid movements'
      ],
      korean: [
        '수직 상체 유지하기',
        '무릎이 발가락 방향으로 가게 하기',
        '통제된 템포로 수행하기',
        '빠른 움직임 피하기'
      ]
    },
    commonMistakes: {
      english: [
        'Internal leg rotation',
        'Ankle eversion',
        'Leaning trunk forward',
        'Rounding back',
        'Poor range of motion',
        'Excessively rapid tempo'
      ],
      korean: [
        '다리가 안쪽으로 회전하는 것',
        '발목이 바깥쪽으로 기울어지는 것',
        '상체를 앞으로 기울이는 것',
        '등을 구부리는 것',
        '가동범위가 부족한 것',
        '과도하게 빠른 템포'
      ]
    },
    alternatives: ['barbell-sumo-squat', 'goblet-squat', 'wide-stance-squat']
  },

  {
    id: 'military-press',
    name: {
      english: 'Military Press',
      korean: '밀리터리 프레스',
      romanization: 'milliteori peureseu'
    },
    description: {
      english: 'A stricter variation of shoulder press with hands set slightly closer together',
      korean: '손을 약간 가깝게 놓고 하는 더 엄격한 어깨 프레스 변형'
    },
    targetMuscles: {
      primary: ['삼각근'],
      secondary: ['상완삼두근', '승모근'],
      stabilizers: ['코어', '척주기립근']
    },
    equipment: ['바벨', '중량 플레이트', '선택적: 바벨 랙'],
    category: 'compound',
    bodyParts: ['어깨', '팔'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Stand with feet shoulder-width apart',
        'Grip barbell with hands slightly closer than shoulder-width',
        'Press barbell overhead in strict vertical path',
        'Keep core tight and avoid back arch',
        'Lower barbell to chin level with control'
      ],
      korean: [
        '어깨 너비로 발을 벌리고 서기',
        '어깨 너비보다 약간 좁게 바벨 잡기',
        '바벨을 엄격한 수직 경로로 머리 위로 프레스',
        '코어에 힘주고 등이 젖혀지지 않게 하기',
        '바벨을 턱 높이까지 통제하며 내리기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '6-10회',
      beginner: '8-12회',
      intermediate: '6-8회',
      advanced: '5-6회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/04/military-press.gif'
    },
    tags: ['어깨', '바벨', '복합운동', '중급자'],
    tips: {
      english: [
        'Keep elbows slightly forward',
        'Maintain neutral spine',
        'Press in perfectly vertical line'
      ],
      korean: [
        '팔꿈치를 약간 앞으로 유지하기',
        '중립 척추 유지하기',
        '완전히 수직으로 프레스하기'
      ]
    },
    commonMistakes: {
      english: [
        'Arching back excessively',
        'Pressing bar forward instead of up',
        'Using too much weight'
      ],
      korean: [
        '등을 과도하게 젖히는 것',
        '바를 위가 아닌 앞으로 누르는 것',
        '너무 무거운 중량 사용'
      ]
    },
    alternatives: ['overhead-press', 'dumbbell-press', 'seated-press']
  },

  {
    id: 'bent-over-dumbbell-row',
    name: {
      english: 'Bent-Over Dumbbell Row',
      korean: '덤벨 벤트오버 로우',
      romanization: 'deombeol benteuobeo rou'
    },
    description: {
      english: 'A unilateral back exercise that targets the latissimus dorsi, trapezius, rhomboids, and posterior deltoids',
      korean: '광배근, 승모근, 능형근, 후면 삼각근을 타겟하는 단측성 등 운동'
    },
    targetMuscles: {
      primary: ['광배근', '승모근', '능형근'],
      secondary: ['후면 삼각근', '상완이두근', '완요골근'],
      stabilizers: ['코어', '척주기립근']
    },
    equipment: ['덤벨', '벤치'],
    category: 'compound',
    bodyParts: ['등', '팔'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Place one knee and hand on bench for support',
        'Hold dumbbell in opposite hand with arm extended',
        'Keep back neutral and core engaged',
        'Row dumbbell up to side of ribcage',
        'Squeeze shoulder blade at top',
        'Slowly lower dumbbell back to starting position'
      ],
      korean: [
        '한쪽 무릎과 손을 벤치에 올려 지지하기',
        '반대쪽 손으로 덤벨을 잡고 팔을 쭉 뻗기',
        '등을 중립으로 유지하고 코어에 힘주기',
        '덤벨을 갈비뼈 옆까지 당기기',
        '정점에서 견갑골 조이기',
        '천천히 덤벨을 시작 자세로 내리기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '8-12회',
      beginner: '10-15회',
      intermediate: '8-12회',
      advanced: '6-10회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/11/dumbbell-row.gif'
    },
    tags: ['등', '덤벨', '단측성', '초급자'],
    tips: {
      english: [
        'Keep torso parallel to floor',
        'Pull with back muscles, not arm',
        'Control the weight on both directions'
      ],
      korean: [
        '상체를 바닥과 평행하게 유지하기',
        '팔이 아닌 등근육으로 당기기',
        '양방향 모두 중량을 제어하기'
      ]
    },
    commonMistakes: {
      english: [
        'Rotating torso during movement',
        'Using momentum to lift weight',
        'Not achieving full range of motion'
      ],
      korean: [
        '동작 중 상체를 회전시키는 것',
        '반동을 사용해서 중량을 드는 것',
        '충분한 가동범위를 확보하지 않음'
      ]
    },
    alternatives: ['barbell-row', 'cable-row', 'inverted-row']
  },

  {
    id: 'ring-muscle-up',
    name: {
      english: 'Ring Muscle Up',
      korean: '링 머슬업',
      romanization: 'ring meoseul-eop'
    },
    description: {
      english: 'A highly advanced calisthenics exercise targeting nearly every muscle in the upper body',
      korean: '상체의 거의 모든 근육을 타겟하는 매우 고급 맨몸 운동'
    },
    targetMuscles: {
      primary: ['대흉근', '광배근', '상완삼두근'],
      secondary: ['상완이두근', '삼각근', '승모근'],
      stabilizers: ['회전근개', '코어']
    },
    equipment: ['체조링'],
    category: 'compound',
    bodyParts: ['가슴', '등', '팔', '어깨'],
    difficulty: 'advanced',
    instructions: {
      english: [
        'Start hanging from rings with neutral grip, feet together',
        'Perform pull-up by drawing trunk upwards at diagonal angle',
        'Explosively push hips back and drive upper body over rings',
        'Position chest/shoulders over rings with bent elbows',
        'Drive through palms and extend elbows to complete rep'
      ],
      korean: [
        '중립 그립으로 링에 매달리고 발을 모으기',
        '상체를 대각선으로 위로 당기며 풀업 수행',
        '폭발적으로 엉덩이를 뒤로 밀고 상체를 링 위로 올리기',
        '팔꿈치를 구부린 채로 가슴/어깨를 링 위에 위치시키기',
        '손바닥으로 밀어내며 팔꿈치를 펴서 동작 완료'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '연습 불가 (전 단계 필요)',
      intermediate: '1-2세트',
      advanced: '2-3세트'
    },
    reps: {
      recommended: '5-8회',
      beginner: '연습 불가',
      intermediate: '3-5회',
      advanced: '5-8회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2024/02/ring-muscle-up.gif'
    },
    tags: ['체조링', '맨몸운동', '고급자', '상체'],
    tips: {
      english: [
        'Practice kipping muscle ups to build technique',
        'Focus on core engagement',
        'Learn proper leg/hip movement timing'
      ],
      korean: [
        '기술 습득을 위해 키핑 머슬업 연습하기',
        '코어 사용에 집중하기',
        '적절한 다리/엉덩이 움직임 타이밍 익히기'
      ]
    },
    commonMistakes: {
      english: [
        'Not transitioning smoothly over rings',
        'Lacking explosive power in transition',
        'Poor ring positioning'
      ],
      korean: [
        '링 위로 부드럽게 전환하지 못하는 것',
        '전환 시 폭발적인 파워 부족',
        '잘못된 링 위치'
      ]
    },
    alternatives: ['chest-to-bar-pullup', 'dips', 'false-grip-pullup']
  },

  {
    id: 'parallel-dips',
    name: {
      english: 'Parallel Dips',
      korean: '패럴렐 딥스',
      romanization: 'paereollel dipseu'
    },
    description: {
      english: 'A compound pushing exercise traditionally done with bodyweight resistance targeting triceps and chest',
      korean: '삼두근과 가슴을 타겟하는 전통적인 맨몸 저항 복합 푸싱 운동'
    },
    targetMuscles: {
      primary: ['상완삼두근', '대흉근'],
      secondary: ['전면 삼각근'],
      stabilizers: ['코어', '승모근']
    },
    equipment: ['패럴렐 바', '선택적: 딥 벨트와 중량'],
    category: 'compound',
    bodyParts: ['가슴', '팔'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Suspend body between parallel bars with hands neutral',
        'Start with elbows fully extended, trunk angled 20-30 degrees forward',
        'Lower body by bending elbows until reaching 90-degree angle',
        'Press through palms to push body back up to starting position',
        'Fully extend elbows to complete repetition'
      ],
      korean: [
        '중립 그립으로 패럴렐 바 사이에 몸을 매달기',
        '팔꿈치를 완전히 펴고 상체를 20-30도 앞으로 기울인 상태로 시작',
        '팔꿈치를 구부려 90도 각도까지 몸을 내리기',
        '손바닥으로 밀어내어 시작 자세로 몸을 올리기',
        '팔꿈치를 완전히 펴서 반복 완료'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '3-5세트 (맨몸)',
      intermediate: '3-4세트 (맨몸/가벼운 중량)',
      advanced: '2-4세트 (중량)'
    },
    reps: {
      recommended: '8-12회',
      beginner: '8-12회 (맨몸)',
      intermediate: '8-15회 (맨몸/가벼운 중량)',
      advanced: '6-10회 (중량)'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2024/02/parallel-bar-tricep-dips.gif'
    },
    tags: ['가슴', '삼두', '맨몸운동', '중급자'],
    tips: {
      english: [
        'Maintain partial scapula retraction and depression',
        'Avoid excessive trunk vertical angle',
        'Do not dip lower than 90-degree elbow flexion',
        'Perform movement slowly and controlled'
      ],
      korean: [
        '견갑골을 부분적으로 수축하고 내려두기',
        '상체가 과도하게 수직이 되지 않게 하기',
        '팔꿈치 굽힘이 90도보다 낮게 내려가지 않기',
        '천천히 통제된 움직임으로 수행하기'
      ]
    },
    commonMistakes: {
      english: [
        'Going too deep in the dip',
        'Flaring elbows too wide',
        'Using momentum instead of control'
      ],
      korean: [
        '딥을 너무 깊게 내려가는 것',
        '팔꿈치를 너무 넓게 벌리는 것',
        '통제 대신 반동 사용하는 것'
      ]
    },
    alternatives: ['assisted-dips', 'chest-dips', 'bench-dips']
  },

  {
    id: 'pin-press',
    name: {
      english: 'Pin Press',
      korean: '핀 프레스',
      romanization: 'pin peureseu'
    },
    description: {
      english: 'A barbell bench press variation involving a shortened range of motion through the use of safety pins',
      korean: '안전 핀을 사용하여 단축된 가동범위로 하는 바벨 벤치프레스 변형'
    },
    targetMuscles: {
      primary: ['상완삼두근', '대흉근'],
      secondary: ['전면 삼각근'],
      stabilizers: ['코어', '승모근']
    },
    equipment: ['랙/케이지', '안전 핀', '바벨', '중량 플레이트', '벤치'],
    category: 'compound',
    bodyParts: ['가슴', '팔'],
    difficulty: 'advanced',
    instructions: {
      english: [
        'Adjust safety pins to height just below bench press sticking point',
        'Lie on bench with scapula retracted and lower back arched',
        'Grip bar shoulder-width apart',
        'Lower bar to safety pins, allowing full stop',
        'Explosively press bar to full arm extension'
      ],
      korean: [
        '안전 핀을 벤치프레스 스티킹 포인트 바로 아래 높이로 조정',
        '견갑골을 수축하고 하부 허리를 아치 형태로 만들며 벤치에 눕기',
        '어깨 너비로 바를 잡기',
        '바를 안전 핀까지 내려 완전히 정지시키기',
        '폭발적으로 바를 완전한 팔 신전까지 프레스'
      ]
    },
    sets: {
      recommended: '3-5세트',
      beginner: '사용 불권장',
      intermediate: '3-4세트',
      advanced: '3-5세트'
    },
    reps: {
      recommended: '5-10회',
      beginner: '사용 불권장',
      intermediate: '6-8회',
      advanced: '5-10회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/04/pin-press.gif'
    },
    tags: ['가슴', '바벨', '고급자', '파워'],
    tips: {
      english: [
        'Use for working around shoulder injuries',
        'Focus on explosive power development',
        'Allow complete pause on pins'
      ],
      korean: [
        '어깨 부상 회피용으로 사용',
        '폭발적 파워 개발에 집중',
        '핀에서 완전한 정지 허용'
      ]
    },
    commonMistakes: {
      english: [
        'Not allowing complete stop on pins',
        'Using too light weight',
        'Poor setup positioning'
      ],
      korean: [
        '핀에서 완전히 정지하지 않는 것',
        '너무 가벼운 중량 사용',
        '잘못된 설정 위치'
      ]
    },
    alternatives: ['board-press', 'floor-press', 'close-grip-bench']
  },

  {
    id: 'landmine-press',
    name: {
      english: 'Landmine Press',
      korean: '랜드마인 프레스',
      romanization: 'raendeumaen peureseu'
    },
    description: {
      english: 'A variation of shoulder press performed with one end of a barbell secured within a landmine apparatus',
      korean: '랜드마인 장치에 바벨 한쪽 끝을 고정하고 하는 어깨 프레스 변형'
    },
    targetMuscles: {
      primary: ['전면 삼각근'],
      secondary: ['상완삼두근', '대흉근'],
      stabilizers: ['코어']
    },
    equipment: ['바벨', '중량 플레이트', '랜드마인 장치 (선택적)'],
    category: 'compound',
    bodyParts: ['어깨', '가슴'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Load moderate weight on barbell end',
        'Lift barbell to clavicle height with both hands',
        'Set feet stable distance apart',
        'Brace core and partially retract scapula',
        'Drive palms to push bar upwards and away from chest',
        'Extend elbows fully',
        'Slowly lower bar back to chest height'
      ],
      korean: [
        '바벨 끝에 적당한 중량을 설정',
        '양손으로 바벨을 쇄골 높이까지 들어올리기',
        '발을 안정적인 거리로 벌리기',
        '코어에 힘주고 견갑골을 부분적으로 수축',
        '손바닥으로 밀어서 바를 위쪽과 가슴에서 멀어지게 밀기',
        '팔꿈치를 완전히 펴기',
        '천천히 바를 가슴 높이로 내리기'
      ]
    },
    sets: {
      recommended: '3-5세트',
      beginner: '3-4세트',
      intermediate: '3-5세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '6-10회',
      beginner: '8-12회',
      intermediate: '6-10회',
      advanced: '6-8회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2024/01/standing-landmine-press.gif'
    },
    tags: ['어깨', '랜드마인', '초급자'],
    tips: {
      english: [
        'Keep core braced throughout movement',
        'Use moderate weight for control',
        'Press at slight angle, not straight up'
      ],
      korean: [
        '동작 전체에서 코어에 힘주기',
        '통제를 위해 적당한 중량 사용',
        '완전히 수직이 아닌 약간의 각도로 프레스'
      ]
    },
    commonMistakes: {
      english: [
        'Using too heavy weight',
        'Poor foot positioning',
        'Not controlling the descent'
      ],
      korean: [
        '너무 무거운 중량 사용',
        '잘못된 발 위치',
        '내려가는 동작을 통제하지 않음'
      ]
    },
    alternatives: ['overhead-press', 'dumbbell-press', 'incline-press']
  },

  {
    id: 'single-arm-landmine-row',
    name: {
      english: 'Single Arm Landmine Row',
      korean: '단일팔 랜드마인 로우',
      romanization: 'danil-pal raendeumaen rou'
    },
    description: {
      english: 'A free weight back exercise involving one end of a barbell being inserted into a landmine apparatus',
      korean: '바벨 한쪽 끝을 랜드마인 장치에 삽입하여 하는 자유중량 등 운동'
    },
    targetMuscles: {
      primary: ['광배근', '승모근', '능형근'],
      secondary: ['상완이두근', '전면 삼각근', '대원근', '극하근'],
      stabilizers: ['코어', '척주기립근']
    },
    equipment: ['바벨', '중량 플레이트', '랜드마인 (선택적)'],
    category: 'compound',
    bodyParts: ['등', '팔'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Position parallel to bar, facing weighted end',
        'Hinge forward at hips until trunk is nearly horizontal',
        'Grip bar end with working hand',
        'Keep lower back neutral, knees bent',
        'Pull barbell towards ribs, bending elbow behind trunk',
        'Retract shoulder blade at reps apex',
        'Slowly lower bar back to starting position'
      ],
      korean: [
        '바에 평행하게 위치하고 무게가 있는 끝을 향해 서기',
        '엉덩이에서 굽혀 상체가 거의 수평이 될 때까지',
        '운동하는 손으로 바 끝을 잡기',
        '하부 허리를 중립으로 유지하고 무릎 구부리기',
        '팔꿈치를 몸통 뒤로 구부리며 바벨을 갈비뼈 쪽으로 당기기',
        '반복 정점에서 견갑골 수축하기',
        '천천히 바를 시작 자세로 내리기'
      ]
    },
    sets: {
      recommended: '3-5세트',
      beginner: '3-4세트',
      intermediate: '3-5세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '6-12회',
      beginner: '8-12회',
      intermediate: '6-10회',
      advanced: '6-8회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2024/01/landmine-single-arm-row.gif'
    },
    tags: ['등', '랜드마인', '단측성', '중급자'],
    tips: {
      english: [
        'Keep trunk nearly horizontal',
        'Pull with back muscles, not arm',
        'Maintain neutral spine'
      ],
      korean: [
        '상체를 거의 수평으로 유지하기',
        '팔이 아닌 등근육으로 당기기',
        '중립 척추 유지하기'
      ]
    },
    commonMistakes: {
      english: [
        'Standing too upright',
        'Using arm muscles instead of back',
        'Not achieving full range of motion'
      ],
      korean: [
        '너무 똑바로 서는 것',
        '등 대신 팔 근육 사용',
        '충분한 가동범위를 확보하지 않음'
      ]
    },
    alternatives: ['dumbbell-row', 'cable-row', 'barbell-row']
  },

  {
    id: 'deficit-push-ups',
    name: {
      english: 'Deficit Push-Ups',
      korean: '데피싯 푸시업',
      romanization: 'depissit pusieop'
    },
    description: {
      english: 'An advanced variation of the conventional push-up where the lifters hands are elevated higher off the floor',
      korean: '손을 바닥보다 높게 올려놓고 하는 고급 푸시업 변형'
    },
    targetMuscles: {
      primary: ['대흉근'],
      secondary: ['상완삼두근', '전면 삼각근'],
      stabilizers: ['코어', '승모근']
    },
    equipment: ['플랫폼 (덤벨, 중량 플레이트, 요가 블록, 패럴렛 등)'],
    category: 'compound',
    bodyParts: ['가슴', '팔'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Enter high plank stance with hands on elevated platforms',
        'Squeeze glutes and brace core to form straight body line',
        'Hands wider than shoulder-width, horizontally parallel to shoulders',
        'Bend elbows and lower chest below hand level',
        'Push back up to starting position with fully extended elbows'
      ],
      korean: [
        '손을 높은 플랫폼에 올리고 하이 플랭크 자세 취하기',
        '둔근을 조이고 코어에 힘주어 몸을 일직선으로 만들기',
        '손을 어깨보다 넓게, 어깨와 수평으로 배치',
        '팔꿈치를 구부려 가슴을 손 높이 아래로 내리기',
        '팔꿈치를 완전히 펴며 시작 자세로 밀어올리기'
      ]
    },
    sets: {
      recommended: '3-5세트',
      beginner: '3-4세트',
      intermediate: '3-5세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '10-20회',
      beginner: '8-15회',
      intermediate: '10-20회',
      advanced: '15-25회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/03/deficit-push-ups.gif'
    },
    tags: ['가슴', '맨몸운동', '중급자'],
    tips: {
      english: [
        'Requires good shoulder mobility',
        'Focus on controlled, slow descent',
        'Avoid arching back or flaring elbows'
      ],
      korean: [
        '좋은 어깨 가동성이 필요',
        '통제된, 천천히 내려가는 것에 집중',
        '등을 젖히거나 팔꿈치를 벌리지 않기'
      ]
    },
    commonMistakes: {
      english: [
        'Going too deep too quickly',
        'Poor shoulder mobility',
        'Not maintaining straight body line'
      ],
      korean: [
        '너무 빨리 너무 깊게 내려가는 것',
        '어깨 가동성 부족',
        '몸의 일직선을 유지하지 않음'
      ]
    },
    alternatives: ['regular-push-ups', 'incline-push-ups', 'diamond-push-ups']
  },

  {
    id: 'cable-chest-fly',
    name: {
      english: 'Cable Chest Fly',
      korean: '케이블 체스트 플라이',
      romanization: 'keibeul cheseuteu peullai'
    },
    description: {
      english: 'A bilateral open chain isolation exercise requiring the use of a pair of cable towers',
      korean: '한 쌍의 케이블 타워를 사용하는 양측성 오픈 체인 고립 운동'
    },
    targetMuscles: {
      primary: ['대흉근 (상부와 하부)', '소흉근'],
      secondary: [],
      stabilizers: ['코어', '전면 삼각근']
    },
    equipment: ['케이블 머신', '케이블 핸들'],
    category: 'isolation',
    bodyParts: ['가슴'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Adjust cable pulleys to head-height',
        'Stand centered between pulleys with staggered legs',
        'Lean trunk slightly forward',
        'Grip handles with arms horizontal and slightly below shoulder level',
        'Keep elbows slightly bent',
        'Contract chest and rotate arms toward front of chest',
        'Stop arms just before touching',
        'Slowly return to starting position while maintaining chest tension'
      ],
      korean: [
        '케이블 풀리를 머리 높이로 조정',
        '풀리 사이 중앙에서 다리를 앞뒤로 벌리고 서기',
        '상체를 약간 앞으로 기울이기',
        '팔을 수평으로 하고 어깨보다 약간 아래에서 핸들 잡기',
        '팔꿈치를 약간 구부린 상태 유지',
        '가슴을 수축하며 팔을 가슴 앞쪽으로 회전',
        '팔이 닿기 직전에 멈추기',
        '가슴 긴장을 유지하며 천천히 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '2-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '12-16회',
      beginner: '12-15회',
      intermediate: '10-14회',
      advanced: '8-12회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/08/cable-fly.gif'
    },
    tags: ['가슴', '케이블', '고립운동', '초급자'],
    tips: {
      english: [
        'Avoid fully extending elbows',
        'Do not let hands touch during movement',
        'Minimize biceps involvement',
        'Keep upper arms below shoulder level'
      ],
      korean: [
        '팔꿈치를 완전히 펴지 않기',
        '동작 중 손이 닿지 않게 하기',
        '이두근 사용을 최소화하기',
        '상완을 어깨 높이 아래 유지하기'
      ]
    },
    commonMistakes: {
      english: [
        'Using too much weight',
        'Allowing arms to drift too far back',
        'Poor trunk positioning'
      ],
      korean: [
        '너무 무거운 중량 사용',
        '팔이 너무 뒤로 가는 것',
        '잘못된 상체 위치'
      ]
    },
    alternatives: ['dumbbell-fly', 'pec-deck', 'push-ups']
  },

  {
    id: 'dumbbell-front-squat',
    name: {
      english: 'Dumbbell Front Squat',
      korean: '덤벨 프론트 스쿼트',
      romanization: 'deombeol peuronteu seukeowoteu'
    },
    description: {
      english: 'A form of lower body exercise involving a squatting motion with a pair of dumbbells held up to shoulder-height',
      korean: '한 쌍의 덤벨을 어깨 높이에서 잡고 하는 하체 스쿼트 운동'
    },
    targetMuscles: {
      primary: ['대퇴사두근'],
      secondary: ['햄스트링', '대둔근'],
      stabilizers: ['코어', '척주기립근', '삼각근']
    },
    equipment: ['덤벨 2개'],
    category: 'compound',
    bodyParts: ['다리', '둔부'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Rack dumbbells atop shoulders',
        'Set feet shoulder-width apart, toes pointing forward',
        'Brace core to maintain neutral lower back',
        'Push hips back and descend into full squat',
        'Keep trunk vertical throughout movement',
        'Descend until hips are at least parallel to knees',
        'Drive through heels to return to standing position'
      ],
      korean: [
        '덤벨을 어깨 위에 올려놓기',
        '발을 어깨 너비로 벌리고 발가락을 앞으로 향하게 하기',
        '코어에 힘주어 하부 허리를 중립으로 유지',
        '엉덩이를 뒤로 밀며 완전한 스쿼트로 내려가기',
        '동작 전체에서 상체를 수직으로 유지',
        '엉덩이가 최소한 무릎과 평행할 때까지 내려가기',
        '뒤꿈치로 밀어서 서있는 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3-5세트',
      beginner: '3-4세트',
      intermediate: '3-5세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '8-12회',
      beginner: '10-15회',
      intermediate: '8-12회',
      advanced: '6-10회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/08/dumbbell-front-squat.gif'
    },
    tags: ['다리', '덤벨', '스쿼트', '중급자'],
    tips: {
      english: [
        'More back-friendly alternative to back squats',
        'Emphasizes quadriceps muscle development',
        'Keep trunk vertical'
      ],
      korean: [
        '백 스쿼트보다 등에 친화적인 대안',
        '대퇴사두근 발달에 강조',
        '상체를 수직으로 유지하기'
      ]
    },
    commonMistakes: {
      english: [
        'Leaning forward too much',
        'Not going deep enough',
        'Dropping dumbbells'
      ],
      korean: [
        '너무 많이 앞으로 기울이는 것',
        '충분히 깊게 내려가지 않는 것',
        '덤벨을 떨어뜨리는 것'
      ]
    },
    alternatives: ['goblet-squat', 'back-squat', 'leg-press']
  },

  {
    id: 'floor-press',
    name: {
      english: 'Floor Press',
      korean: '플로어 프레스',
      romanization: 'peulloeo peureseu'
    },
    description: {
      english: 'A horizontal pressing movement comparable to a barbell bench press, with a limited range of motion',
      korean: '제한된 가동범위를 가진 바벨 벤치프레스와 비교되는 수평 프레스 움직임'
    },
    targetMuscles: {
      primary: ['상완삼두근'],
      secondary: ['대흉근'],
      stabilizers: ['전면 삼각근', '능형근', '회전근개']
    },
    equipment: ['바벨'],
    category: 'compound',
    bodyParts: ['팔', '가슴'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Lie on floor with barbell',
        'Retract scapula and create slight back arch',
        'Grip bar slightly wider than shoulder-width',
        'Press bar upward by extending elbows',
        'Lower bar until upper arms touch floor',
        'Stop several inches from chest'
      ],
      korean: [
        '바벨과 함께 바닥에 눕기',
        '견갑골을 수축하고 약간의 등 아치 만들기',
        '어깨 너비보다 약간 넓게 바 잡기',
        '팔꿈치를 펴며 바를 위로 프레스',
        '상완이 바닥에 닿을 때까지 바 내리기',
        '가슴에서 몇 인치 떨어진 지점에서 멈추기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '6-12회',
      beginner: '8-12회',
      intermediate: '6-10회',
      advanced: '6-8회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/08/barbell-floor-press.gif'
    },
    tags: ['팔', '삼두', '바벨', '중급자'],
    tips: {
      english: [
        'Focus on triceps development',
        'Good for bench press technique enhancement',
        'Alternative chest press when no bench available'
      ],
      korean: [
        '삼두근 발달에 집중',
        '벤치프레스 기술 향상에 좋음',
        '벤치가 없을 때 대체 가슴 프레스'
      ]
    },
    commonMistakes: {
      english: [
        'Going too heavy too quickly',
        'Not pausing on floor',
        'Poor scapula positioning'
      ],
      korean: [
        '너무 빨리 너무 무거운 중량으로 가는 것',
        '바닥에서 정지하지 않는 것',
        '잘못된 견갑골 위치'
      ]
    },
    alternatives: ['bench-press', 'close-grip-bench', 'dumbbell-press']
  },

  {
    id: 'single-leg-hip-thrust',
    name: {
      english: 'Single Leg Hip Thrust',
      korean: '한발 힙 스러스트',
      romanization: 'hanbal hip seuraseuteu'
    },
    description: {
      english: 'A unilateral posterior chain exercise primarily done to train the glute and hamstrings muscles',
      korean: '둔근과 햄스트링 근육을 훈련하기 위해 주로 하는 단측성 후면 체인 운동'
    },
    targetMuscles: {
      primary: ['대둔근', '햄스트링'],
      secondary: [],
      stabilizers: ['코어', '하부 허리 근육', '종아리근', '대퇴사두근']
    },
    equipment: ['운동 벤치', '선택적: 덤벨 또는 중량 플레이트'],
    category: 'isolation',
    bodyParts: ['둔부', '다리'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Rest upper back on bench',
        'Position feet far enough away to place hips beneath knees',
        'Spread arms along bench for stability',
        'Raise one leg upward',
        'Drive remaining heel into floor',
        'Squeeze glutes and push hips upward',
        'Extend hips until body forms a flat plane',
        'Slowly lower hips back down in a controlled manner'
      ],
      korean: [
        '상부 등을 벤치에 기대기',
        '엉덩이가 무릎 아래 오도록 발을 충분히 멀리 위치',
        '안정성을 위해 팔을 벤치를 따라 펼치기',
        '한쪽 다리를 위로 들어올리기',
        '남은 발뒤꿈치를 바닥에 밀어넣기',
        '둔근을 조이고 엉덩이를 위로 밀어올리기',
        '몸이 평평한 면을 이룰 때까지 엉덩이 펴기',
        '통제된 방식으로 천천히 엉덩이를 다시 내리기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '2-3세트 (맨몸)',
      intermediate: '2-3세트 (중량)',
      advanced: '2-3세트 (중량)'
    },
    reps: {
      recommended: '8-12회',
      beginner: '8-12회 (맨몸)',
      intermediate: '6-10회 (중량)',
      advanced: '6-10회 (중량)'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/08/single-leg-hip-thrust-muscles.gif'
    },
    tags: ['둔부', '단측성', '중급자'],
    tips: {
      english: [
        'Focus on glute activation',
        'Maintain stable core',
        'Control the movement'
      ],
      korean: [
        '둔근 활성화에 집중',
        '안정적인 코어 유지',
        '움직임을 통제하기'
      ]
    },
    commonMistakes: {
      english: [
        'Using lower back instead of glutes',
        'Poor bench positioning',
        'Not controlling the descent'
      ],
      korean: [
        '둔근 대신 하부 허리 사용',
        '잘못된 벤치 위치',
        '내려가는 동작을 통제하지 않음'
      ]
    },
    alternatives: ['hip-thrust', 'glute-bridge', 'bulgarian-split-squat']
  },

  {
    id: 'standing-straight-arm-lat-pulldown',
    name: {
      english: 'Standing Straight Arm Lat Pulldown',
      korean: '스탠딩 스트레이트 암 랫 풀다운',
      romanization: 'seutaending seuteureiteu am raet puldaun'
    },
    description: {
      english: 'A machine-based compound movement primarily targeting the muscles of the back and posterior shoulders',
      korean: '등과 후면 어깨 근육을 주로 타겟하는 머신 기반 복합 운동'
    },
    targetMuscles: {
      primary: ['광배근'],
      secondary: ['능형근', '승모근', '대원근'],
      stabilizers: ['후면 삼각근', '복근', '상완이두근']
    },
    equipment: ['케이블 머신', '스트레이트 바 어탯치먼트'],
    category: 'compound',
    bodyParts: ['등', '어깨'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Set cable pulley above head',
        'Grip handle double overhand, wider than shoulder-width',
        'Step back to extend arms fully',
        'Bend knees slightly and hinge forward at hips',
        'Depress scapula',
        'Pull handle down towards quadriceps',
        'Slowly return to starting position'
      ],
      korean: [
        '케이블 풀리를 머리 위에 설정',
        '어깨 너비보다 넓게 양손으로 핸들 잡기',
        '뒤로 물러서서 팔을 완전히 펴기',
        '무릎을 약간 구부리고 엉덩이에서 앞으로 기울이기',
        '견갑골을 내리기',
        '핸들을 대퇴사두근 쪽으로 당기기',
        '천천히 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '3세트',
      intermediate: '3-4세트',
      advanced: '4세트'
    },
    reps: {
      recommended: '8-12회',
      beginner: '10-12회',
      intermediate: '8-10회',
      advanced: '8-10회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/11/standing-cable-straight-arm-pushdown.gif'
    },
    tags: ['등', '케이블', '중급자'],
    tips: {
      english: [
        'Keep arms straight throughout movement',
        'Focus on pulling with lats',
        'Maintain slight forward lean'
      ],
      korean: [
        '동작 전체에서 팔을 곧게 유지하기',
        '광배근으로 당기는 것에 집중',
        '약간의 앞으로 기울인 자세 유지'
      ]
    },
    commonMistakes: {
      english: [
        'Bending elbows during movement',
        'Using too much weight',
        'Poor posture'
      ],
      korean: [
        '동작 중 팔꿈치를 구부리는 것',
        '너무 무거운 중량 사용',
        '잘못된 자세'
      ]
    },
    alternatives: ['lat-pulldown', 'pull-ups', 'cable-row']
  },

  {
    id: 'elevated-glute-bridge',
    name: {
      english: 'Elevated Glute Bridge',
      korean: '엘리베이티드 글루트 브리지',
      romanization: 'ellibeitideun geulluteu beuriji'
    },
    description: {
      english: 'A more advanced variation of glute bridge where the feet are raised higher off the floor',
      korean: '발을 바닥보다 높게 올려놓고 하는 더 고급 글루트 브리지 변형'
    },
    targetMuscles: {
      primary: ['대둔근', '햄스트링'],
      secondary: [],
      stabilizers: ['고관절 굴곡근', '복근', '대퇴사두근', '척주기립근', '복사근']
    },
    equipment: ['플랫폼, 벤치, 또는 의자'],
    category: 'isolation',
    bodyParts: ['둔부', '다리'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Lie with upper back against floor',
        'Place elevated platform beneath feet',
        'Knees partially bent',
        'Core contracted',
        'Arms spread for stability',
        'Squeeze glutes and push hips upward',
        'Form flat plane from knees to shoulders',
        'Slowly lower back to starting position'
      ],
      korean: [
        '상부 등을 바닥에 대고 눕기',
        '발 아래에 높은 플랫폼 놓기',
        '무릎을 부분적으로 구부리기',
        '코어 수축하기',
        '안정성을 위해 팔 펼치기',
        '둔근을 조이고 엉덩이를 위로 밀어올리기',
        '무릎부터 어깨까지 평평한 면 만들기',
        '천천히 시작 자세로 내리기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '2-3세트',
      intermediate: '2-3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '10-18회',
      beginner: '10-15회',
      intermediate: '12-18회',
      advanced: '15-20회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/08/elevated-glute-bridge.gif'
    },
    tags: ['둔부', '초급자', '고립운동'],
    tips: {
      english: [
        'Increase range of motion',
        'Focus on glute engagement',
        'Control the movement'
      ],
      korean: [
        '가동범위 증가시키기',
        '둔근 사용에 집중',
        '움직임을 통제하기'
      ]
    },
    commonMistakes: {
      english: [
        'Platform too high for skill level',
        'Using lower back instead of glutes',
        'Poor foot positioning'
      ],
      korean: [
        '기술 수준에 비해 너무 높은 플랫폼',
        '둔근 대신 하부 허리 사용',
        '잘못된 발 위치'
      ]
    },
    alternatives: ['glute-bridge', 'hip-thrust', 'single-leg-glute-bridge']
  },

  {
    id: 'landmine-deadlift',
    name: {
      english: 'Landmine Deadlift',
      korean: '랜드마인 데드리프트',
      romanization: 'raendeumaen dedeulipeuteu'
    },
    description: {
      english: 'A variation of barbell deadlift performed to reduce strain on the lower back and create a unique bar path',
      korean: '하부 허리 부담을 줄이고 독특한 바 경로를 만들기 위해 수행하는 바벨 데드리프트 변형'
    },
    targetMuscles: {
      primary: ['대둔근', '햄스트링'],
      secondary: ['대퇴사두근'],
      stabilizers: ['척주기립근', '코어', '승모근', '전완근']
    },
    equipment: ['바벨', '랜드마인 장치'],
    category: 'compound',
    bodyParts: ['다리', '둔부', '등'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Insert barbell into landmine attachment',
        'Load barbell end with moderate to heavy weight',
        'Grip barbell with neutral grip',
        'Start with knees bent, torso hinged forward',
        'Feet wider than hip-width apart',
        'Rapidly extend knees and push hips forward',
        'Stand upright with barbell near hip-level',
        'Slowly lower barbell by bending knees and hinging at hips'
      ],
      korean: [
        '바벨을 랜드마인 어탯치먼트에 삽입',
        '바벨 끝에 중간에서 무거운 중량을 설정',
        '중립 그립으로 바벨 잡기',
        '무릎을 구부리고 상체를 앞으로 기울인 상태로 시작',
        '발을 엉덩이 너비보다 넓게 벌리기',
        '빠르게 무릎을 펴고 엉덩이를 앞으로 밀기',
        '바벨이 엉덩이 높이 근처에 오도록 똑바로 서기',
        '무릎을 구부리고 엉덩이에서 굽히며 천천히 바벨 내리기'
      ]
    },
    sets: {
      recommended: '3-5세트',
      beginner: '4세트',
      intermediate: '3-4세트',
      advanced: '3-5세트'
    },
    reps: {
      recommended: '5-8회',
      beginner: '5회',
      intermediate: '5-6회',
      advanced: '5-8회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/12/landmine-deadlift-movement.gif'
    },
    tags: ['다리', '둔부', '랜드마인', '중급자'],
    tips: {
      english: [
        'Reduces strain on lower back',
        'Unique bar path compared to regular deadlift',
        'Good for those with mobility issues'
      ],
      korean: [
        '하부 허리 부담 감소',
        '일반 데드리프트와 다른 독특한 바 경로',
        '가동성 문제가 있는 사람에게 좋음'
      ]
    },
    commonMistakes: {
      english: [
        'Poor hip hinge technique',
        'Not maintaining neutral spine',
        'Using too much weight initially'
      ],
      korean: [
        '잘못된 힙 힌지 기술',
        '중립 척추를 유지하지 않음',
        '처음에 너무 무거운 중량 사용'
      ]
    },
    alternatives: ['deadlift', 'romanian-deadlift', 'trap-bar-deadlift']
  },

  {
    id: 'kettlebell-squat-clean',
    name: {
      english: 'Kettlebell Squat Clean',
      korean: '케틀벨 스쿼트 클린',
      romanization: 'keteulbeol seukeowoteu keullin'
    },
    description: {
      english: 'A free weight compound exercise involving cleaning a kettlebell to shoulder-height before performing a full squat',
      korean: '케틀벨을 어깨 높이로 클린한 후 완전한 스쿼트를 수행하는 자유중량 복합 운동'
    },
    targetMuscles: {
      primary: ['대둔근', '햄스트링', '대퇴사두근'],
      secondary: ['승모근', '전면 삼각근', '팔꿈치 굴곡근'],
      stabilizers: ['복근', '복사근', '척주기립근', '깊은 하부 허리 근육', '나머지 삼각근']
    },
    equipment: ['케틀벨'],
    category: 'compound',
    bodyParts: ['다리', '둔부', '어깨'],
    difficulty: 'advanced',
    instructions: {
      english: [
        'Stand with feet wider than shoulder-width apart',
        'Place kettlebell between feet',
        'Bend knees and grasp kettlebell with both hands',
        'Explosively drive through heels, lifting kettlebell to chest height',
        'Perform a full depth squat while holding kettlebell at chest',
        'Drive through heels to stand up',
        'Lower kettlebell back between legs'
      ],
      korean: [
        '발을 어깨 너비보다 넓게 벌리고 서기',
        '케틀벨을 발 사이에 놓기',
        '무릎을 구부리고 양손으로 케틀벨 잡기',
        '폭발적으로 뒤꿈치로 밀어서 케틀벨을 가슴 높이로 올리기',
        '케틀벨을 가슴에서 잡고 완전한 깊이의 스쿼트 수행',
        '뒤꿈치로 밀어서 일어나기',
        '케틀벨을 다리 사이로 다시 내리기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '사용 불권장',
      intermediate: '3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '6-10회',
      beginner: '사용 불권장',
      intermediate: '6-8회',
      advanced: '6-10회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/10/kettlebell-squat-clean.gif'
    },
    tags: ['케틀벨', '고급자', '폭발적'],
    tips: {
      english: [
        'Requires explosive power',
        'Master regular squat and clean separately first',
        'Focus on smooth transition'
      ],
      korean: [
        '폭발적 파워가 필요',
        '먼저 일반 스쿼트와 클린을 각각 숙달하기',
        '부드러운 전환에 집중'
      ]
    },
    commonMistakes: {
      english: [
        'Poor clean technique',
        'Not achieving full squat depth',
        'Lack of explosive power'
      ],
      korean: [
        '잘못된 클린 기술',
        '완전한 스쿼트 깊이를 달성하지 못함',
        '폭발적 파워 부족'
      ]
    },
    alternatives: ['kettlebell-swing', 'goblet-squat', 'front-squat']
  },

  {
    id: 'smith-machine-calf-raise',
    name: {
      english: 'Smith Machine Calf Raise',
      korean: '스미스 머신 종아리 올리기',
      romanization: 'seumaseu meosin jong-ari olligi'
    },
    description: {
      english: 'Conventional calf raises performed with the additional load of a smith machine',
      korean: '스미스 머신의 추가 하중을 사용하여 수행하는 전통적인 종아리 올리기'
    },
    targetMuscles: {
      primary: ['비복근', '가자미근'],
      secondary: [],
      stabilizers: ['코어']
    },
    equipment: ['스미스 머신', '높은 플랫폼/중량 플레이트'],
    category: 'isolation',
    bodyParts: ['종아리'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Place elevated platform beneath smith machine bar',
        'Position bar near back shoulders',
        'Stand on platform with heels hanging off edge',
        'Disengage machine safeties',
        'Lower heels to maximum range of motion',
        'Squeeze calves and drive forefeet into platform',
        'Raise heels higher than toes',
        'Slowly lower heels back down'
      ],
      korean: [
        '스미스 머신 바 아래에 높은 플랫폼 놓기',
        '바를 뒤쪽 어깨 근처에 위치시키기',
        '뒤꿈치가 가장자리에 걸치도록 플랫폼에 서기',
        '머신 안전장치 해제하기',
        '최대 가동범위까지 뒤꿈치 내리기',
        '종아리를 조이고 앞발로 플랫폼에 힘주기',
        '뒤꿈치를 발가락보다 높게 올리기',
        '천천히 뒤꿈치를 다시 내리기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '3세트',
      intermediate: '3-4세트',
      advanced: '4세트'
    },
    reps: {
      recommended: '12-20회',
      beginner: '12-15회',
      intermediate: '15-18회',
      advanced: '18-20회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/08/smith-machine-calf-raise.gif'
    },
    tags: ['종아리', '스미스머신', '초급자'],
    tips: {
      english: [
        'Isolates calf muscles effectively',
        'Low injury risk',
        'Allows large range of motion',
        'Built-in safety mechanisms'
      ],
      korean: [
        '종아리 근육을 효과적으로 고립',
        '낮은 부상 위험',
        '큰 가동범위 허용',
        '내장된 안전 메커니즘'
      ]
    },
    commonMistakes: {
      english: [
        'Not achieving full range of motion',
        'Using momentum instead of control',
        'Poor platform positioning'
      ],
      korean: [
        '충분한 가동범위를 달성하지 않음',
        '통제 대신 반동 사용',
        '잘못된 플랫폼 위치'
      ]
    },
    alternatives: ['standing-calf-raise', 'seated-calf-raise', 'leg-press-calf-raise']
  },

  {
    id: 'dumbbell-face-pull',
    name: {
      english: 'Dumbbell Face Pull',
      korean: '덤벨 페이스 풀',
      romanization: 'deombeol peiseu pul'
    },
    description: {
      english: 'A free weight compound exercise primarily used for posterior deltoid, trapezius, and upper back muscles',
      korean: '후면 삼각근, 승모근, 상부 등근육을 위해 주로 사용하는 자유중량 복합 운동'
    },
    targetMuscles: {
      primary: ['후면 삼각근', '중간 승모근', '회전근개'],
      secondary: ['능형근', '대원근', '소원근', '극하근'],
      stabilizers: ['팔꿈치 굴곡근', '내측 삼각근', '나머지 승모근']
    },
    equipment: ['덤벨', '선택적: 인클라인 벤치'],
    category: 'compound',
    bodyParts: ['어깨', '등'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Start hinged forward with dumbbells extended in front',
        'Pull dumbbells towards upper chest',
        'Allow elbows to bend, rotating upper arms parallel to shoulders',
        'Retract shoulder blades, squeezing them together',
        'Slowly return to starting position'
      ],
      korean: [
        '덤벨을 앞으로 뻗은 상태로 앞으로 기울여 시작',
        '덤벨을 상부 가슴 쪽으로 당기기',
        '팔꿈치를 구부리며 상완을 어깨와 평행하게 회전',
        '견갑골을 수축하여 조이기',
        '천천히 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '2-3세트',
      intermediate: '2-3세트',
      advanced: '3세트'
    },
    reps: {
      recommended: '12-16회',
      beginner: '12-15회',
      intermediate: '14-16회',
      advanced: '12-16회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/07/dumbbell-face-pull.gif'
    },
    tags: ['어깨', '등', '덤벨', '초급자'],
    tips: {
      english: [
        'Focus on posterior deltoid activation',
        'Squeeze shoulder blades together',
        'Use light to moderate weight'
      ],
      korean: [
        '후면 삼각근 활성화에 집중',
        '견갑골을 함께 조이기',
        '가벼운에서 중간 중량 사용'
      ]
    },
    commonMistakes: {
      english: [
        'Using too much weight',
        'Not retracting shoulder blades',
        'Poor posture'
      ],
      korean: [
        '너무 무거운 중량 사용',
        '견갑골을 수축하지 않음',
        '잘못된 자세'
      ]
    },
    alternatives: ['cable-face-pull', 'reverse-fly', 'band-pull-apart']
  },

  {
    id: 'suitcase-deadlift',
    name: {
      english: 'Suitcase Deadlift',
      korean: '수트케이스 데드리프트',
      romanization: 'syuteukiseu dedeulipeuteu'
    },
    description: {
      english: 'A unilateral pulling exercise involving performing a deadlift with weights placed parallel to the side of one leg',
      korean: '한쪽 다리 옆에 평행하게 놓인 중량으로 수행하는 단측성 당기기 운동'
    },
    targetMuscles: {
      primary: ['대둔근', '햄스트링', '대퇴사두근'],
      secondary: [],
      stabilizers: ['내측/외측 복사근', '복근', '하부 허리 근육', '척주기립근', '삼각근', '전완근', '승모근', '광배근']
    },
    equipment: ['바벨', '중량 플레이트 또는 덤벨'],
    category: 'compound',
    bodyParts: ['다리', '둔부', '코어'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Place barbell beside shin of working leg',
        'Feet parallel, facing forward',
        'Hinge at hips, bend knees slightly',
        'Grasp barbell with same-side hand in pronated grip',
        'Keep torso even and balanced',
        'Drive through heels, extend knees, push hips forward',
        'Rise to standing position',
        'Slowly reverse motion, returning bar to ground'
      ],
      korean: [
        '바벨을 운동하는 다리의 정강이 옆에 놓기',
        '발을 평행하게, 앞을 향하게 하기',
        '엉덩이에서 굽히고 무릎을 약간 구부리기',
        '같은 쪽 손으로 엎어쥐기 그립으로 바벨 잡기',
        '상체를 균등하고 균형있게 유지',
        '뒤꿈치로 밀고, 무릎을 펴고, 엉덩이를 앞으로 밀기',
        '서있는 자세로 일어나기',
        '천천히 역방향으로 움직여 바를 바닥으로 돌리기'
      ]
    },
    sets: {
      recommended: '3-5세트',
      beginner: '3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '6-12회',
      beginner: '8-12회',
      intermediate: '6-10회',
      advanced: '6-8회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/08/suitcase-deadlift.gif'
    },
    tags: ['다리', '둔부', '단측성', '중급자'],
    tips: {
      english: [
        'Excellent for core stability',
        'Unilateral strength development',
        'Functional movement pattern'
      ],
      korean: [
        '코어 안정성에 뛰어남',
        '단측성 힘 발달',
        '기능적 움직임 패턴'
      ]
    },
    commonMistakes: {
      english: [
        'Leaning to one side',
        'Poor hip hinge pattern',
        'Not maintaining balanced torso'
      ],
      korean: [
        '한쪽으로 기울어지는 것',
        '잘못된 힙 힌지 패턴',
        '균형잡힌 상체를 유지하지 않음'
      ]
    },
    alternatives: ['deadlift', 'single-leg-deadlift', 'farmer-walk']
  },

  {
    id: 'pec-deck',
    name: {
      english: 'Pec Deck',
      korean: '펙 덱',
      romanization: 'pek dek'
    },
    description: {
      english: 'A machine-based isolation exercise involving drawing arms towards the midline of the body against resistance',
      korean: '저항에 대항하여 팔을 몸의 중심선 쪽으로 끌어당기는 머신 기반 고립 운동'
    },
    targetMuscles: {
      primary: ['대흉근', '소흉근'],
      secondary: [],
      stabilizers: ['전면 삼각근', '코어']
    },
    equipment: ['펙 덱 머신'],
    category: 'isolation',
    bodyParts: ['가슴'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Sit on the machine with back against the pad',
        'Grasp handles with elbows pressed against pads',
        'Brace core and keep torso upright',
        'Squeeze chest and draw handles towards each other',
        'Slowly return to starting position with arms spread out'
      ],
      korean: [
        '등을 패드에 대고 머신에 앉기',
        '팔꿈치를 패드에 대고 핸들 잡기',
        '코어에 힘주고 상체를 똑바로 유지',
        '가슴을 조이며 핸들을 서로 끌어당기기',
        '팔을 벌린 상태로 천천히 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '2-3세트',
      intermediate: '2-3세트',
      advanced: '3세트'
    },
    reps: {
      recommended: '12-18회',
      beginner: '12-15회',
      intermediate: '14-18회',
      advanced: '15-18회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/07/pec-deck.gif'
    },
    tags: ['가슴', '머신', '고립운동', '초급자'],
    tips: {
      english: [
        'Fixed range of motion for safety',
        'Reinforces arm adduction biomechanics',
        'Safer than free weight exercises'
      ],
      korean: [
        '안전을 위한 고정된 가동범위',
        '팔 내전 생체역학 강화',
        '자유중량 운동보다 안전'
      ]
    },
    commonMistakes: {
      english: [
        'Using too much weight',
        'Poor seat adjustment',
        'Not squeezing chest muscles'
      ],
      korean: [
        '너무 무거운 중량 사용',
        '잘못된 시트 조정',
        '가슴근육을 조이지 않음'
      ]
    },
    alternatives: ['cable-fly', 'dumbbell-fly', 'push-ups']
  },

  {
    id: 'nordic-curl',
    name: {
      english: 'Nordic Curl',
      korean: '노르딕 컬',
      romanization: 'noreudig keol'
    },
    description: {
      english: 'An advanced hamstring exercise with absolute emphasis on eccentric contraction',
      korean: '편심성 수축에 절대적으로 중점을 둔 고급 햄스트링 운동'
    },
    targetMuscles: {
      primary: ['햄스트링', '반건양근', '이두근 단두'],
      secondary: [],
      stabilizers: ['코어', '대둔근', '척주기립근']
    },
    equipment: ['패드 또는 베개 (선택적)', '파트너 또는 발목 고정 장치', '선택적: 저항 밴드'],
    category: 'isolation',
    bodyParts: ['다리'],
    difficulty: 'advanced',
    instructions: {
      english: [
        'Kneel on ground with feet/calves secured',
        'Form vertical line from knees to head',
        'Push hips forward, keep torso straight',
        'Slowly rotate body forward at knees',
        'Contract hamstrings to control descent',
        'Stop before touching ground or use hands to assist',
        'Pull body back to starting position'
      ],
      korean: [
        '발/종아리를 고정하고 바닥에 무릎꿇기',
        '무릎부터 머리까지 수직선 만들기',
        '엉덩이를 앞으로 밀고 상체를 곧게 유지',
        '무릎에서 천천히 몸을 앞으로 회전',
        '햄스트링을 수축하여 하강 제어',
        '바닥에 닿기 전에 멈추거나 손으로 보조',
        '몸을 시작 자세로 다시 당기기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '보조 필요',
      intermediate: '2-3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '3-8회',
      beginner: '3-5회 (보조)',
      intermediate: '5-8회',
      advanced: '6-10회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/11/nordic-hamstring-curl-movement.gif'
    },
    tags: ['햄스트링', '편심성', '고급자', '맨몸운동'],
    tips: {
      english: [
        'Focus on slow, controlled eccentric movement',
        'Use assistance if needed',
        'Build up gradually'
      ],
      korean: [
        '느리고 통제된 편심성 움직임에 집중',
        '필요시 보조 사용',
        '점진적으로 발전시키기'
      ]
    },
    commonMistakes: {
      english: [
        'Moving too fast during descent',
        'Not controlling the eccentric phase',
        'Poor knee positioning'
      ],
      korean: [
        '하강 중 너무 빠르게 움직이는 것',
        '편심성 단계를 제어하지 않음',
        '잘못된 무릎 위치'
      ]
    },
    alternatives: ['romanian-deadlift', 'leg-curl', 'glute-ham-raise']
  },

  {
    id: 'band-pull-apart',
    name: {
      english: 'Band Pull Apart',
      korean: '밴드 풀 어파트',
      romanization: 'baendeu pul eoapateu'
    },
    description: {
      english: 'A compound exercise involving multiple muscle groups - primarily shoulders and upper back',
      korean: '여러 근육군을 포함하는 복합 운동 - 주로 어깨와 상부 등'
    },
    targetMuscles: {
      primary: ['후면 삼각근', '중간 승모근', '능형근'],
      secondary: ['소원근', '대원근', '극하근'],
      stabilizers: ['대흉근', '다른 삼각근', '팔꿈치 굴곡근']
    },
    equipment: ['저항 밴드'],
    category: 'compound',
    bodyParts: ['어깨', '등'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Hold resistance band at chest-height, shoulder-width apart',
        'Chest puffed out, torso upright',
        'Pull band apart by stretching arms to sides',
        'Pull until band touches chest and arms are parallel to torso',
        'Retract shoulder blades, pinching them together',
        'Slowly return to starting position'
      ],
      korean: [
        '저항 밴드를 가슴 높이에서 어깨 너비로 잡기',
        '가슴을 펴고 상체를 똑바로 세우기',
        '팔을 옆으로 늘려 밴드를 당기기',
        '밴드가 가슴에 닿고 팔이 상체와 평행할 때까지 당기기',
        '견갑골을 수축하여 조이기',
        '천천히 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '2-3세트',
      intermediate: '2-3세트',
      advanced: '3세트'
    },
    reps: {
      recommended: '12-15회',
      beginner: '10-15회',
      intermediate: '12-18회',
      advanced: '15-20회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/08/band-pull-apart.gif'
    },
    tags: ['어깨', '등', '밴드', '웜업', '초급자'],
    tips: {
      english: [
        'Great for warm-up and rehabilitation',
        'Focus on squeezing shoulder blades',
        'Control the return movement'
      ],
      korean: [
        '웜업과 재활에 좋음',
        '견갑골 조이는 것에 집중',
        '돌아가는 움직임을 통제하기'
      ]
    },
    commonMistakes: {
      english: [
        'Using momentum instead of control',
        'Not retracting shoulder blades',
        'Poor posture'
      ],
      korean: [
        '통제 대신 반동 사용',
        '견갑골을 수축하지 않음',
        '잘못된 자세'
      ]
    },
    alternatives: ['cable-face-pull', 'reverse-fly', 'external-rotation']
  },

  {
    id: 'shoulder-push-up',
    name: {
      english: 'Shoulder Push-Up',
      korean: '숄더 푸시업',
      romanization: 'syolleo pusieop'
    },
    description: {
      english: 'A conventional push-up performed with hips raised higher than torso, forming a triangular shape',
      korean: '엉덩이를 상체보다 높게 올려 삼각형 모양을 만들며 수행하는 전통적인 푸시업'
    },
    targetMuscles: {
      primary: ['전면 삼각근', '상완삼두근', '상부 대흉근'],
      secondary: [],
      stabilizers: ['광배근', '후면/내측 삼각근', '복근', '복사근', '척주기립근']
    },
    equipment: ['없음 (맨몸 운동)'],
    category: 'compound',
    bodyParts: ['어깨', '팔', '가슴'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Start in standard push-up stance',
        'Hands slightly wider than shoulder-width',
        'Hinge at hips and raise them, creating triangle shape',
        'Lower upper body towards ground, stopping before head touches floor',
        'Push back up to starting pike position'
      ],
      korean: [
        '표준 푸시업 자세로 시작',
        '손을 어깨 너비보다 약간 넓게',
        '엉덩이에서 굽히고 들어올려 삼각형 모양 만들기',
        '머리가 바닥에 닿기 전까지 상체를 아래로 내리기',
        '시작 파이크 자세로 다시 밀어올리기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '8-15회',
      beginner: '5-10회',
      intermediate: '8-12회',
      advanced: '12-20회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/10/shoulder-push-up.gif'
    },
    tags: ['어깨', '맨몸운동', '중급자'],
    tips: {
      english: [
        'Requires at least a few months of bodyweight training',
        'Focus on shoulder strength',
        'Maintain triangle shape'
      ],
      korean: [
        '최소 몇 달의 맨몸 훈련이 필요',
        '어깨 힘에 집중',
        '삼각형 모양 유지하기'
      ]
    },
    commonMistakes: {
      english: [
        'Poor hip positioning',
        'Not maintaining pike position',
        'Going too low too quickly'
      ],
      korean: [
        '잘못된 엉덩이 위치',
        '파이크 자세를 유지하지 않음',
        '너무 빨리 너무 낮게 가는 것'
      ]
    },
    alternatives: ['handstand-push-up', 'pike-push-up', 'overhead-press']
  },

  {
    id: 'dumbbell-hack-squat',
    name: {
      english: 'Dumbbell Hack Squat',
      korean: '덤벨 핵 스쿼트',
      romanization: 'deombeol haek seukeowoteu'
    },
    description: {
      english: 'A multi-joint multi-muscle lower body exercise emphasizing quadriceps engagement',
      korean: '대퇴사두근 참여를 강조하는 다관절 다근육 하체 운동'
    },
    targetMuscles: {
      primary: ['대퇴사두근', '햄스트링', '대둔근'],
      secondary: [],
      stabilizers: ['척주기립근', '복근', '종아리근', '복사근', '전완근']
    },
    equipment: ['덤벨', '뒤꿈치 높이기 물체 (1-2인치)'],
    category: 'compound',
    bodyParts: ['다리', '둔부'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Place heel elevation object on ground',
        'Hold dumbbells at sides or in goblet grip',
        'Brace core, face head forward, keep spine neutral',
        'Point toes slightly outwards',
        'Push pelvis back and bend knees',
        'Shift weight slightly forward',
        'Descend until hamstrings are close to calves',
        'Drive through heels to return to standing position'
      ],
      korean: [
        '뒤꿈치 높이기 물체를 바닥에 놓기',
        '덤벨을 옆에서 잡거나 고블릿 그립으로 잡기',
        '코어에 힘주고, 머리를 앞으로 향하게 하고, 척추를 중립으로 유지',
        '발가락을 약간 바깥쪽으로 향하게 하기',
        '골반을 뒤로 밀고 무릎 구부리기',
        '무게를 약간 앞으로 이동',
        '햄스트링이 종아리에 가까워질 때까지 내려가기',
        '뒤꿈치로 밀어서 서있는 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '8-12회',
      beginner: '8-12회',
      intermediate: '8-10회',
      advanced: '6-10회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/09/dumbbell-hack-squat.gif'
    },
    tags: ['다리', '대퇴사두근', '덤벨', '중급자'],
    tips: {
      english: [
        'Emphasizes quadriceps more than regular squat',
        'Heel elevation helps with ankle mobility',
        'Keep weight slightly forward'
      ],
      korean: [
        '일반 스쿼트보다 대퇴사두근에 더 중점',
        '뒤꿈치 높이기가 발목 가동성에 도움',
        '무게를 약간 앞으로 유지'
      ]
    },
    commonMistakes: {
      english: [
        'Poor heel elevation setup',
        'Not maintaining forward weight shift',
        'Insufficient depth'
      ],
      korean: [
        '잘못된 뒤꿈치 높이기 설정',
        '앞쪽 무게 이동을 유지하지 않음',
        '충분하지 않은 깊이'
      ]
    },
    alternatives: ['front-squat', 'leg-press', 'hack-squat-machine']
  },

  {
    id: 'chest-press-machine',
    name: {
      english: 'Chest Press Machine',
      korean: '체스트 프레스 머신',
      romanization: 'cheseuteu peureseu meosin'
    },
    description: {
      english: 'A compound pushing exercise performed to target triceps, anterior deltoids and pectoral muscles safely',
      korean: '삼두근, 전면 삼각근, 가슴근육을 안전하게 타겟하는 복합 푸싱 운동'
    },
    targetMuscles: {
      primary: ['대흉근', '상완삼두근', '전면 삼각근'],
      secondary: [],
      stabilizers: ['내측/후면 삼각근']
    },
    equipment: ['체스트 프레스 머신'],
    category: 'compound',
    bodyParts: ['가슴', '팔', '어깨'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Adjust machine so handles align with middle of chest',
        'Sit with feet touching ground',
        'Place hands slightly wider than shoulder-width',
        'Retract shoulder blades against bench',
        'Push handles away from torso until arms are fully extended',
        'Slowly return handles to starting position'
      ],
      korean: [
        '핸들이 가슴 중앙과 정렬되도록 머신 조정',
        '발이 바닥에 닿게 하고 앉기',
        '손을 어깨 너비보다 약간 넓게 놓기',
        '견갑골을 벤치에 대고 수축하기',
        '팔이 완전히 펴질 때까지 핸들을 몸통에서 밀어내기',
        '천천히 핸들을 시작 자세로 돌리기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '6-18회',
      beginner: '10-15회',
      intermediate: '8-12회',
      advanced: '6-10회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/05/chest-press-machine.gif'
    },
    tags: ['가슴', '머신', '초급자', '안전'],
    tips: {
      english: [
        'Low-impact exercise',
        'Builds muscle mass effectively',
        'Adjustable to target different chest sections',
        'Allows greater loading and volume'
      ],
      korean: [
        '저충격 운동',
        '근육량을 효과적으로 증가',
        '다른 가슴 부위를 타겟하도록 조정 가능',
        '더 큰 하중과 볼륨 허용'
      ]
    },
    commonMistakes: {
      english: [
        'Poor machine adjustment',
        'Not retracting shoulder blades',
        'Using too much weight initially'
      ],
      korean: [
        '잘못된 머신 조정',
        '견갑골을 수축하지 않음',
        '처음에 너무 무거운 중량 사용'
      ]
    },
    alternatives: ['bench-press', 'dumbbell-press', 'push-ups']
  },

  {
    id: 'landmine-squat',
    name: {
      english: 'Landmine Squat',
      korean: '랜드마인 스쿼트',
      romanization: 'raendeumaen seukeowoteu'
    },
    description: {
      english: 'A compound lower body exercise primarily featuring hip and knee flexion in a wide squatting stance',
      korean: '넓은 스쿼트 스탠스에서 주로 엉덩이와 무릎 굽힘을 특징으로 하는 복합 하체 운동'
    },
    targetMuscles: {
      primary: ['대퇴사두근', '햄스트링', '대둔근'],
      secondary: [],
      stabilizers: ['삼각근', '가슴', '전완근', '척주기립근', '복근', '복사근']
    },
    equipment: ['바벨', '랜드마인 장치'],
    category: 'compound',
    bodyParts: ['다리', '둔부'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Insert barbell into landmine apparatus',
        'Load opposite end with moderate weight',
        'Grip loaded end at chest height',
        'Set feet shoulder-width apart',
        'Keep spine neutral, core braced',
        'Push pelvis back and bend knees simultaneously',
        'Lower until thighs are parallel to floor',
        'Push through heels to return to standing position'
      ],
      korean: [
        '바벨을 랜드마인 장치에 삽입',
        '반대쪽 끝에 적당한 중량을 설정',
        '하중이 있는 끝을 가슴 높이에서 잡기',
        '발을 어깨 너비로 벌리기',
        '척추를 중립으로 유지하고 코어에 힘주기',
        '골반을 뒤로 밀고 무릎을 동시에 구부리기',
        '허벅지가 바닥과 평행할 때까지 내리기',
        '뒤꿈치로 밀어서 서있는 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '8-12회',
      beginner: '8-12회',
      intermediate: '8-10회',
      advanced: '6-10회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/05/landmine-squat.gif'
    },
    tags: ['다리', '랜드마인', '중급자'],
    tips: {
      english: [
        'Good alternative to back squat',
        'Less spinal loading',
        'Unique resistance curve'
      ],
      korean: [
        '백 스쿼트의 좋은 대안',
        '척추 부하 감소',
        '독특한 저항 곡선'
      ]
    },
    commonMistakes: {
      english: [
        'Poor grip on landmine end',
        'Not maintaining neutral spine',
        'Insufficient depth'
      ],
      korean: [
        '랜드마인 끝의 잘못된 그립',
        '중립 척추를 유지하지 않음',
        '충분하지 않은 깊이'
      ]
    },
    alternatives: ['front-squat', 'goblet-squat', 'back-squat']
  },

  {
    id: 'deficit-deadlift',
    name: {
      english: 'Deficit Deadlift',
      korean: '데피싯 데드리프트',
      romanization: 'depissit dedeulipeuteu'
    },
    description: {
      english: 'A closed chain multi-joint resistance exercise classified as both a vertical pull and hinging movement',
      korean: '수직 당기기와 힌지 움직임으로 분류되는 닫힌 체인 다관절 저항 운동'
    },
    targetMuscles: {
      primary: ['대둔근', '햄스트링', '대퇴사두근'],
      secondary: ['광배근', '승모근', '척주기립근'],
      stabilizers: ['척주기립근', '코어', '고관절 굴곡근']
    },
    equipment: ['바벨', '높은 플랫폼/블록 (1-3인치)'],
    category: 'compound',
    bodyParts: ['다리', '둔부', '등'],
    difficulty: 'advanced',
    instructions: {
      english: [
        'Stand on elevated platform in preferred stance (sumo or conventional)',
        'Position loaded bar in front of platform',
        'Lower hips slightly lower than normal deadlift position',
        'Grip bar with neutral spine',
        'Brace core, face forward, chest out',
        'Drive through heels, pull bar upwards against body',
        'Straighten knees and pelvis',
        'Stand erect',
        'Lower bar back to floor'
      ],
      korean: [
        '선호하는 스탠스(스모 또는 컨벤셔널)로 높은 플랫폼에 서기',
        '하중이 있는 바를 플랫폼 앞에 위치시키기',
        '일반 데드리프트 자세보다 엉덩이를 약간 더 낮게 하기',
        '중립 척추로 바 잡기',
        '코어에 힘주고, 앞을 보고, 가슴 펴기',
        '뒤꿈치로 밀고, 바를 몸에 대고 위로 당기기',
        '무릎과 골반을 곧게 펴기',
        '똑바로 서기',
        '바를 바닥으로 다시 내리기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '사용 불권장',
      intermediate: '3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '3-6회',
      beginner: '사용 불권장',
      intermediate: '3-5회',
      advanced: '3-6회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/10/deficit-deadlift.gif'
    },
    tags: ['데드리프트', '고급자', '플랫폼'],
    tips: {
      english: [
        'Use 60-70% of traditional deadlift 1RM',
        'Increases range of motion',
        'Builds strength off the floor'
      ],
      korean: [
        '전통적인 데드리프트 1RM의 60-70% 사용',
        '가동범위 증가',
        '바닥에서의 힘 발달'
      ]
    },
    commonMistakes: {
      english: [
        'Platform too high for skill level',
        'Using too much weight',
        'Poor starting position'
      ],
      korean: [
        '기술 수준에 비해 너무 높은 플랫폼',
        '너무 무거운 중량 사용',
        '잘못된 시작 자세'
      ]
    },
    alternatives: ['deadlift', 'romanian-deadlift', 'stiff-leg-deadlift']
  },

  {
    id: 'arnold-press',
    name: {
      english: 'Arnold Press',
      korean: '아놀드 프레스',
      romanization: 'anoldeu peuleseu'
    },
    description: {
      english: 'A shoulder exercise that combines shoulder press with rotation, targeting all three deltoid heads',
      korean: '어깨 프레스와 회전을 결합하여 삼각근의 세 부위를 모두 타겟하는 어깨 운동'
    },
    targetMuscles: {
      primary: ['전면삼각근', '중간삼각근', '후면삼각근'],
      secondary: ['상완이두근', '상완삼두근', '전거근'],
      stabilizers: ['승모근', '가슴근', '이두근']
    },
    equipment: ['덤벨'],
    category: 'compound',
    bodyParts: ['어깨', '팔'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Start with dumbbells at shoulder height, palms facing inwards',
        'Push dumbbells upward while simultaneously rotating wrists',
        'Extend arms overhead with palms facing forward',
        'Slowly lower dumbbells back to starting position, rotating wrists'
      ],
      korean: [
        '덤벨을 어깨 높이에서 손바닥이 안쪽을 향하게 하여 시작',
        '손목을 동시에 회전시키면서 덤벨을 위로 밀어올리기',
        '손바닥이 앞을 향하게 하여 팔을 머리 위로 완전히 펴기',
        '손목을 회전시키며 천천히 시작 자세로 덤벨 내리기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4세트'
    },
    reps: {
      recommended: '10-12회',
      beginner: '8-10회',
      intermediate: '10-12회',
      advanced: '12-15회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/04/arnold-presses.gif'
    },
    tags: ['어깨', '덤벨', '복합운동', '중급자', '삼각근'],
    tips: {
      english: [
        'Perform arm extension and wrist rotation simultaneously',
        'Keep chest pushed out and core braced',
        'Avoid locking out elbows completely'
      ],
      korean: [
        '팔 신전과 손목 회전을 동시에 수행',
        '가슴을 내밀고 코어에 힘주고 유지',
        '팔꿈치를 완전히 고정하지 말기'
      ]
    },
    commonMistakes: {
      english: [
        'Incorrect starting position',
        'Curving upper back',
        'Jutting neck forward',
        'Asynchronous wrist rotation',
        'Locking out elbows'
      ],
      korean: [
        '잘못된 시작 자세',
        '등 상부를 구부림',
        '목을 앞으로 빼기',
        '비동기적 손목 회전',
        '팔꿈치 완전 고정'
      ]
    },
    alternatives: ['dumbbell-shoulder-press', 'kettlebell-press', 'military-press']
  },

  {
    id: 'board-bench-press',
    name: {
      english: 'Board Bench Press',
      korean: '보드 벤치 프레스',
      romanization: 'bodeu benchi peuleseu'
    },
    description: {
      english: 'A bench press variation using boards to limit range of motion and focus on lockout strength',
      korean: '보드를 사용하여 가동범위를 제한하고 락아웃 힘에 집중하는 벤치프레스 변형'
    },
    targetMuscles: {
      primary: ['상완삼두근', '가슴근', '전면삼각근'],
      secondary: ['중간삼각근', '후면삼각근', '전거근', '승모근'],
      stabilizers: ['가슴근', '삼각근', '삼두근']
    },
    equipment: ['바벨', '나무 보드/블록'],
    category: 'compound',
    bodyParts: ['가슴', '팔', '어깨'],
    difficulty: 'advanced',
    instructions: {
      english: [
        'Lie on bench with boards placed on chest',
        'Grip bar shoulder-width apart',
        'Unrack bar with arms extended',
        'Lower bar slowly to boards',
        'Stop bar completely on boards',
        'Drive bar upward explosively to lockout'
      ],
      korean: [
        '가슴에 보드를 놓고 벤치에 눕기',
        '어깨 너비로 바 잡기',
        '팔을 펴서 바를 랙에서 빼기',
        '바를 보드까지 천천히 내리기',
        '보드에서 바를 완전히 정지',
        '락아웃까지 바를 폭발적으로 위로 밀기'
      ]
    },
    sets: {
      recommended: '3-5세트',
      beginner: '추천하지 않음',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '3-6회',
      beginner: '추천하지 않음',
      intermediate: '4-6회',
      advanced: '3-5회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/04/board-chest-press.gif'
    },
    tags: ['가슴', '바벨', '복합운동', '고급자', '파워리프팅'],
    tips: {
      english: [
        'Select board height based on sticking point',
        'Maintain proper bench arch',
        'Control bar descent',
        'Focus on explosive upward movement'
      ],
      korean: [
        '스티킹 포인트에 맞는 보드 높이 선택',
        '적절한 벤치 아치 유지',
        '바 하강 제어',
        '폭발적인 상승 움직임에 집중'
      ]
    },
    commonMistakes: {
      english: [
        'Using incorrect board height',
        'Failing to secure boards',
        'Dropping bar onto boards',
        'Reducing lower back arch'
      ],
      korean: [
        '잘못된 보드 높이 사용',
        '보드 고정 실패',
        '바를 보드에 떨어뜨리기',
        '허리 아치 감소'
      ]
    },
    alternatives: ['pin-press', 'floor-press', 'close-grip-bench-press']
  },

  {
    id: 'spider-curl',
    name: {
      english: 'Spider Curl',
      korean: '스파이더 컬',
      romanization: 'seupaideo keol'
    },
    description: {
      english: 'An isolation bicep exercise performed on an incline bench to eliminate momentum and focus on the short head',
      korean: '인클라인 벤치에서 수행하여 관성을 제거하고 이두근 단두에 집중하는 고립 운동'
    },
    targetMuscles: {
      primary: ['상완이두근 (특히 단두)'],
      secondary: [],
      stabilizers: ['전완근']
    },
    equipment: ['인클라인 벤치', '덤벨'],
    category: 'isolation',
    bodyParts: ['팔'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Set incline bench between 30-60 degrees',
        'Lie chest-down on bench with head hanging over top',
        'Hold dumbbells with arms fully extended beneath torso',
        'Curl weights towards back of bench',
        'Slowly lower weights back to starting position'
      ],
      korean: [
        '인클라인 벤치를 30-60도로 설정',
        '벤치에 가슴을 대고 머리를 상단 위로 내려 눕기',
        '몸통 아래로 팔을 완전히 펴서 덤벨 잡기',
        '벤치 뒤쪽으로 덤벨 컬링하기',
        '천천히 시작 자세로 덤벨 내리기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4세트'
    },
    reps: {
      recommended: '10-15회',
      beginner: '10-12회',
      intermediate: '12-15회',
      advanced: '15-18회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/10/spider-curls.gif'
    },
    tags: ['팔', '덤벨', '고립운동', '초급자', '이두근'],
    tips: {
      english: [
        'Keep elbows stationary throughout movement',
        'Perform with slow, controlled tempo',
        'Use lighter weights than standard bicep curl'
      ],
      korean: [
        '동작 내내 팔꿈치를 고정하여 유지',
        '천천히 제어된 템포로 수행',
        '일반 이두컬보다 가벼운 중량 사용'
      ]
    },
    commonMistakes: {
      english: [
        'Incorrect bench angle',
        'Swinging upper arms or elbows',
        'Insufficient range of motion',
        'Performing repetitions too quickly'
      ],
      korean: [
        '잘못된 벤치 각도',
        '상완이나 팔꿈치 흔들기',
        '불충분한 가동범위',
        '너무 빠른 반복 수행'
      ]
    },
    alternatives: ['incline-curls', 'concentration-curls', 'preacher-curls']
  },

  {
    id: 'dumbbell-squat',
    name: {
      english: 'Dumbbell Squat',
      korean: '덤벨 스쿼트',
      romanization: 'deombeol seukeowoteu'
    },
    description: {
      english: 'A compound lower body exercise using dumbbells for resistance, targeting quads, glutes, and hamstrings',
      korean: '덤벨을 저항으로 사용하여 대퇴사두근, 둔근, 햄스트링을 타겟하는 하체 복합운동'
    },
    targetMuscles: {
      primary: ['대퇴사두근', '대둔근', '햄스트링'],
      secondary: [],
      stabilizers: ['코어', '척추기립근', '전완근']
    },
    equipment: ['덤벨'],
    category: 'compound',
    bodyParts: ['다리'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Stand with feet shoulder-width apart',
        'Hold dumbbells at sides or racked on shoulders',
        'Keep torso upright and core braced',
        'Push hips back and bend knees',
        'Lower until hip crease is parallel to knee top',
        'Drive through heels to return to standing position'
      ],
      korean: [
        '발을 어깨 너비로 벌리고 서기',
        '덤벨을 옆구리에 들거나 어깨에 올려두기',
        '상체를 똑바로 하고 코어에 힘주기',
        '엉덩이를 뒤로 밀고 무릎 구부리기',
        '엉덩이 주름이 무릎 상단과 평행할 때까지 내리기',
        '뒤꿈치로 밀어 서있는 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4세트'
    },
    reps: {
      recommended: '8-12회',
      beginner: '8-10회',
      intermediate: '10-12회',
      advanced: '12-15회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/11/dumbbell-squat.gif'
    },
    tags: ['다리', '덤벨', '복합운동', '초급자', '스쿼트'],
    tips: {
      english: [
        'Maintain neutral spine',
        'Keep chest up',
        'Control descent speed',
        'Breathe properly'
      ],
      korean: [
        '중립적인 척추 유지',
        '가슴을 위로 유지',
        '하강 속도 제어',
        '올바른 호흡'
      ]
    },
    commonMistakes: {
      english: [
        'Rounding the back',
        'Failing to brace core',
        'Hanging head forward',
        'Lowering too quickly',
        'Knees caving inward'
      ],
      korean: [
        '등을 둥글게 굽히기',
        '코어에 힘주기 실패',
        '머리를 앞으로 숙이기',
        '너무 빠르게 내리기',
        '무릎이 안쪽으로 굽기'
      ]
    },
    alternatives: ['goblet-squat', 'dumbbell-deadlift', 'dumbbell-split-squat']
  },

  {
    id: 'yates-row',
    name: {
      english: 'Yates Row',
      korean: '예이츠 로우',
      romanization: 'yeicheu row'
    },
    description: {
      english: 'A barbell rowing exercise with underhand grip and 45-degree torso angle for targeting the lats',
      korean: '언더핸드 그립과 45도 상체 각도로 광배근을 타겟하는 바벨 로잉 운동'
    },
    targetMuscles: {
      primary: ['광배근', '하부승모근', '능형근', '대원근', '상완이두근'],
      secondary: [],
      stabilizers: ['코어', '척추기립근', '후면삼각근', '상완근', '완요골근']
    },
    equipment: ['바벨'],
    category: 'compound',
    bodyParts: ['등', '팔'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Stand with slightly bent knees',
        'Hinge torso forward at 45-degree angle',
        'Grip barbell with underhand (supinated) grip at shoulder-width',
        'Brace core and maintain neutral spine',
        'Pull barbell towards base of ribcage',
        'Retract shoulder blades while pulling',
        'Slowly return to starting position'
      ],
      korean: [
        '무릎을 살짝 구부리고 서기',
        '상체를 45도 각도로 앞으로 굽히기',
        '어깨 너비로 언더핸드(회외) 그립으로 바벨 잡기',
        '코어에 힘주고 중립적인 척추 유지',
        '바벨을 갈비뼈 아래쪽으로 당기기',
        '당기면서 어깨뼈를 뒤로 모으기',
        '천천히 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4세트'
    },
    reps: {
      recommended: '8-12회',
      beginner: '8-10회',
      intermediate: '10-12회',
      advanced: '12-15회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/08/yates-row.gif'
    },
    tags: ['등', '바벨', '복합운동', '중급자', '광배근'],
    tips: {
      english: [
        'Avoid using legs for momentum',
        'Focus on back muscles, not biceps',
        'Maintain neutral spine',
        'Use controlled movements'
      ],
      korean: [
        '다리를 사용한 반동 피하기',
        '이두근이 아닌 등 근육에 집중',
        '중립적인 척추 유지',
        '제어된 움직임 사용'
      ]
    },
    commonMistakes: {
      english: [
        'Insufficient range of motion',
        'Rounding upper/lower back',
        'Overusing biceps',
        'Internal shoulder rotation',
        'Incorrect torso angle'
      ],
      korean: [
        '불충분한 가동범위',
        '상부/하부 등을 굽히기',
        '이두근 과다 사용',
        '어깨 내회전',
        '잘못된 상체 각도'
      ]
    },
    alternatives: ['pendlay-row', 'barbell-row', 'chin-ups']
  },

  {
    id: 'cable-row',
    name: {
      english: 'Cable Row',
      korean: '케이블 로우',
      romanization: 'keibeul row'
    },
    description: {
      english: 'A seated rowing exercise using cable machine to target the back muscles and rear delts',
      korean: '케이블 머신을 사용하여 등 근육과 후면 삼각근을 타겟하는 앉은 로잉 운동'
    },
    targetMuscles: {
      primary: ['광배근', '하부승모근', '능형근', '대원근', '소원근'],
      secondary: ['후면삼각근', '팔꿈치굴근', '상부승모근'],
      stabilizers: ['코어', '척추기립근', '중간삼각근']
    },
    equipment: ['케이블 머신'],
    category: 'compound',
    bodyParts: ['등'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Sit facing cable pulley',
        'Place feet on footplates',
        'Grip handle with double overhand grip',
        'Keep shoulders neutral, core braced',
        'Pull handle towards chest/sternum',
        'Squeeze shoulder blades together',
        'Slowly return to starting position'
      ],
      korean: [
        '케이블 풀리를 향해 앉기',
        '발을 발판에 올리기',
        '더블 오버핸드 그립으로 핸들 잡기',
        '어깨를 중립으로, 코어에 힘주기',
        '핸들을 가슴/흉골 쪽으로 당기기',
        '어깨뼈를 함께 조이기',
        '천천히 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4세트'
    },
    reps: {
      recommended: '10-15회',
      beginner: '10-12회',
      intermediate: '12-15회',
      advanced: '15-18회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/09/cable-row.gif'
    },
    tags: ['등', '케이블', '복합운동', '초급자', '광배근'],
    tips: {
      english: [
        'Avoid jerking torso',
        'Keep elbows close to body',
        'Maintain full range of motion',
        'Avoid rounding upper back'
      ],
      korean: [
        '상체를 급작스럽게 움직이지 말기',
        '팔꿈치를 몸에 가깝게 유지',
        '완전한 가동범위 유지',
        '상부 등을 굽히지 말기'
      ]
    },
    commonMistakes: {
      english: [
        'Using excessive momentum',
        'Pulling too high',
        'Internal shoulder rotation',
        'Insufficient range of motion'
      ],
      korean: [
        '과도한 반동 사용',
        '너무 높게 당기기',
        '어깨 내회전',
        '불충분한 가동범위'
      ]
    },
    alternatives: ['lat-pulldown', 'barbell-row', 'inverted-row']
  },

  {
    id: 'zercher-squat',
    name: {
      english: 'Zercher Squat',
      korean: '저처 스쿼트',
      romanization: 'jeocheo seukeowoteu'
    },
    description: {
      english: 'A squat variation holding the barbell in the crook of the elbows, emphasizing core and leg strength',
      korean: '팔꿈치 안쪽에 바벨을 올려두고 수행하여 코어와 다리 힘을 강조하는 스쿼트 변형'
    },
    targetMuscles: {
      primary: ['대퇴사두근', '대둔근', '햄스트링'],
      secondary: ['코어', '척추기립근'],
      stabilizers: ['상완이두근', '전면삼각근']
    },
    equipment: ['바벨'],
    category: 'compound',
    bodyParts: ['다리', '코어'],
    difficulty: 'advanced',
    instructions: {
      english: [
        'Unrack barbell into crook of elbows',
        'Upper arms close to torso',
        'Feet wider than shoulder-width',
        'Toes pointing forward',
        'Brace core, maintain neutral spine',
        'Bend knees, push pelvis back',
        'Squat to parallel or lower',
        'Drive through heels to return to start'
      ],
      korean: [
        '바벨을 팔꿈치 안쪽에 올려두고 랙에서 빼기',
        '상완을 몸통에 가깝게 유지',
        '발을 어깨보다 넓게 벌리기',
        '발가락을 앞쪽으로 향하게',
        '코어에 힘주고 중립적인 척추 유지',
        '무릎을 구부리고 골반을 뒤로 밀기',
        '평행선 또는 더 낮게 스쿼트',
        '뒤꿈치로 밀어 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '추천하지 않음',
      intermediate: '2-3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '6-10회',
      beginner: '추천하지 않음',
      intermediate: '6-8회',
      advanced: '8-10회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/03/zercher-squat.gif'
    },
    tags: ['다리', '바벨', '복합운동', '고급자', '코어'],
    tips: {
      english: [
        'Keep torso vertical',
        'Avoid curling bar',
        'Do not round back',
        'Use wider stance than conventional squat'
      ],
      korean: [
        '상체를 수직으로 유지',
        '바를 컬링하지 말기',
        '등을 굽히지 말기',
        '일반 스쿼트보다 넓은 스탠스 사용'
      ]
    },
    commonMistakes: {
      english: [
        'Curling the bar',
        'Rounding lower/middle back',
        'Excessively narrow stance',
        'Tracking knees too far forward'
      ],
      korean: [
        '바를 컬링하기',
        '하부/중부 등을 굽히기',
        '지나치게 좁은 스탠스',
        '무릎을 너무 앞으로 추적'
      ]
    },
    alternatives: ['front-squat', 'goblet-squat', 'hack-squat']
  },

  {
    id: 'incline-barbell-bench-press',
    name: {
      english: 'Incline Barbell Bench Press',
      korean: '인클라인 바벨 벤치 프레스',
      romanization: 'inklain babeol benchi peuleseu'
    },
    description: {
      english: 'An upper chest focused bench press performed on an inclined bench to target the clavicular head',
      korean: '쇄골부를 타겟하기 위해 인클라인 벤치에서 수행하는 상부 가슴 중점 벤치 프레스'
    },
    targetMuscles: {
      primary: ['상부가슴 (대흉근 쇄골부)'],
      secondary: ['전면삼각근', '상완삼두근'],
      stabilizers: ['코어']
    },
    equipment: ['바벨', '인클라인 벤치'],
    category: 'compound',
    bodyParts: ['가슴', '어깨', '팔'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Set incline bench between 30-45 degrees',
        'Lie on bench with scapula retracted and lower back arched',
        'Grip barbell shoulder-width apart',
        'Unrack bar and lower to mid-sternum',
        'Touch bar to chest, then press back to starting position'
      ],
      korean: [
        '인클라인 벤치를 30-45도로 설정',
        '어깨뼈를 뒤로 모으고 허리를 아치형으로 하여 벤치에 눕기',
        '어깨 너비로 바벨 잡기',
        '바를 랙에서 빼고 가슴 중앙으로 내리기',
        '바를 가슴에 터치한 후 시작 자세로 프레스'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '8-12회',
      beginner: '8-10회',
      intermediate: '8-12회',
      advanced: '6-10회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/09/barbell-incline-bench-press.gif'
    },
    tags: ['가슴', '바벨', '복합운동', '중급자', '상부가슴'],
    tips: {
      english: [
        'Keep shoulder blades pinned to bench',
        'Maintain consistent bar path',
        'Keep feet planted or raised',
        'Tuck chin and face upwards'
      ],
      korean: [
        '어깨뼈를 벤치에 고정하여 유지',
        '일관된 바 경로 유지',
        '발을 땅에 두거나 올리기',
        '턱을 당기고 위를 향하기'
      ]
    },
    commonMistakes: {
      english: [
        'Incorrect bar touchpoint',
        'Winging scapula',
        'Raising hips off bench',
        'Extending neck forward'
      ],
      korean: [
        '잘못된 바 터치 지점',
        '어깨뼈 벌리기',
        '엉덩이를 벤치에서 들기',
        '목을 앞으로 내밀기'
      ]
    },
    alternatives: ['chest-press-machine', 'overhead-press', 'cable-crossover']
  },

  {
    id: 'upright-row',
    name: {
      english: 'Upright Row',
      korean: '업라이트 로우',
      romanization: 'eobeuraiteeu row'
    },
    description: {
      english: 'A shoulder exercise performed by pulling a bar vertically to chin level, targeting delts and traps',
      korean: '바를 턱 높이까지 수직으로 당겨 삼각근과 승모근을 타겟하는 어깨 운동'
    },
    targetMuscles: {
      primary: ['전면삼각근', '중간삼각근', '상부승모근'],
      secondary: ['능형근', '하부승모근'],
      stabilizers: ['후면삼각근', '상완이두근']
    },
    equipment: ['EZ바', '바벨', '덤벨', '케틀벨'],
    category: 'compound',
    bodyParts: ['어깨', '등'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Grip bar at front of torso with double-overhand grip',
        'Keep feet stable, knees locked, torso vertical',
        'Bend elbows and draw bar towards chin',
        'Point elbows out to sides during pull',
        'Raise bar until upper arms are above shoulders',
        'Slowly lower bar back to starting position'
      ],
      korean: [
        '몸통 앞에서 더블 오버핸드 그립으로 바 잡기',
        '발을 안정적으로, 무릎을 고정하고 상체를 수직으로 유지',
        '팔꿈치를 구부리며 바를 턱 쪽으로 당기기',
        '당기는 동안 팔꿈치를 옆으로 향하게',
        '상완이 어깨 위에 올 때까지 바를 올리기',
        '천천히 시작 자세로 바를 내리기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4세트'
    },
    reps: {
      recommended: '8-15회',
      beginner: '8-12회',
      intermediate: '10-15회',
      advanced: '12-20회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/10/barbell-upright-row-standing.gif'
    },
    tags: ['어깨', '바벨', '복합운동', '중급자', '승모근'],
    tips: {
      english: [
        'Keep upper back and neck neutral',
        'Avoid excessive shoulder internal rotation',
        'Use EZ-curl bar to reduce shoulder impingement risk'
      ],
      korean: [
        '상부 등과 목을 중립으로 유지',
        '과도한 어깨 내회전 피하기',
        'EZ바를 사용하여 어깨 충돌 위험 감소'
      ]
    },
    commonMistakes: {
      english: [
        'Pointing elbows forward',
        'Hands placed too narrow',
        'Excessive internal shoulder rotation',
        'Poor upper back/neck curvature'
      ],
      korean: [
        '팔꿈치를 앞으로 향하게 하기',
        '손을 너무 좁게 놓기',
        '과도한 어깨 내회전',
        '상부 등/목의 잘못된 곡선'
      ]
    },
    alternatives: ['dumbbell-lateral-raise', 'cable-face-pull', 'shrugs']
  },

  {
    id: 'inverted-row',
    name: {
      english: 'Inverted Row',
      korean: '인버티드 로우',
      romanization: 'inbeotideu row'
    },
    description: {
      english: 'A horizontal bodyweight pulling exercise performed under a bar, targeting the back muscles',
      korean: '바 아래에서 수행하는 수평 자중 당기기 운동으로 등 근육을 타겟하는 운동'
    },
    targetMuscles: {
      primary: ['광배근', '대원근', '소원근', '승모근', '능형근'],
      secondary: ['상완이두근', '상완근', '완요골근', '후면삼각근'],
      stabilizers: ['복근', '전면/측면삼각근', '흉근']
    },
    equipment: ['스미스 머신', '랙드 바벨', '평행봉', '저항 밴드'],
    category: 'compound',
    bodyParts: ['등', '팔'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Position chest beneath bar, facing upwards',
        'Hands shoulder-width apart in pronated grip',
        'Extend legs fully',
        'Contract core and back muscles',
        'Pull upper body upwards by bending elbows',
        'Bring chest to bar',
        'Slowly lower back to starting position'
      ],
      korean: [
        '바 아래 가슴을 위치시키고 위를 향해 눕기',
        '어깨 너비로 순수 그립으로 손 놓기',
        '다리를 완전히 펴기',
        '코어와 등 근육에 힘주기',
        '팔꿈치를 구부려 상체를 위로 당기기',
        '가슴을 바에 가져다 대기',
        '천천히 시작 자세로 내리기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4세트'
    },
    reps: {
      recommended: '8-15회',
      beginner: '8-12회',
      intermediate: '12-15회',
      advanced: '15-20회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/03/inverted-row.gif'
    },
    tags: ['등', '자중', '복합운동', '초급자', '광배근'],
    tips: {
      english: [
        'Keep legs straight throughout movement',
        'Maintain bar at chest level',
        'Use shoulder-width grip',
        'Keep elbows close to body'
      ],
      korean: [
        '동작 내내 다리를 곧게 유지',
        '바를 가슴 높이에 유지',
        '어깨 너비 그립 사용',
        '팔꿈치를 몸에 가깝게 유지'
      ]
    },
    commonMistakes: {
      english: [
        'Bending knees during exercise',
        'Incorrect bar positioning',
        'Incorrect grip width',
        'Flaring elbows excessively'
      ],
      korean: [
        '운동 중 무릎 구부리기',
        '잘못된 바 위치',
        '잘못된 그립 너비',
        '팔꿈치를 과도하게 벌리기'
      ]
    },
    alternatives: ['lat-pulldown', 'cable-row', 'pull-ups']
  },

  {
    id: 'bulgarian-split-squat',
    name: {
      english: 'Bulgarian Split Squat',
      korean: '불가리안 스플릿 스쿼트',
      romanization: 'bulgarian seupeullit seukeowoteu'
    },
    description: {
      english: 'A unilateral lower body exercise with rear foot elevated, emphasizing single leg strength and stability',
      korean: '뒷발을 올리고 수행하는 단측 하체 운동으로 한쪽 다리 힘과 안정성을 강조하는 운동'
    },
    targetMuscles: {
      primary: ['대퇴사두근'],
      secondary: ['대둔근', '햄스트링'],
      stabilizers: ['코어', '척추기립근', '고관절굴근', '종아리근']
    },
    equipment: ['벤치 또는 높은 플랫폼'],
    category: 'compound',
    bodyParts: ['다리'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Stand facing away from a bench, feet slightly wider than hip-width',
        'Place one foot behind you on the bench, sole up',
        'Shift weight to standing leg',
        'Bend both knees simultaneously',
        'Lower until both knees are at 90-degree angles',
        'Drive through heel to return to starting position'
      ],
      korean: [
        '벤치에서 등을 돌리고 서서 발을 엉덩이보다 약간 넓게',
        '한 발을 뒤의 벤치에 발바닥이 위로 향하게 올리기',
        '체중을 서있는 다리로 이동',
        '양쪽 무릎을 동시에 구부리기',
        '양쪽 무릎이 90도 각도가 될 때까지 내리기',
        '뒤꿈치로 밀어 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4세트'
    },
    reps: {
      recommended: '8-12회 (각 다리)',
      beginner: '8-10회 (각 다리)',
      intermediate: '10-12회 (각 다리)',
      advanced: '12-15회 (각 다리)'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/08/bodyweight-bulgarian-split-squat.gif'
    },
    tags: ['다리', '자중', '복합운동', '중급자', '단측운동'],
    tips: {
      english: [
        'Keep torso upright',
        'Ensure knee tracks in line with toes',
        'Maintain neutral spine'
      ],
      korean: [
        '상체를 똑바로 유지',
        '무릎이 발가락과 일직선으로 움직이도록',
        '중립적인 척추 유지'
      ]
    },
    commonMistakes: {
      english: [
        'Leaning forward excessively',
        'Placing too much weight on rear foot',
        'Knee caving inward',
        'Stepping too close to bench'
      ],
      korean: [
        '과도하게 앞으로 기울이기',
        '뒷발에 너무 많은 체중 두기',
        '무릎이 안쪽으로 굽기',
        '벤치에 너무 가깝게 서기'
      ]
    },
    alternatives: ['split-squat', 'lunges', 'single-leg-squat']
  },

  {
    id: 'overhead-tricep-stretch',
    name: {
      english: 'Overhead Tricep Stretch',
      korean: '오버헤드 삼두근 스트레칭',
      romanization: 'obeohedeu samdugeun seuteuleiching'
    },
    description: {
      english: 'A static stretch targeting the triceps long head by reaching behind the head',
      korean: '머리 뒤로 팔을 뻗어 삼두근 장두를 타겟하는 정적 스트레칭'
    },
    targetMuscles: {
      primary: ['상완삼두근 (장두)'],
      secondary: ['전면삼각근', '어깨관절'],
      stabilizers: []
    },
    equipment: ['없음'],
    category: 'isolation',
    bodyParts: ['팔', '어깨'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Stand or sit upright',
        'Extend one arm upwards',
        'Bend the elbow behind your head',
        'Use opposite hand to press elbow downward or grip bent arm\'s hand',
        'Hold stretch for up to 30 seconds',
        'Switch to opposite arm'
      ],
      korean: [
        '똑바로 서거나 앉기',
        '한 팔을 위로 뻗기',
        '팔꿈치를 머리 뒤로 구부리기',
        '반대 손으로 팔꿈치를 아래로 누르거나 구부린 팔의 손 잡기',
        '최대 30초간 스트레칭 유지',
        '반대 팔로 교체'
      ]
    },
    sets: {
      recommended: '각 팔 30초 유지',
      beginner: '각 팔 20-30초',
      intermediate: '각 팔 30초',
      advanced: '각 팔 30-45초'
    },
    reps: {
      recommended: '1-2회 (각 팔)',
      beginner: '1회 (각 팔)',
      intermediate: '1-2회 (각 팔)',
      advanced: '2-3회 (각 팔)'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/08/overhead-tricep-stretch.gif'
    },
    tags: ['팔', '스트레칭', '정적스트레칭', '초급자', '삼두근'],
    tips: {
      english: [
        'Keep head facing forward',
        'Keep shoulder relaxed',
        'Maintain vertical torso alignment'
      ],
      korean: [
        '머리를 앞쪽으로 향하게 유지',
        '어깨를 편안하게 유지',
        '수직 상체 정렬 유지'
      ]
    },
    commonMistakes: {
      english: [
        'Pushing upper arm past shoulder joint',
        'Leaning torso backwards',
        'Turning head to the side'
      ],
      korean: [
        '상완을 어깨관절 너머로 밀기',
        '상체를 뒤로 기울이기',
        '머리를 옆으로 돌리기'
      ]
    },
    alternatives: ['horizontal-tricep-stretch', 'tricep-towel-stretch', 'wall-tricep-stretch']
  },

  {
    id: 'barbell-decline-bench-press',
    name: {
      english: 'Barbell Decline Bench Press',
      korean: '바벨 디클라인 벤치 프레스',
      romanization: 'babeol diklain benchi peuleseu'
    },
    description: {
      english: 'A decline bench press variation targeting the lower chest with a downward bench angle',
      korean: '하향 벤치 각도로 하부 가슴을 타겟하는 디클라인 벤치 프레스 변형'
    },
    targetMuscles: {
      primary: ['하부가슴 (대흉근 흉늑부)'],
      secondary: ['상완삼두근', '상완이두근', '전면삼각근'],
      stabilizers: ['전거근', '중간삼각근', '후면삼각근']
    },
    equipment: ['바벨', '디클라인 벤치'],
    category: 'compound',
    bodyParts: ['가슴', '팔', '어깨'],
    difficulty: 'advanced',
    instructions: {
      english: [
        'Set bench at 15-35 degree decline angle',
        'Lie chest-up on bench, hook feet into padded safeties',
        'Retract shoulder blades',
        'Grip barbell slightly wider than shoulder-width',
        'Lower bar to chest between diaphragm and clavicles',
        'Push bar back up by extending arms and contracting chest muscles'
      ],
      korean: [
        '벤치를 15-35도 디클라인 각도로 설정',
        '벤치에 가슴을 위로 하고 눕고 발을 패드된 안전장치에 걸기',
        '어깨뼈를 뒤로 모으기',
        '어깨보다 약간 넓게 바벨 잡기',
        '바를 횡격막과 쇄골 사이 가슴으로 내리기',
        '팔을 펴고 가슴근육을 수축하여 바를 위로 밀기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '추천하지 않음',
      intermediate: '2-3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '5-16회',
      beginner: '추천하지 않음',
      intermediate: '8-12회',
      advanced: '5-10회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/07/barbell-decline-bench-press.gif'
    },
    tags: ['가슴', '바벨', '복합운동', '고급자', '하부가슴'],
    tips: {
      english: [
        'Keep elbows close to torso',
        'Maintain linear bar path',
        'Focus on lower chest muscle engagement'
      ],
      korean: [
        '팔꿈치를 몸통에 가깝게 유지',
        '직선적인 바 경로 유지',
        '하부 가슴근육 참여에 집중'
      ]
    },
    commonMistakes: {
      english: [
        'Excessive internal shoulder rotation',
        'Splaying elbows outwards',
        'Incorrect bar touch point',
        'Curved bar path'
      ],
      korean: [
        '과도한 어깨 내회전',
        '팔꿈치를 밖으로 벌리기',
        '잘못된 바 터치 지점',
        '곡선형 바 경로'
      ]
    },
    alternatives: ['weighted-chest-dips', 'floor-press', 'cable-crossover-low']
  },

  {
    id: 'barbell-wrist-curl',
    name: {
      english: 'Barbell Wrist Curl',
      korean: '바벨 손목 컬',
      romanization: 'babeol sonmok keol'
    },
    description: {
      english: 'An isolation exercise targeting the wrist flexors and forearm muscles for grip strength',
      korean: '그립 힘을 위해 손목 굴근과 전완근을 타겟하는 고립 운동'
    },
    targetMuscles: {
      primary: ['손목굴근'],
      secondary: ['전완근'],
      stabilizers: []
    },
    equipment: ['바벨'],
    category: 'isolation',
    bodyParts: ['팔'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Sit with wrists resting on knees',
        'Hold barbell with underhand grip',
        'Hands should hang loosely off knees',
        'Contract forearm muscles',
        'Curl hands inwards',
        'Slowly return to starting position'
      ],
      korean: [
        '손목을 무릎에 올리고 앉기',
        '언더핸드 그립으로 바벨 잡기',
        '손이 무릎에서 느슨하게 떨어지게',
        '전완근에 힘주기',
        '손을 안쪽으로 컬링하기',
        '천천히 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '2세트',
      intermediate: '2-3세트',
      advanced: '3세트'
    },
    reps: {
      recommended: '15-25회',
      beginner: '15-20회',
      intermediate: '20-25회',
      advanced: '25-30회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/07/barbell-wrist-curl.gif'
    },
    tags: ['팔', '바벨', '고립운동', '초급자', '전완근'],
    tips: {
      english: [
        'Perform slowly and controlled',
        'Maintain neutral wrist alignment',
        'Avoid excessive momentum'
      ],
      korean: [
        '천천히 제어된 동작으로 수행',
        '중립적인 손목 정렬 유지',
        '과도한 반동 피하기'
      ]
    },
    commonMistakes: {
      english: [
        'Raising wrists or elbows',
        'Bending wrists to sides',
        'Using excessive momentum',
        'Not supporting wrists properly'
      ],
      korean: [
        '손목이나 팔꿈치 들어올리기',
        '손목을 옆으로 구부리기',
        '과도한 반동 사용',
        '손목을 제대로 지지하지 않기'
      ]
    },
    alternatives: ['reverse-wrist-curl', 'wrist-roller', 'grip-squeeze']
  },

  {
    id: 'barbell-pullover',
    name: {
      english: 'Barbell Pullover',
      korean: '바벨 풀오버',
      romanization: 'babeol pul-obeo'
    },
    description: {
      english: 'A compound exercise targeting both chest and back muscles through overhead arm movement',
      korean: '머리 위 팔 움직임을 통해 가슴과 등 근육을 모두 타겟하는 복합 운동'
    },
    targetMuscles: {
      primary: ['광배근', '흉근'],
      secondary: ['대원근'],
      stabilizers: ['상완삼두근', '삼각근']
    },
    equipment: ['바벨', '운동 벤치', '바벨 칼라'],
    category: 'compound',
    bodyParts: ['가슴', '등', '팔'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Lie face-up on an exercise bench',
        'Hold loaded barbell over chest with both hands',
        'Keep elbows slightly bent',
        'Slowly lower barbell behind head in radial motion',
        'Reach maximum shoulder/chest range of motion',
        'Draw barbell back up along same path'
      ],
      korean: [
        '운동 벤치에 얼굴을 위로 하고 눕기',
        '양손으로 바벨을 가슴 위에 들기',
        '팔꿈치를 약간 구부린 상태 유지',
        '바벨을 원호 동작으로 머리 뒤로 천천히 내리기',
        '어깨/가슴의 최대 가동범위에 도달',
        '같은 경로로 바벨을 다시 위로 당기기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4세트'
    },
    reps: {
      recommended: '8-12회',
      beginner: '8-10회',
      intermediate: '10-12회',
      advanced: '12-15회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/07/barbell-pullover.gif'
    },
    tags: ['가슴', '등', '바벨', '복합운동', '중급자'],
    tips: {
      english: [
        'Maintain controlled, slow movements',
        'Keep tension in chest and lats',
        'Maintain slight elbow bend',
        'Keep hips and glutes against bench'
      ],
      korean: [
        '제어된 느린 움직임 유지',
        '가슴과 광배근에 긴장 유지',
        '약간의 팔꿈치 굽힘 유지',
        '엉덩이와 둔근을 벤치에 붙이고 유지'
      ]
    },
    commonMistakes: {
      english: [
        'Swinging the barbell',
        'Insufficient range of motion',
        'Excessive elbow bending',
        'Raising hips off bench'
      ],
      korean: [
        '바벨을 흔들기',
        '불충분한 가동범위',
        '과도한 팔꿈치 굽힘',
        '엉덩이를 벤치에서 들기'
      ]
    },
    alternatives: ['dumbbell-pullover', 'landmine-press', 'cable-pullover']
  },

  {
    id: 'cable-pull-through',
    name: {
      english: 'Cable Pull Through',
      korean: '케이블 풀 스루',
      romanization: 'keibeul pul seureu'
    },
    description: {
      english: 'A hip hinge exercise using cable machine to target glutes and hamstrings with proper movement pattern',
      korean: '케이블 머신을 사용하여 올바른 움직임 패턴으로 둔근과 햄스트링을 타겟하는 고관절 힌지 운동'
    },
    targetMuscles: {
      primary: ['대둔근', '햄스트링'],
      secondary: ['하부등'],
      stabilizers: ['코어', '척추기립근']
    },
    equipment: ['케이블 머신', '로프 어태치먼트'],
    category: 'compound',
    bodyParts: ['다리', '둔근'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Set cable pulley close to ground',
        'Attach rope handle',
        'Stand facing away from machine',
        'Grip rope between legs',
        'Step forward to create cable tension',
        'Perform hip hinge by pushing pelvis backwards',
        'Maintain neutral spine',
        'Stretch hamstrings',
        'Flex glutes and push pelvis forward',
        'Simultaneously raise torso'
      ],
      korean: [
        '케이블 풀리를 지면에 가깝게 설정',
        '로프 핸들 부착',
        '머신에서 등을 돌리고 서기',
        '다리 사이로 로프 잡기',
        '앞으로 걸어 케이블 긴장 만들기',
        '골반을 뒤로 밀어 고관절 힌지 수행',
        '중립적인 척추 유지',
        '햄스트링 스트레칭',
        '둔근에 힘주고 골반을 앞으로 밀기',
        '동시에 상체 일으키기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4세트'
    },
    reps: {
      recommended: '8-16회',
      beginner: '8-12회',
      intermediate: '12-16회',
      advanced: '15-20회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/07/cable-pull-through.gif'
    },
    tags: ['다리', '둔근', '케이블', '복합운동', '초급자'],
    tips: {
      english: [
        'Avoid snapping hips forward',
        'Keep lower back neutral',
        'Do not pull with arms',
        'Perform in controlled manner'
      ],
      korean: [
        '엉덩이를 급작스럽게 앞으로 밀지 말기',
        '하부 등을 중립으로 유지',
        '팔로 당기지 말기',
        '제어된 방식으로 수행'
      ]
    },
    commonMistakes: {
      english: [
        'Using arms to pull cable',
        'Excessive forward hip snap',
        'Rounding lower back',
        'Insufficient hip hinge depth'
      ],
      korean: [
        '팔을 사용해 케이블 당기기',
        '과도한 앞쪽 고관절 스냅',
        '하부 등 굽히기',
        '불충분한 고관절 힌지 깊이'
      ]
    },
    alternatives: ['kettlebell-swing', 'resistance-band-pull-through', 'hip-thrust']
  },

  {
    id: 'step-ups',
    name: {
      english: 'Step-Ups',
      korean: '스텝업',
      romanization: 'seuteobeo'
    },
    description: {
      english: 'A unilateral lower body exercise performed by stepping onto an elevated platform',
      korean: '높은 플랫폼에 올라가며 수행하는 단측 하체 운동'
    },
    targetMuscles: {
      primary: ['대퇴사두근', '대둔근', '햄스트링'],
      secondary: ['종아리근'],
      stabilizers: ['코어', '척추기립근']
    },
    equipment: ['플라이오메트릭 박스', '선택적: 덤벨/케틀벨'],
    category: 'compound',
    bodyParts: ['다리'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Set a platform approximately one step in front of you',
        'Contract core and keep spine aligned',
        'Step one foot onto the platform',
        'Bring opposite leg up to join first leg',
        'Return first leg back to ground',
        'Repeat for desired repetitions'
      ],
      korean: [
        '약 한 걸음 앞에 플랫폼 설치',
        '코어에 힘주고 척추 정렬 유지',
        '한 발을 플랫폼에 올리기',
        '반대 다리를 올려 첫 번째 다리와 합치기',
        '첫 번째 다리를 다시 바닥으로 내리기',
        '원하는 횟수만큼 반복'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '8-15회 (각 다리)',
      beginner: '8-12회 (각 다리)',
      intermediate: '12-15회 (각 다리)',
      advanced: '15-25회 (각 다리)'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/07/weighted-step-up.gif'
    },
    tags: ['다리', '자중', '복합운동', '초급자', '단측운동'],
    tips: {
      english: [
        'Keep knees behind toes',
        'Maintain upright torso',
        'Point feet forward or slightly outward',
        'Avoid knee valgus'
      ],
      korean: [
        '무릎을 발가락 뒤에 유지',
        '똑바른 상체 유지',
        '발을 앞쪽 또는 약간 밖쪽으로 향하게',
        '무릎 내반 피하기'
      ]
    },
    commonMistakes: {
      english: [
        'Poor knee tracking',
        'Driving off behind leg',
        'Pigeon-toeing',
        'Leaning forward'
      ],
      korean: [
        '잘못된 무릎 추적',
        '뒷다리로 밀어올리기',
        '안짱다리',
        '앞으로 기울이기'
      ]
    },
    alternatives: ['mountain-climbers', 'walking-lunges', 'box-jumps']
  },

  {
    id: 'sled-push',
    name: {
      english: 'Sled Push',
      korean: '슬레드 푸시',
      romanization: 'seulledeu pusi'
    },
    description: {
      english: 'A full-body exercise involving pushing a weighted sled across the ground',
      korean: '무게가 실린 썰매를 지면에서 밀어내는 전신 운동'
    },
    targetMuscles: {
      primary: ['대둔근', '대퇴사두근', '종아리근'],
      secondary: ['햄스트링', '상완삼두근', '흉근', '고관절굴근', '삼각근'],
      stabilizers: ['척추기립근', '복근', '복사근']
    },
    equipment: ['무게 썰매'],
    category: 'compound',
    bodyParts: ['다리', '전신'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Place hands high on sled handles',
        'Bend at hips between 45-90 degrees',
        'Brace core and maintain neutral spine',
        'Push sled forward with palms',
        'Take large steps, keeping heels off ground',
        'Maintain bent knee position'
      ],
      korean: [
        '슬레드 핸들 높은 곳에 손 위치',
        '고관절을 45-90도 사이로 굽히기',
        '코어에 힘주고 중립적인 척추 유지',
        '손바닥으로 슬레드를 앞으로 밀기',
        '뒤꿈치를 지면에서 떼고 큰 걸음으로',
        '구부린 무릎 자세 유지'
      ]
    },
    sets: {
      recommended: '거리나 시간으로 측정',
      beginner: '20-30미터',
      intermediate: '30-50미터',
      advanced: '50-100미터'
    },
    reps: {
      recommended: '거리/시간 기준',
      beginner: '3-4세트',
      intermediate: '4-5세트',
      advanced: '5-6세트'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/08/sled-push-muscles.gif'
    },
    tags: ['전신', '기능적', '복합운동', '중급자', '컨디셔닝'],
    tips: {
      english: [
        'Focus on driving with lower body',
        'Engage core muscles throughout movement',
        'Use calf muscles to generate power'
      ],
      korean: [
        '하체로 밀어내는 것에 집중',
        '동작 내내 코어 근육 참여',
        '종아리 근육을 사용해 파워 생성'
      ]
    },
    commonMistakes: {
      english: [
        'Rounding back/misaligning spine',
        'Driving with upper body',
        'Failing to contract core',
        'Not engaging calf muscles'
      ],
      korean: [
        '등을 굽히거나 척추 정렬 불량',
        '상체로 밀어내기',
        '코어 수축 실패',
        '종아리 근육 미참여'
      ]
    },
    alternatives: ['sled-pull', 'plate-push', 'farmer-walk']
  },

  {
    id: 'high-pulley-cable-curl',
    name: {
      english: 'High Pulley Cable Curl',
      korean: '하이 풀리 케이블 컬',
      romanization: 'hai puli keibeul keol'
    },
    description: {
      english: 'An isolation bicep exercise performed with cables set at head height for peak contraction',
      korean: '최대 수축을 위해 머리 높이로 설정된 케이블로 수행하는 이두근 고립 운동'
    },
    targetMuscles: {
      primary: ['상완이두근 (장두/피크)'],
      secondary: [],
      stabilizers: []
    },
    equipment: ['케이블 머신', '싱글 그립 핸들'],
    category: 'isolation',
    bodyParts: ['팔'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Stand between two cable pulleys set at head-height',
        'Attach single grip handles to both cables',
        'Grasp handles with underhand grip, arms splayed to sides',
        'Pull handles towards sides of head',
        'Keep elbows stationary during movement',
        'Slowly return to starting position'
      ],
      korean: [
        '머리 높이로 설정된 두 케이블 풀리 사이에 서기',
        '양쪽 케이블에 싱글 그립 핸들 부착',
        '언더핸드 그립으로 핸들을 잡고 팔을 옆으로 벌리기',
        '핸들을 머리 옆쪽으로 당기기',
        '동작 중 팔꿈치를 고정하여 유지',
        '천천히 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4세트'
    },
    reps: {
      recommended: '12-18회',
      beginner: '12-15회',
      intermediate: '15-18회',
      advanced: '18-22회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/11/overhead-cable-curl.gif'
    },
    tags: ['팔', '케이블', '고립운동', '초급자', '이두근'],
    tips: {
      english: [
        'Emphasizes biceps long head/peak',
        'Allows high training volume',
        'Self-stabilizing exercise'
      ],
      korean: [
        '이두근 장두/피크 강조',
        '높은 훈련 볼륨 허용',
        '자가 안정화 운동'
      ]
    },
    commonMistakes: {
      english: [
        'Leaning body forwards',
        'Moving elbows during curl',
        'Contracting back muscles',
        'Setting pulleys incorrectly'
      ],
      korean: [
        '몸을 앞으로 기울이기',
        '컬 동작 중 팔꿈치 움직이기',
        '등 근육 수축',
        '풀리를 잘못 설정'
      ]
    },
    alternatives: ['concentration-curls', 'preacher-curls', 'cable-bicep-curls']
  },

  {
    id: 'pistol-squat',
    name: {
      english: 'Pistol Squat',
      korean: '피스톨 스쿼트',
      romanization: 'piseutol seukeowoteu'
    },
    description: {
      english: 'An advanced single-leg squat performed with one leg extended forward',
      korean: '한 다리를 앞으로 뻗고 수행하는 고급 단측 스쿼트'
    },
    targetMuscles: {
      primary: ['대퇴사두근', '햄스트링', '대둔근'],
      secondary: [],
      stabilizers: ['코어', '척추기립근']
    },
    equipment: ['없음 (자중)'],
    category: 'compound',
    bodyParts: ['다리'],
    difficulty: 'advanced',
    instructions: {
      english: [
        'Stand upright with feet hip-width apart',
        'Raise one foot off the ground, extending it forward',
        'Bend supporting leg at knee and hip while maintaining balance',
        'Lower until thigh is parallel to floor',
        'Push through heel to return to starting position'
      ],
      korean: [
        '엉덩이 너비로 발을 벌리고 똑바로 서기',
        '한 발을 지면에서 들어 앞으로 뻗기',
        '균형을 유지하며 지지다리의 무릎과 고관절 굽히기',
        '허벅지가 바닥과 평행할 때까지 내리기',
        '뒤꿈치로 밀어 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '추천하지 않음',
      intermediate: '1-2세트',
      advanced: '2-3세트'
    },
    reps: {
      recommended: '3-8회 (각 다리)',
      beginner: '추천하지 않음',
      intermediate: '3-5회 (각 다리)',
      advanced: '5-8회 (각 다리)'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/09/pistol-squat-muscles.gif'
    },
    tags: ['다리', '자중', '복합운동', '고급자', '단측운동'],
    tips: {
      english: [
        'Keep extended leg straight throughout movement',
        'Use arms for balance if needed',
        'Maintain spine alignment',
        'Keep heel grounded during entire movement'
      ],
      korean: [
        '동작 내내 뻗은 다리를 곧게 유지',
        '필요시 팔을 사용해 균형 잡기',
        '척추 정렬 유지',
        '전체 동작 중 뒤꿈치를 지면에 유지'
      ]
    },
    commonMistakes: {
      english: [
        'Insufficient range of motion',
        'Raising heel off floor',
        'Rounding shoulders',
        'Misaligning spine'
      ],
      korean: [
        '불충분한 가동범위',
        '뒤꿈치를 바닥에서 들기',
        '어깨를 굽히기',
        '척추 정렬 불량'
      ]
    },
    alternatives: ['split-squat', 'lunges', 'single-leg-squat-assisted']
  },

  {
    id: 'seated-knee-extension',
    name: {
      english: 'Seated Knee Extension',
      korean: '시티드 니 익스텐션',
      romanization: 'sitideu ni ikseutensyeon'
    },
    description: {
      english: 'An isolation exercise for the quadriceps performed while seated, extending the knee joint',
      korean: '앉은 자세에서 무릎 관절을 펴며 대퇴사두근을 위한 고립 운동'
    },
    targetMuscles: {
      primary: ['대퇴사두근'],
      secondary: [],
      stabilizers: []
    },
    equipment: ['의자', '선택적: 발목 웨이트 또는 저항 밴드'],
    category: 'isolation',
    bodyParts: ['다리'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Sit in an armless chair with back and hips firmly supported',
        'Keep both feet flat on floor, toes pointing forward',
        'Grip sides of seat for support',
        'Extend one leg outwards until calf is parallel to floor',
        'Hold position while squeezing quadriceps',
        'Slowly return leg to starting position'
      ],
      korean: [
        '팔걸이가 없는 의자에 등과 엉덩이를 단단히 지지하고 앉기',
        '양발을 바닥에 평평하게, 발가락을 앞쪽으로 향하게',
        '좌석 옆을 잡고 지지하기',
        '한 다리를 종아리가 바닥과 평행할 때까지 바깥쪽으로 펴기',
        '대퇴사두근을 조이며 자세 유지',
        '천천히 시작 자세로 다리 돌리기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '2세트',
      intermediate: '2-3세트',
      advanced: '3세트'
    },
    reps: {
      recommended: '12-20회 (각 다리)',
      beginner: '12-15회 (각 다리)',
      intermediate: '15-20회 (각 다리)',
      advanced: '20-25회 (각 다리)'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/10/knee-extension.gif'
    },
    tags: ['다리', '의자', '고립운동', '초급자', '대퇴사두근'],
    tips: {
      english: [
        'Keep only knee joint moving',
        'Avoid dynamic hip movement',
        'Maintain neutral ankle position',
        'Do not point toes during exercise'
      ],
      korean: [
        '무릎 관절만 움직이도록 유지',
        '역동적인 고관절 움직임 피하기',
        '중립적인 발목 위치 유지',
        '운동 중 발가락을 뾰족하게 하지 말기'
      ]
    },
    commonMistakes: {
      english: [
        'Pushing through pain or poor mobility',
        'Lifting opposite foot',
        'Pointing toes and ankles'
      ],
      korean: [
        '통증이나 부족한 가동성에도 불구하고 밀어붙이기',
        '반대쪽 발 들어올리기',
        '발가락과 발목을 뾰족하게 하기'
      ]
    },
    alternatives: ['leg-extension-machine', 'straight-leg-raise', 'wall-sit']
  },

  {
    id: 'dead-hang',
    name: {
      english: 'Dead Hang',
      korean: '데드 행',
      romanization: 'dedeu haeng'
    },
    description: {
      english: 'An isometric exercise hanging from a pull-up bar to build grip strength and decompress the spine',
      korean: '그립 힘을 기르고 척추를 감압하기 위해 철봉에 매달리는 등척성 운동'
    },
    targetMuscles: {
      primary: ['전완근', '코어', '삼각근'],
      secondary: ['상부등'],
      stabilizers: []
    },
    equipment: ['철봉', '선택적: 박스/벤치'],
    category: 'isolation',
    bodyParts: ['팔', '코어'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Place hands shoulder-width apart on pull-up bar',
        'Use pronated (overhand) grip',
        'Hang freely from the bar',
        'Contract core and glutes to prevent swinging',
        'Hold position statically'
      ],
      korean: [
        '철봉에 어깨 너비로 손 위치',
        '순수 (오버핸드) 그립 사용',
        '바에서 자유롭게 매달리기',
        '흔들림을 방지하기 위해 코어와 둔근에 힘주기',
        '정적으로 자세 유지'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '40-60초 유지',
      beginner: '20-40초 유지',
      intermediate: '40-60초 유지',
      advanced: '60-90초 유지'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/06/dead-hang.gif'
    },
    tags: ['팔', '코어', '등척성', '초급자', '그립'],
    tips: {
      english: [
        'Aim to hold for 40-60 seconds per set',
        'Keep arms fully extended',
        'Maintain core engagement'
      ],
      korean: [
        '세트당 40-60초 유지를 목표',
        '팔을 완전히 펴고 유지',
        '코어 참여 유지'
      ]
    },
    commonMistakes: {
      english: [
        'Hands too far apart',
        'Failing to contract core',
        'Keeping arms bent'
      ],
      korean: [
        '손을 너무 넓게 벌리기',
        '코어 수축 실패',
        '팔을 구부린 상태 유지'
      ]
    },
    alternatives: ['modified-dead-hang', 'neutral-grip-dead-hang', 'assisted-dead-hang']
  },

  {
    id: 'plyometric-push-up',
    name: {
      english: 'Plyometric Push-Up',
      korean: '플라이오메트릭 푸시업',
      romanization: 'peullaiomedeurik pusieop'
    },
    description: {
      english: 'An explosive push-up variation where hands leave the ground, developing upper body power',
      korean: '손이 지면에서 떨어지는 폭발적인 푸시업 변형으로 상체 파워를 개발하는 운동'
    },
    targetMuscles: {
      primary: ['상완삼두근', '흉근', '전거근', '전면삼각근'],
      secondary: [],
      stabilizers: ['코어', '대둔근', '측면 및 후면삼각근']
    },
    equipment: ['없음'],
    category: 'compound',
    bodyParts: ['가슴', '팔', '코어'],
    difficulty: 'advanced',
    instructions: {
      english: [
        'Start in standard plank/push-up position',
        'Lower chest towards floor like a regular push-up',
        'Generate maximum tension in triceps and chest',
        'Explosively launch hands off the ground',
        'Elevate torso at least to starting height',
        'Land with bent elbows to cushion impact'
      ],
      korean: [
        '표준 플랭크/푸시업 자세로 시작',
        '일반 푸시업처럼 가슴을 바닥 쪽으로 내리기',
        '삼두근과 가슴에 최대 긴장 생성',
        '폭발적으로 손을 지면에서 띄우기',
        '적어도 시작 높이까지 상체 올리기',
        '충격을 완화하기 위해 팔꿈치를 구부리고 착지'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '추천하지 않음',
      intermediate: '2-3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '5-10회',
      beginner: '추천하지 않음',
      intermediate: '3-6회',
      advanced: '6-10회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/06/plyometric-push-ups.gif'
    },
    tags: ['가슴', '팔', '자중', '복합운동', '고급자', '플라이오메트릭'],
    tips: {
      english: [
        'Maintain stable plank stance',
        'Control descent phase',
        'Focus on generating explosive force'
      ],
      korean: [
        '안정적인 플랭크 자세 유지',
        '하강 단계 제어',
        '폭발적인 힘 생성에 집중'
      ]
    },
    commonMistakes: {
      english: [
        'Dropping uncontrollably during descent',
        'Sagging or unstable body position',
        'Using forearms/wrists to launch',
        'Catching body with straight arms'
      ],
      korean: [
        '하강 중 통제 불가능하게 떨어뜨리기',
        '처지거나 불안정한 몸 위치',
        '전완/손목을 사용해 점프하기',
        '곧은 팔로 몸을 받기'
      ]
    },
    alternatives: ['band-assisted-plyo-pushup', 'incline-plyo-pushup', 'clap-pushup']
  },

  {
    id: 'face-pull',
    name: {
      english: 'Face Pull',
      korean: '페이스 풀',
      romanization: 'peiseu pul'
    },
    description: {
      english: 'A cable exercise pulling the rope towards the face to target rear delts and improve posture',
      korean: '로프를 얼굴 쪽으로 당겨 후면 삼각근을 타겟하고 자세를 개선하는 케이블 운동'
    },
    targetMuscles: {
      primary: ['후면삼각근'],
      secondary: ['승모근', '능형근', '회전근개'],
      stabilizers: ['상완이두근', '전면 및 측면삼각근']
    },
    equipment: ['케이블 머신', '로프 어태치먼트'],
    category: 'compound',
    bodyParts: ['어깨', '등'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Set pulley at face height',
        'Grasp rope handles with palms facing each other',
        'Step back to create rope tension',
        'Pull handles horizontally towards face',
        'Flare elbows out to sides',
        'Squeeze deltoid muscles',
        'Slowly return to starting position'
      ],
      korean: [
        '풀리를 얼굴 높이로 설정',
        '손바닥이 서로 향하게 하여 로프 핸들 잡기',
        '뒤로 물러서서 로프 긴장 만들기',
        '핸들을 수평으로 얼굴 쪽으로 당기기',
        '팔꿈치를 옆으로 벌리기',
        '삼각근 조이기',
        '천천히 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4세트'
    },
    reps: {
      recommended: '12-20회',
      beginner: '12-15회',
      intermediate: '15-20회',
      advanced: '20-25회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/03/cable-face-pull.gif'
    },
    tags: ['어깨', '등', '케이블', '복합운동', '중급자', '자세개선'],
    tips: {
      english: [
        'Use moderate resistance',
        'Maintain proper shoulder and scapula mechanics',
        'Focus on posterior deltoid engagement'
      ],
      korean: [
        '적당한 저항 사용',
        '적절한 어깨와 견갑골 역학 유지',
        '후면삼각근 참여에 집중'
      ]
    },
    commonMistakes: {
      english: [
        'Dipping elbows',
        'Using excessive resistance',
        'Incorrect palm orientation',
        'Incorrect resistance angle'
      ],
      korean: [
        '팔꿈치 아래로 떨어뜨리기',
        '과도한 저항 사용',
        '잘못된 손바닥 방향',
        '잘못된 저항 각도'
      ]
    },
    alternatives: ['rear-delt-fly', 'resistance-band-face-pull', 'reverse-fly']
  },

  {
    id: 'dumbbell-tricep-kickback',
    name: {
      english: 'Dumbbell Tricep Kickback',
      korean: '덤벨 삼두근 킥백',
      romanization: 'deombeol samdugeun kibaek'
    },
    description: {
      english: 'An isolation exercise targeting the triceps lateral head by extending the arm behind the body',
      korean: '팔을 몸 뒤로 펴서 삼두근 외측두를 타겟하는 고립 운동'
    },
    targetMuscles: {
      primary: ['상완삼두근 (외측두)'],
      secondary: [],
      stabilizers: []
    },
    equipment: ['덤벨'],
    category: 'isolation',
    bodyParts: ['팔'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Bend at hips to angle torso forward',
        'Grip dumbbell in neutral grip',
        'Press upper arm against side',
        'Contract core',
        'Extend arm behind body',
        'Squeeze triceps at full extension',
        'Slowly return to starting position'
      ],
      korean: [
        '고관절을 굽혀 상체를 앞으로 기울이기',
        '중립 그립으로 덤벨 잡기',
        '상완을 옆구리에 붙이기',
        '코어에 힘주기',
        '팔을 몸 뒤로 펴기',
        '완전 신전에서 삼두근 조이기',
        '천천히 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4세트'
    },
    reps: {
      recommended: '12-18회',
      beginner: '12-15회',
      intermediate: '15-18회',
      advanced: '18-22회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/03/dumbbell-tricep-kickback.gif'
    },
    tags: ['팔', '덤벨', '고립운동', '초급자', '삼두근'],
    tips: {
      english: [
        'Perform slowly and controlled',
        'Keep upper arm stationary',
        'Use neutral forearm orientation',
        'Focus solely on triceps contraction'
      ],
      korean: [
        '천천히 제어된 동작으로 수행',
        '상완을 고정하여 유지',
        '중립적인 전완 방향 사용',
        '삼두근 수축에만 집중'
      ]
    },
    commonMistakes: {
      english: [
        'Swinging dumbbell',
        'Using non-neutral forearm grip',
        'Poor torso angle',
        'Moving torso or elbows',
        'Recruiting muscles other than triceps'
      ],
      korean: [
        '덤벨을 흔들기',
        '비중립적인 전완 그립 사용',
        '잘못된 상체 각도',
        '상체나 팔꿈치 움직이기',
        '삼두근 외 다른 근육 동원'
      ]
    },
    alternatives: ['cable-tricep-kickback', 'cable-tricep-pushdown', 'overhead-tricep-extension']
  },

  {
    id: 'crossbody-hammer-curl',
    name: {
      english: 'Cross-Body Hammer Curl',
      korean: '크로스바디 해머 컬',
      romanization: 'keuloseu-badi haemeo keol'
    },
    description: {
      english: 'A bicep isolation exercise performed by curling the dumbbell diagonally across the body',
      korean: '덤벨을 몸을 가로질러 대각선으로 컬링하여 수행하는 이두근 고립 운동'
    },
    targetMuscles: {
      primary: ['상완근', '상완이두근', '완요골근'],
      secondary: [],
      stabilizers: []
    },
    equipment: ['덤벨'],
    category: 'isolation',
    bodyParts: ['팔'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Stand upright with a dumbbell at your side',
        'Keep wrists in neutral orientation',
        'Contract core for stability',
        'Draw dumbbell diagonally upwards across torso',
        'Aim to touch dumbbell to opposite shoulder',
        'Maintain neutral palm orientation',
        'Return dumbbell slowly to starting position'
      ],
      korean: [
        '덤벨을 옆구리에 두고 똑바로 서기',
        '손목을 중립 방향으로 유지',
        '안정성을 위해 코어에 힘주기',
        '덤벨을 몸통을 가로질러 대각선으로 위로 당기기',
        '덤벨이 반대쪽 어깨에 닿도록 목표',
        '중립적인 손바닥 방향 유지',
        '천천히 시작 자세로 덤벨 돌리기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4세트'
    },
    reps: {
      recommended: '12-18회 (각 팔)',
      beginner: '12-15회 (각 팔)',
      intermediate: '15-18회 (각 팔)',
      advanced: '18-22회 (각 팔)'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/02/cross-body-hammer-curl.gif'
    },
    tags: ['팔', '덤벨', '고립운동', '초급자', '이두근'],
    tips: {
      english: [
        'Keep elbows close to torso',
        'Squeeze brachioradialis and biceps during movement',
        'Maintain upright posture'
      ],
      korean: [
        '팔꿈치를 몸통에 가깝게 유지',
        '동작 중 완요골근과 이두근 조이기',
        '똑바른 자세 유지'
      ]
    },
    commonMistakes: {
      english: [
        'Bending torso',
        'Twisting arm',
        'Using momentum',
        'Drawing dumbbell vertically instead of diagonally'
      ],
      korean: [
        '상체 구부리기',
        '팔 비틀기',
        '반동 사용',
        '대각선 대신 수직으로 덤벨 당기기'
      ]
    },
    alternatives: ['hammer-curl', 'neutral-grip-pullup', 'zottman-curl']
  },

  {
    id: 'barbell-shrug',
    name: {
      english: 'Barbell Shrug',
      korean: '바벨 슈러그',
      romanization: 'babeol syureogeu'
    },
    description: {
      english: 'An isolation exercise targeting the upper traps by shrugging the shoulders upward',
      korean: '어깨를 위로 으쓱하여 상부 승모근을 타겟하는 고립 운동'
    },
    targetMuscles: {
      primary: ['상부승모근'],
      secondary: ['삼각근', '전완근'],
      stabilizers: []
    },
    equipment: ['바벨'],
    category: 'isolation',
    bodyParts: ['어깨', '등'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Stand upright with barbell at arm\'s length in front of torso',
        'Use double overhand grip, hands slightly wider than shoulder width',
        'Contract core and maintain neutral back position',
        'Raise shoulders towards sides of head',
        'Squeeze trapezius muscles at top of movement',
        'Slowly return shoulders to neutral position'
      ],
      korean: [
        '바벨을 팔 길이만큼 앞쪽에 두고 똑바로 서기',
        '더블 오버핸드 그립, 어깨보다 약간 넓게',
        '코어에 힘주고 중립적인 등 자세 유지',
        '어깨를 머리 옆쪽으로 올리기',
        '동작 상단에서 승모근 조이기',
        '천천히 어깨를 중립 위치로 돌리기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4세트'
    },
    reps: {
      recommended: '12-20회',
      beginner: '12-15회',
      intermediate: '15-20회',
      advanced: '20-25회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/08/barbell-shrug-muscles.gif'
    },
    tags: ['어깨', '등', '바벨', '고립운동', '초급자', '승모근'],
    tips: {
      english: [
        'Perform slowly and controlled',
        'Focus on trapezius muscle contraction',
        'Avoid using momentum'
      ],
      korean: [
        '천천히 제어된 동작으로 수행',
        '승모근 수축에 집중',
        '반동 사용 피하기'
      ]
    },
    commonMistakes: {
      english: [
        'Swinging back or torso',
        'Extending neck and cervical spine',
        'Bending arms during movement',
        'Using excessive momentum'
      ],
      korean: [
        '등이나 상체 흔들기',
        '목과 경추 신전',
        '동작 중 팔 구부리기',
        '과도한 반동 사용'
      ]
    },
    alternatives: ['dumbbell-shrug', 'upright-row', 'cable-shrug']
  },

  {
    id: 'knee-push-up',
    name: {
      english: 'Knee Push-Up',
      korean: '무릎 푸시업',
      romanization: 'mureup pusieop'
    },
    description: {
      english: 'A beginner-friendly push-up variation performed on the knees to reduce resistance',
      korean: '저항을 줄이기 위해 무릎을 대고 수행하는 초보자 친화적인 푸시업 변형'
    },
    targetMuscles: {
      primary: ['상완삼두근', '흉근'],
      secondary: ['전면삼각근', '전거근'],
      stabilizers: ['코어', '둔근']
    },
    equipment: ['없음'],
    category: 'compound',
    bodyParts: ['가슴', '팔'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Start in a half plank position with knees on floor',
        'Place hands parallel to shoulders, slightly wider than shoulder-width',
        'Contract core and maintain straight back',
        'Lower torso towards floor by bending elbows',
        'Stop just short of touching floor',
        'Push through palms to return to starting position'
      ],
      korean: [
        '무릎을 바닥에 대고 하프 플랭크 자세로 시작',
        '손을 어깨와 평행하게, 어깨보다 약간 넓게 위치',
        '코어에 힘주고 곧은 등을 유지',
        '팔꿈치를 구부려 상체를 바닥 쪽으로 내리기',
        '바닥에 닿기 직전에 멈추기',
        '손바닥으로 밀어 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4세트'
    },
    reps: {
      recommended: '12-20회',
      beginner: '12-16회',
      intermediate: '16-20회',
      advanced: '20회 이상'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/04/knee-push-ups.gif'
    },
    tags: ['가슴', '팔', '자중', '복합운동', '초급자', '수정운동'],
    tips: {
      english: [
        'Use towel/pillow to cushion knees if uncomfortable',
        'Maintain controlled movement without momentum',
        'Achieve full range of motion',
        'Keep elbows close to torso'
      ],
      korean: [
        '불편하면 수건/베개로 무릎을 쿠션',
        '반동 없이 제어된 움직임 유지',
        '완전한 가동범위 달성',
        '팔꿈치를 몸통에 가깝게 유지'
      ]
    },
    commonMistakes: {
      english: [
        'Using momentum',
        'Insufficient range of motion',
        'Flaring elbows outwards',
        'Keeping shins on floor'
      ],
      korean: [
        '반동 사용',
        '불충분한 가동범위',
        '팔꿈치를 밖으로 벌리기',
        '정강이를 바닥에 유지'
      ]
    },
    alternatives: ['incline-push-up', 'wall-push-up', 'regular-push-up']
  },

  {
    id: 'sphinx-push-up',
    name: {
      english: 'Sphinx Push-Up',
      korean: '스핑크스 푸시업',
      romanization: 'seuping-keu-seu pusieop'
    },
    description: {
      english: 'An advanced tricep-focused push-up starting from forearm plank position',
      korean: '전완 플랭크 자세에서 시작하는 고급 삼두근 중심 푸시업'
    },
    targetMuscles: {
      primary: ['상완삼두근'],
      secondary: ['전면삼각근', '흉근'],
      stabilizers: ['복근', '대둔근', '삼각근']
    },
    equipment: ['없음'],
    category: 'compound',
    bodyParts: ['팔', '가슴'],
    difficulty: 'advanced',
    instructions: {
      english: [
        'Start in a plank position with forearms flat on the floor',
        'Align forearms with shoulders',
        'Keep body rigid and core contracted',
        'Extend elbows to raise upper body',
        'Fully extend arms until in a push-up position',
        'Lower back to starting forearm position'
      ],
      korean: [
        '전완을 바닥에 평평하게 놓고 플랭크 자세로 시작',
        '전완을 어깨와 정렬',
        '몸을 경직시키고 코어를 수축',
        '팔꿈치를 펴서 상체 올리기',
        '푸시업 자세가 될 때까지 팔을 완전히 펴기',
        '시작 전완 자세로 다시 내리기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '추천하지 않음',
      intermediate: '1-2세트',
      advanced: '2-3세트'
    },
    reps: {
      recommended: '5-10회',
      beginner: '추천하지 않음',
      intermediate: '3-6회',
      advanced: '6-10회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/06/sphinx-push-up.gif'
    },
    tags: ['팔', '가슴', '자중', '복합운동', '고급자', '삼두근'],
    tips: {
      english: [
        'Maintain a rigid body line',
        'Fully extend elbows',
        'Keep core and glutes engaged'
      ],
      korean: [
        '경직된 몸의 선 유지',
        '팔꿈치를 완전히 펴기',
        '코어와 둔근을 참여시키고 유지'
      ]
    },
    commonMistakes: {
      english: [
        'Generating momentum with lower body',
        'Flaring elbows outwards',
        'Incomplete range of motion',
        'Allowing body to sag'
      ],
      korean: [
        '하체로 반동 생성',
        '팔꿈치를 밖으로 벌리기',
        '불완전한 가동범위',
        '몸이 처지게 하기'
      ]
    },
    alternatives: ['bench-dips', 'diamond-push-up', 'tricep-pushdown']
  },

  {
    id: 'front-squat',
    name: {
      english: 'Front Squat',
      korean: '프론트 스쿼트',
      romanization: 'peuronteu seukeowoteu'
    },
    description: {
      english: 'A squat variation with the barbell positioned across the front of the shoulders',
      korean: '바벨을 어깨 앞쪽에 위치시켜 수행하는 스쿼트 변형'
    },
    targetMuscles: {
      primary: ['대퇴사두근', '대둔근'],
      secondary: ['햄스트링', '고관절내전근'],
      stabilizers: ['코어', '척추기립근', '종아리근', '삼각근']
    },
    equipment: ['바벨'],
    category: 'compound',
    bodyParts: ['다리'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Set barbell on chest shelf in \'front rack\' position',
        'Keep upper back straight, chest out',
        'Elbows pointing forward',
        'Feet wider than hip-width apart',
        'Contract core, maintain neutral spine',
        'Bend knees, push pelvis backwards',
        'Descend until hip crease approaches knee parallel',
        'Drive through heels to return to standing position'
      ],
      korean: [
        '바벨을 가슴 선반에 \'프론트 랙\' 자세로 설정',
        '상부 등을 곧게, 가슴을 내밀기',
        '팔꿈치를 앞쪽으로 향하게',
        '발을 엉덩이보다 넓게 벌리기',
        '코어에 힘주고 중립적인 척추 유지',
        '무릎을 구부리고 골반을 뒤로 밀기',
        '엉덩이 주름이 무릎 평행선에 접근할 때까지 하강',
        '뒤꿈치로 밀어 서있는 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '6-12회',
      beginner: '8-12회',
      intermediate: '6-10회',
      advanced: '5-8회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/09/front-squat.gif'
    },
    tags: ['다리', '바벨', '복합운동', '중급자', '대퇴사두근'],
    tips: {
      english: [
        'Keep torso upright',
        'Maintain vertical bar path',
        'Do not let shoulders round forward'
      ],
      korean: [
        '상체를 똑바로 유지',
        '수직 바 경로 유지',
        '어깨가 앞으로 굽지 않게 하기'
      ]
    },
    commonMistakes: {
      english: [
        'Rounding shoulders',
        'Elbows pointing downward',
        'Driving through forefoot',
        'Excessively narrow stance'
      ],
      korean: [
        '어깨를 굽히기',
        '팔꿈치를 아래쪽으로 향하게',
        '앞발로 밀어올리기',
        '지나치게 좁은 스탠스'
      ]
    },
    alternatives: ['goblet-squat', 'dumbbell-front-squat', 'back-squat']
  },

  {
    id: 'close-grip-lat-pulldown',
    name: {
      english: 'Close Grip Lat Pulldown',
      korean: '클로즈 그립 랫 풀다운',
      romanization: 'keullojeu geurib raet puldaun'
    },
    description: {
      english: 'A lat pulldown variation using a narrow grip to emphasize the lats and middle back',
      korean: '좁은 그립을 사용하여 광배근과 중부 등을 강조하는 랫 풀다운 변형'
    },
    targetMuscles: {
      primary: ['광배근', '능형근', '대원근', '승모근'],
      secondary: ['후면삼각근', '상완이두근', '상완근', '완요골근'],
      stabilizers: ['전완근', '척추기립근', '삼각근']
    },
    equipment: ['랫 풀다운 머신', '스트레이트 바 어태치먼트'],
    category: 'compound',
    bodyParts: ['등', '팔'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Sit in lat pulldown machine',
        'Grip bar with hands shoulder-width apart',
        'Arms fully extended overhead',
        'Pull bar down to chin level',
        'Draw elbows towards torso sides',
        'Slowly return to starting position'
      ],
      korean: [
        '랫 풀다운 머신에 앉기',
        '어깨 너비로 바 잡기',
        '팔을 머리 위로 완전히 펴기',
        '바를 턱 높이까지 당기기',
        '팔꿈치를 몸통 옆쪽으로 끌어당기기',
        '천천히 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4세트'
    },
    reps: {
      recommended: '6-15회',
      beginner: '10-15회',
      intermediate: '8-12회',
      advanced: '6-10회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/08/close-grip-lat-pulldown.gif'
    },
    tags: ['등', '머신', '복합운동', '초급자', '광배근'],
    tips: {
      english: [
        'Maintain controlled motion',
        'Complete full range of motion',
        'Avoid elbow flaring',
        'Do not pull with torso'
      ],
      korean: [
        '제어된 움직임 유지',
        '완전한 가동범위 완성',
        '팔꿈치 벌리기 피하기',
        '상체로 당기지 말기'
      ]
    },
    commonMistakes: {
      english: [
        'Using too much weight',
        'Pulling behind neck',
        'Leaning back excessively',
        'Incomplete range of motion'
      ],
      korean: [
        '너무 무거운 중량 사용',
        '목 뒤로 당기기',
        '과도하게 뒤로 기울이기',
        '불완전한 가동범위'
      ]
    },
    alternatives: ['cable-seated-row', 'neutral-grip-lat-pulldown', 'pull-ups']
  },

  {
    id: 'muscle-up',
    name: {
      english: 'Muscle Up',
      korean: '머슬업',
      romanization: 'meoseul-eop'
    },
    description: {
      english: 'An advanced compound exercise combining a pull-up and dip in one explosive movement',
      korean: '풀업과 딥을 하나의 폭발적인 움직임으로 결합한 고급 복합 운동'
    },
    targetMuscles: {
      primary: ['광배근', '상완이두근', '흉근', '상완삼두근'],
      secondary: ['삼각근', '승모근', '전거근', '능형근', '대원근', '완요골근'],
      stabilizers: ['코어', '척추기립근', '전완근']
    },
    equipment: ['철봉'],
    category: 'compound',
    bodyParts: ['등', '가슴', '팔'],
    difficulty: 'advanced',
    instructions: {
      english: [
        'Start in dead hang position on pull-up bar',
        'Hands in overhand grip, slightly wider than shoulder-width',
        'Perform explosive pull-up with significant momentum',
        'Draw chest towards bar rapidly',
        'Rotate forearms over bar',
        'Lean torso forward',
        'Complete movement with elbows straightened beneath torso'
      ],
      korean: [
        '철봉에서 데드 행 자세로 시작',
        '오버핸드 그립으로 어깨보다 약간 넓게',
        '상당한 반동과 함께 폭발적인 풀업 수행',
        '가슴을 바에 빠르게 끌어당기기',
        '전완을 바 위로 회전',
        '상체를 앞으로 기울이기',
        '팔꿈치를 몸통 아래로 펴서 동작 완료'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '추천하지 않음',
      intermediate: '1-2세트',
      advanced: '2-3세트'
    },
    reps: {
      recommended: '1-5회',
      beginner: '추천하지 않음',
      intermediate: '1-3회',
      advanced: '3-5회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/09/muscle-ups-movement.gif'
    },
    tags: ['등', '가슴', '팔', '자중', '복합운동', '고급자', '폭발적'],
    tips: {
      english: [
        'Build up pull-up and dip strength first',
        'Use momentum effectively',
        'Practice transition movement',
        'Start with assisted variations'
      ],
      korean: [
        '먼저 풀업과 딥 힘을 기르기',
        '반동을 효과적으로 사용',
        '전환 움직임 연습',
        '보조 변형으로 시작'
      ]
    },
    commonMistakes: {
      english: [
        'Failing to utilize momentum',
        'Losing control of momentum',
        'Incorrect shoulder rotation',
        'Attempting without sufficient strength'
      ],
      korean: [
        '반동 활용 실패',
        '반동 제어 상실',
        '잘못된 어깨 회전',
        '충분한 힘 없이 시도'
      ]
    },
    alternatives: ['pull-ups', 'chest-dips', 'jumping-muscle-up', 'assisted-muscle-up']
  },

  {
    id: 'handstand-push-up',
    name: {
      english: 'Handstand Push-Up',
      korean: '핸드스탠드 푸시업',
      romanization: 'haendeuseutaendeu pusieop'
    },
    description: {
      english: 'An advanced bodyweight exercise performed in handstand position targeting shoulders and core',
      korean: '핸드스탠드 자세에서 수행하여 어깨와 코어를 타겟하는 고급 자중 운동'
    },
    targetMuscles: {
      primary: ['삼각근', '흉근', '상완삼두근', '승모근', '광배근'],
      secondary: ['전거근', '중부등근'],
      stabilizers: ['전완근', '코어', '척추기립근', '대둔근']
    },
    equipment: ['없음 (벽 선택적)'],
    category: 'compound',
    bodyParts: ['어깨', '팔', '코어'],
    difficulty: 'advanced',
    instructions: {
      english: [
        'Invert body before a wall',
        'Place hands shoulder-width apart on floor',
        'Kick up into handstand position with feet against wall',
        'Contract core and maintain vertical body alignment',
        'Lower head close to floor by bending elbows',
        'Push back up to full arm extension'
      ],
      korean: [
        '벽 앞에서 몸을 뒤집기',
        '어깨 너비로 손을 바닥에 놓기',
        '발을 벽에 대고 핸드스탠드 자세로 킥업',
        '코어에 힘주고 수직 몸 정렬 유지',
        '팔꿈치를 구부려 머리를 바닥 가까이 내리기',
        '팔을 완전히 펴서 다시 위로 밀기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '추천하지 않음',
      intermediate: '1-2세트',
      advanced: '2-3세트'
    },
    reps: {
      recommended: '3-8회',
      beginner: '추천하지 않음',
      intermediate: '3-5회',
      advanced: '5-8회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/02/handstand-pushup.gif'
    },
    tags: ['어깨', '팔', '코어', '자중', '복합운동', '고급자', '역립'],
    tips: {
      english: [
        'Maintain vertical body alignment',
        'Practice wall-supported variations first',
        'Develop core strength and balance'
      ],
      korean: [
        '수직 몸 정렬 유지',
        '먼저 벽 지지 변형 연습',
        '코어 힘과 균형 개발'
      ]
    },
    commonMistakes: {
      english: [
        'Arching the back',
        'Overly relying on wall support',
        'Setting hands too far apart'
      ],
      korean: [
        '등을 아치형으로 굽히기',
        '벽 지지에 과도하게 의존',
        '손을 너무 넓게 벌리기'
      ]
    },
    alternatives: ['pike-push-up', 'decline-push-up', 'wall-handstand-hold']
  },

  {
    id: 'barbell-cheat-curl',
    name: {
      english: 'Barbell Cheat Curl',
      korean: '바벨 치트 컬',
      romanization: 'babeol chiteu keol'
    },
    description: {
      english: 'An advanced bicep exercise using momentum and body English to handle heavier weights',
      korean: '반동과 바디 잉글리시를 사용하여 더 무거운 중량을 다루는 고급 이두근 운동'
    },
    targetMuscles: {
      primary: ['상완이두근'],
      secondary: ['삼각근', '대둔근', '승모근', '햄스트링'],
      stabilizers: ['코어', '전완근']
    },
    equipment: ['바벨 (스트레이트 또는 EZ바)'],
    category: 'compound',
    bodyParts: ['팔'],
    difficulty: 'advanced',
    instructions: {
      english: [
        'Grip barbell with supinated grip, hands shoulder-width apart',
        'Stand upright with slight knee bend',
        'Bend at hips, flex core, lean forward',
        'Generate momentum by extending hips and knees',
        'Curl barbell upward to shoulder height',
        'Slowly lower barbell back to starting position'
      ],
      korean: [
        '회외 그립으로 어깨 너비로 바벨 잡기',
        '무릎을 살짝 구부리고 똑바로 서기',
        '고관절을 굽히고 코어에 힘주며 앞으로 기울이기',
        '고관절과 무릎을 펴서 반동 생성',
        '바벨을 어깨 높이까지 컬링',
        '천천히 시작 자세로 바벨 내리기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '추천하지 않음',
      intermediate: '추천하지 않음',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '6-10회',
      beginner: '추천하지 않음',
      intermediate: '추천하지 않음',
      advanced: '6-10회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/02/barbell-cheat-curl.gif'
    },
    tags: ['팔', '바벨', '복합운동', '고급자', '이두근', '치트'],
    tips: {
      english: [
        'Keep core flexed throughout movement',
        'Maintain elbow position against torso',
        'Control eccentric portion of movement',
        'Use neutral wrist position'
      ],
      korean: [
        '동작 내내 코어를 굽힌 상태 유지',
        '팔꿈치 위치를 몸통에 붙이고 유지',
        '편심성 부분을 제어',
        '중립적인 손목 위치 사용'
      ]
    },
    commonMistakes: {
      english: [
        'Performing as a novice lifter',
        'Detaching elbows from sides',
        'Wrist flexion/extension',
        'Losing control of weights'
      ],
      korean: [
        '초보자가 수행하기',
        '팔꿈치를 옆구리에서 떼기',
        '손목 굽힘/신전',
        '중량 제어 상실'
      ]
    },
    alternatives: ['strict-barbell-curl', 'hammer-curl', 'cable-curl']
  },

  {
    id: 'wide-grip-barbell-curl',
    name: {
      english: 'Wide Grip Barbell Curl',
      korean: '와이드 그립 바벨 컬',
      romanization: 'waideu geurib babeol keol'
    },
    description: {
      english: 'A bicep isolation exercise using a wider grip to emphasize the inner/short head of the biceps',
      korean: '넓은 그립을 사용하여 이두근의 내측/단두를 강조하는 이두근 고립 운동'
    },
    targetMuscles: {
      primary: ['상완이두근 (내측/단두)'],
      secondary: [],
      stabilizers: ['전완근']
    },
    equipment: ['바벨', '선택적: EZ바'],
    category: 'isolation',
    bodyParts: ['팔'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Stand upright with barbell at arm\'s length',
        'Grip barbell wider than shoulder-width',
        'Keep elbows close to torso',
        'Curl barbell upward to shoulder height',
        'Slowly lower back to starting position'
      ],
      korean: [
        '바벨을 팔 길이에 두고 똑바로 서기',
        '어깨보다 넓게 바벨 잡기',
        '팔꿈치를 몸통에 가깝게 유지',
        '바벨을 어깨 높이까지 컬링',
        '천천히 시작 자세로 내리기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4세트'
    },
    reps: {
      recommended: '10-15회',
      beginner: '10-12회',
      intermediate: '12-15회',
      advanced: '15-18회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/03/wide-grip-barbell-curls.gif'
    },
    tags: ['팔', '바벨', '고립운동', '초급자', '이두근'],
    tips: {
      english: [
        'Focus on controlled movement',
        'Maintain full range of motion',
        'Keep wrists neutral',
        'Keep elbows stationary'
      ],
      korean: [
        '제어된 움직임에 집중',
        '완전한 가동범위 유지',
        '손목을 중립으로 유지',
        '팔꿈치를 고정하여 유지'
      ]
    },
    commonMistakes: {
      english: [
        'Swinging the weight',
        'Incomplete range of motion',
        'Bending wrists',
        'Moving elbows away from torso'
      ],
      korean: [
        '중량을 흔들기',
        '불완전한 가동범위',
        '손목 구부리기',
        '팔꿈치를 몸통에서 멀리 움직이기'
      ]
    },
    alternatives: ['ez-bar-wide-curl', 'cable-curl', 'dumbbell-curl']
  },

  {
    id: 'negative-pull-up',
    name: {
      english: 'Negative Pull-Up',
      korean: '네거티브 풀업',
      romanization: 'negeoribeu pul-eop'
    },
    description: {
      english: 'A pull-up variation focusing on the lowering phase to build strength for full pull-ups',
      korean: '완전한 풀업을 위한 힘을 기르기 위해 하강 단계에 집중하는 풀업 변형'
    },
    targetMuscles: {
      primary: ['광배근', '승모근', '능형근', '대원근', '상완이두근'],
      secondary: ['후면삼각근', '상완근', '척추기립근'],
      stabilizers: ['코어']
    },
    equipment: ['철봉'],
    category: 'compound',
    bodyParts: ['등', '팔'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Start in a dead hang position with pronated grip',
        'Raise body until head is above pull-up bar',
        'Slowly lower body over 3-5 seconds',
        'Return to full arm extension at bottom'
      ],
      korean: [
        '순수 그립으로 데드 행 자세로 시작',
        '머리가 철봉 위에 올 때까지 몸 올리기',
        '3-5초에 걸쳐 천천히 몸 내리기',
        '아래에서 팔을 완전히 펴기까지 돌아가기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '2세트',
      intermediate: '2-3세트',
      advanced: '3세트'
    },
    reps: {
      recommended: '3-6회',
      beginner: '3-5회',
      intermediate: '5-6회',
      advanced: '6-8회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/11/eccentric-pull-up.gif'
    },
    tags: ['등', '팔', '자중', '복합운동', '초급자', '편심성'],
    tips: {
      english: [
        'Slow down entire eccentric phase',
        'Maintain shoulder-width grip',
        'Focus on time under tension over repetition volume'
      ],
      korean: [
        '전체 편심성 단계를 천천히',
        '어깨 너비 그립 유지',
        '반복 횟수보다 긴장 지속 시간에 집중'
      ]
    },
    commonMistakes: {
      english: [
        'Slowing descent too late',
        'Incorrect grip width',
        'Prioritizing volume over tension'
      ],
      korean: [
        '하강을 너무 늦게 늦추기',
        '잘못된 그립 너비',
        '긴장보다 볼륨 우선시'
      ]
    },
    alternatives: ['assisted-pull-up', 'lat-pulldown', 'inverted-row']
  },
  {
    id: 'chin-up',
    name: {
      english: 'Chin-Up',
      korean: '친업',
      romanization: 'chinieop'
    },
    description: {
      english: 'A compound exercise using elbow flexion, scapular retraction and biased external shoulder rotation to train arms and back muscles',
      korean: '팔꿈치 굴곡, 견갑골 후퇴, 외회전을 이용해 팔과 등 근육을 단련하는 복합 운동'
    },
    category: 'compound',
    difficulty: 'intermediate',
    bodyParts: ['등', '팔', '어깨'],
    equipment: ['풀업바'],
    targetMuscles: {
      primary: ['이두근', '광배근', '승모근', '능형근', '원근'],
      secondary: ['상완근', '완요골근', '후면삼각근'],
      stabilizers: ['척추기립근', '코어', '흉근']
    },
    instructions: {
      english: [
        'Grasp pull-up bar with hands shoulder-width apart in supinated (underhand) grip',
        'Start in dead hang position with arms fully extended',
        'Contract biceps and lats',
        'Pull body upward, bending elbows',
        'Raise until bar is below chin',
        'Slowly lower back to starting dead hang position'
      ],
      korean: [
        '어깨너비로 손을 벌려 언더그립으로 풀업바 잡기',
        '팔을 완전히 펴고 데드행 자세에서 시작',
        '이두근과 광배근에 힘주기',
        '팔꿈치를 구부리며 몸을 위로 당기기',
        '바가 턱 아래 올 때까지 올리기',
        '천천히 시작 데드행 자세로 내리기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '6-12회',
      beginner: '3-8회',
      intermediate: '6-12회',
      advanced: '8-15회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/09/chin-ups.gif'
    },
    tags: ['등', '팔', '풀업바', '복합운동', '중급자'],
    tips: {
      english: [
        'Maintain controlled motion',
        'Keep core contracted',
        'Avoid using momentum',
        'Perform full range of motion'
      ],
      korean: [
        '제어된 동작으로 수행',
        '코어에 힘주고 유지',
        '반동 사용 금지',
        '전체 가동범위로 수행'
      ]
    },
    commonMistakes: {
      english: [
        'Kipping or using excessive momentum',
        'Poor range of motion',
        'Arching upper back',
        'Improper hand width'
      ],
      korean: [
        '키핑이나 과도한 반동 사용',
        '불충분한 가동범위',
        '상체 아치 형성',
        '부적절한 손 간격'
      ]
    },
    alternatives: ['pull-up', 'assisted-chin-up', 'lat-pulldown', 'inverted-row']
  },
  {
    id: 'barbell-push-press',
    name: {
      english: 'Barbell Push Press',
      korean: '바벨 푸시 프레스',
      romanization: 'babeol pusi peuleseu'
    },
    description: {
      english: 'An explosive full-body exercise favored by athletes and functional fitness enthusiasts for developing power and coordination',
      korean: '파워와 협응력 개발을 위해 선수들과 기능성 피트니스 애호가들이 선호하는 폭발적인 전신 운동'
    },
    category: 'compound',
    difficulty: 'intermediate',
    bodyParts: ['어깨', '팔', '다리', '코어'],
    equipment: ['바벨'],
    targetMuscles: {
      primary: ['삼각근', '상완삼두근', '대퇴사두근', '대둔근', '흉근'],
      secondary: ['코어', '척추기립근', '전거근', '고관절굴곡근', '햄스트링'],
      stabilizers: ['전완근', '종아리근', '중부등근']
    },
    instructions: {
      english: [
        'Stand with feet shoulder-width apart',
        'Rack barbell atop clavicles',
        'Grip barbell wider than shoulder-width',
        'Enter quarter squat stance',
        'Angle elbows forward',
        'Push through heels and extend knees',
        'Explosively thrust barbell overhead',
        'Fully extend arms'
      ],
      korean: [
        '어깨너비로 발을 벌리고 서기',
        '바벨을 쇄골 위에 올리기',
        '어깨너비보다 넓게 바벨 잡기',
        '쿼터 스쿼트 자세 취하기',
        '팔꿈치를 앞으로 각도주기',
        '발뒤꿈치로 밀며 무릎 펴기',
        '폭발적으로 바벨을 머리 위로 밀어올리기',
        '팔을 완전히 펴기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '3-8회',
      beginner: '5-8회',
      intermediate: '3-6회',
      advanced: '3-5회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/04/push-press.gif'
    },
    tags: ['어깨', '전신', '폭발력', '복합운동', '중급자'],
    tips: {
      english: [
        'Develops full-body power',
        'Improves explosiveness',
        'Enhances shoulder muscle loading',
        'Teaches balance and coordination'
      ],
      korean: [
        '전신 파워 개발',
        '폭발력 향상',
        '어깨 근육 부하 증대',
        '균형과 협응력 학습'
      ]
    },
    commonMistakes: {
      english: [
        'Hyperextending arms/shoulders',
        'Dipping too low during squat',
        'Pushing head forward',
        'Extending back or pushing out glutes'
      ],
      korean: [
        '팔/어깨 과신전',
        '스쿼트에서 너무 깊이 내려가기',
        '머리를 앞으로 내밀기',
        '등을 젖히거나 엉덩이 내밀기'
      ]
    },
    alternatives: ['overhead-press', 'dumbbell-push-press', 'thruster', 'military-press']
  },
  {
    id: 'tricep-overhead-extension',
    name: {
      english: 'Tricep Overhead Extension',
      korean: '삼두근 오버헤드 익스텐션',
      romanization: 'samdugeun obeohebdeu ikseuthensyeon'
    },
    description: {
      english: 'An isolation resistance exercise primarily performed for inducing muscular hypertrophy of the triceps brachii muscle group',
      korean: '삼두근 비대를 유도하기 위해 주로 수행되는 고립 저항 운동'
    },
    category: 'isolation',
    difficulty: 'beginner',
    bodyParts: ['팔'],
    equipment: ['덤벨'],
    targetMuscles: {
      primary: ['상완삼두근'],
      secondary: [],
      stabilizers: ['전면삼각근', '코어', '전완근']
    },
    instructions: {
      english: [
        'Stand upright or seated',
        'Hold weight behind head with elbows parallel to sides',
        'Palms facing upwards',
        'Extend arms upward, contracting triceps',
        'Lower weight back behind head, squeezing triceps'
      ],
      korean: [
        '똑바로 서거나 앉기',
        '팔꿈치를 옆구리와 평행하게 하고 머리 뒤에서 중량 잡기',
        '손바닥이 위를 향하게 하기',
        '삼두근을 수축시키며 팔을 위로 펴기',
        '삼두근을 조이며 중량을 머리 뒤로 천천히 내리기'
      ]
    },
    sets: {
      recommended: '3세트',
      beginner: '2-3세트',
      intermediate: '3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '8-16회',
      beginner: '10-16회',
      intermediate: '8-14회',
      advanced: '8-12회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/07/tricep-overhead-extension.gif'
    },
    tags: ['팔', '삼두근', '고립운동', '초급자'],
    tips: {
      english: [
        'Perform slowly and controlled',
        'Keep torso straight',
        'Maintain neutral spine',
        'Avoid hyperextending back'
      ],
      korean: [
        '천천히 제어된 동작으로 수행',
        '상체를 똑바로 유지',
        '중립적인 척추 유지',
        '등 과신전 금지'
      ]
    },
    commonMistakes: {
      english: [
        'Hyperextending back',
        'Dropping weights uncontrolled',
        'Jutting neck forward'
      ],
      korean: [
        '등 과신전',
        '중량을 제어하지 않고 떨어뜨리기',
        '목을 앞으로 내밀기'
      ]
    },
    alternatives: ['skull-crusher', 'tricep-pushdown', 'close-grip-bench-press', 'dips']
  },
  {
    id: 'leg-extension',
    name: {
      english: 'Leg Extension',
      korean: '레그 익스텐션',
      romanization: 'regeu ikseuthensyeon'
    },
    description: {
      english: 'A single-joint isolation exercise performed with machine-based resistance that specifically targets the quadriceps muscles',
      korean: '대퇴사두근을 특별히 타겟하는 머신 기반 저항을 이용한 단일 관절 고립 운동'
    },
    category: 'isolation',
    difficulty: 'beginner',
    bodyParts: ['다리'],
    equipment: ['레그익스텐션머신'],
    targetMuscles: {
      primary: ['대퇴사두근'],
      secondary: [],
      stabilizers: ['코어', '대둔근']
    },
    instructions: {
      english: [
        'Sit in the leg extension machine',
        'Adjust pads to be firmly against ankles',
        'Grip machine handles for stability',
        'Squeeze quadriceps and move shins upwards',
        'Stop just before full knee extension',
        'Slowly lower legs back to starting position'
      ],
      korean: [
        '레그 익스텐션 머신에 앉기',
        '패드가 발목에 단단히 닿도록 조정',
        '안정성을 위해 머신 핸들 잡기',
        '대퇴사두근을 조이며 정강이를 위로 움직이기',
        '무릎 완전신전 직전에서 멈추기',
        '천천히 다리를 시작 자세로 내리기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '2-3세트',
      intermediate: '2-3세트',
      advanced: '3세트'
    },
    reps: {
      recommended: '8-16회',
      beginner: '12-16회',
      intermediate: '10-14회',
      advanced: '8-12회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/08/leg-extension.gif'
    },
    tags: ['다리', '대퇴사두근', '머신', '고립운동', '초급자'],
    tips: {
      english: [
        'Perform after compound leg exercises',
        'Do not fully lock out knees',
        'Keep body stationary during movement',
        'Focus on controlled, deliberate movements'
      ],
      korean: [
        '복합 다리 운동 후에 수행',
        '무릎을 완전히 잠그지 않기',
        '동작 중 몸을 고정 유지',
        '제어된 의도적인 동작에 집중'
      ]
    },
    commonMistakes: {
      english: [
        'Locking out knees',
        'Moving other body parts',
        'Using excessive weight',
        'Poor machine adjustment'
      ],
      korean: [
        '무릎 완전 잠금',
        '다른 신체 부위 움직임',
        '과도한 중량 사용',
        '잘못된 머신 조정'
      ]
    },
    alternatives: ['squat', 'bulgarian-split-squat', 'lunge', 'leg-press']
  },
  {
    id: 'resistance-band-push-up',
    name: {
      english: 'Resistance Band Push-Up',
      korean: '저항밴드 푸시업',
      romanization: 'jeohangbaendeu pusieop'
    },
    description: {
      english: 'A push-up variation that incorporates a resistance band to add extra resistance and difficulty to the traditional push-up movement',
      korean: '전통적인 푸시업 동작에 추가 저항과 난이도를 더하기 위해 저항밴드를 사용하는 푸시업 변형'
    },
    category: 'compound',
    difficulty: 'intermediate',
    bodyParts: ['가슴', '팔', '어깨', '코어'],
    equipment: ['저항밴드'],
    targetMuscles: {
      primary: ['대흉근', '소흉근'],
      secondary: ['상완삼두근', '삼각근', '코어'],
      stabilizers: ['전거근', '전완근']
    },
    instructions: {
      english: [
        'Loop resistance band around back, across shoulder blades',
        'Grip band ends in each hand',
        'Start in plank position, hands shoulder-width apart',
        'Lower chest toward ground while maintaining straight body line',
        'Push back up to starting position, extending arms'
      ],
      korean: [
        '저항밴드를 등 뒤로 돌려 견갑골 사이에 걸치기',
        '각 손으로 밴드 양 끝 잡기',
        '어깨너비로 손을 벌리고 플랭크 자세 취하기',
        '몸을 일직선으로 유지하며 가슴을 바닥으로 내리기',
        '팔을 펴며 시작 자세로 밀어올리기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '8-12회',
      beginner: '6-10회',
      intermediate: '8-12회',
      advanced: '10-15회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/10/resistance-band-push-ups.gif'
    },
    tags: ['가슴', '저항밴드', '복합운동', '중급자'],
    tips: {
      english: [
        'Maintain proper form',
        'Keep core engaged',
        'Keep elbows close to body',
        'Control movement throughout'
      ],
      korean: [
        '적절한 폼 유지',
        '코어에 힘주고 유지',
        '팔꿈치를 몸에 가깝게 유지',
        '동작 전체를 제어하며 수행'
      ]
    },
    commonMistakes: {
      english: [
        'Sagging lower back',
        'Compromising form for more repetitions',
        'Using resistance band that\'s too challenging'
      ],
      korean: [
        '허리 처짐',
        '더 많은 반복을 위해 폼 타협',
        '너무 어려운 저항밴드 사용'
      ]
    },
    alternatives: ['push-up', 'wide-grip-push-up', 'close-grip-push-up', 'incline-push-up']
  },
  {
    id: 'smith-machine-squat',
    name: {
      english: 'Smith Machine Squat',
      korean: '스미스 머신 스쿼트',
      romanization: 'seumseu meosin seukwoteu'
    },
    description: {
      english: 'A multi-joint compound exercise using the Smith machine involving knee flexion, ankle flexion, and hip articulation for lower body strength',
      korean: '무릎 굴곡, 발목 굴곡, 고관절 움직임을 포함하는 하체 근력을 위한 스미스 머신을 이용한 다관절 복합 운동'
    },
    category: 'compound',
    difficulty: 'intermediate',
    bodyParts: ['다리', '엉덩이'],
    equipment: ['스미스머신', '바벨'],
    targetMuscles: {
      primary: ['대퇴사두근', '대둔근', '햄스트링'],
      secondary: ['종아리근', '척추기립근', '고관절굴곡근'],
      stabilizers: ['코어']
    },
    instructions: {
      english: [
        'Stand upright in smith machine',
        'Place bar across trapezius muscles',
        'Grip bar on both sides',
        'Position feet wider than hip-width, slightly ahead of body',
        'Point feet forward',
        'Disengage safety hooks',
        'Bend knees and hips until upper legs are parallel to ground',
        'Push through feet to return to starting position'
      ],
      korean: [
        '스미스 머신에서 똑바로 서기',
        '승모근 위에 바벨 올리기',
        '양손으로 바벨 잡기',
        '고관절보다 넓게, 몸보다 약간 앞에 발 위치시키기',
        '발가락을 앞으로 향하게 하기',
        '안전 고리 해제하기',
        '허벅지가 바닥과 평행이 될 때까지 무릎과 고관절 구부리기',
        '발로 밀어 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '2-3세트',
      intermediate: '2-3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '8-12회',
      beginner: '10-15회',
      intermediate: '8-12회',
      advanced: '6-10회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/08/smith-machine-squat.gif'
    },
    tags: ['다리', '스미스머신', '복합운동', '중급자'],
    tips: {
      english: [
        'Keep torso upright',
        'Push chest forward',
        'Brace abdominal muscles',
        'Maintain neutral spine'
      ],
      korean: [
        '상체를 똑바로 유지',
        '가슴을 앞으로 내밀기',
        '복근에 힘주기',
        '중립적인 척추 유지'
      ]
    },
    commonMistakes: {
      english: [
        'Placing feet directly under bar',
        'Pointing feet outward',
        'Using high-bar position',
        'Allowing upper back to curve'
      ],
      korean: [
        '발을 바벨 바로 아래 위치시키기',
        '발을 바깥쪽으로 향하게 하기',
        '하이바 포지션 사용',
        '등 상부가 굽어지게 하기'
      ]
    },
    alternatives: ['barbell-squat', 'goblet-squat', 'leg-press', 'front-squat']
  },
  {
    id: 'pause-deadlift',
    name: {
      english: 'Pause Deadlift',
      korean: '일시정지 데드리프트',
      romanization: 'ilsijeongji dedeulipeuteu'
    },
    description: {
      english: 'A deadlift variation where the lifter pauses briefly during the initial pull to increase muscle engagement and improve technique',
      korean: '초기 당기기 동작에서 잠깐 멈춰 근육 참여도를 높이고 기술을 향상시키는 데드리프트 변형'
    },
    category: 'compound',
    difficulty: 'advanced',
    bodyParts: ['등', '다리', '엉덩이'],
    equipment: ['바벨', '원판'],
    targetMuscles: {
      primary: ['대둔근', '햄스트링', '대퇴사두근'],
      secondary: ['승모근', '척추기립근', '광배근'],
      stabilizers: ['전완근', '복근', '삼각근']
    },
    instructions: {
      english: [
        'Set feet hip-width apart',
        'Bend knees and hips, maintain neutral spine',
        'Grip barbell with standard deadlift grip',
        'Initiate lift by pushing through heels',
        'Pause briefly when bar is a few inches off ground',
        'Hold pause for 1-2 seconds',
        'Complete lift by extending knees and hips',
        'Lower bar back to ground with controlled movement'
      ],
      korean: [
        '고관절 너비로 발을 벌리고 서기',
        '무릎과 고관절을 구부리고 중립적인 척추 유지',
        '표준 데드리프트 그립으로 바벨 잡기',
        '발뒤꿈치로 밀며 리프트 시작',
        '바벨이 바닥에서 몇 인치 떨어질 때 잠깐 멈추기',
        '1-2초간 일시정지 유지',
        '무릎과 고관절을 펴며 리프트 완료',
        '제어된 동작으로 바벨을 바닥으로 내리기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '2세트',
      intermediate: '2-3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '3-5회',
      beginner: '3-5회',
      intermediate: '3-5회',
      advanced: '3-5회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/09/pause-deadlift.gif'
    },
    tags: ['등', '다리', '바벨', '복합운동', '고급자'],
    tips: {
      english: [
        'Pause at a point that targets specific muscle weaknesses',
        'Focus on explosive movement after pause',
        'Maintain proper form throughout lift'
      ],
      korean: [
        '특정 근육 약점을 타겟하는 지점에서 멈추기',
        '일시정지 후 폭발적인 움직임에 집중',
        '리프트 전체에서 적절한 폼 유지'
      ]
    },
    commonMistakes: {
      english: [
        'Incorrect pause positioning',
        'Losing neutral spine during pause',
        'Using too heavy a weight'
      ],
      korean: [
        '잘못된 일시정지 위치',
        '일시정지 중 중립 척추 잃기',
        '너무 무거운 중량 사용'
      ]
    },
    alternatives: ['deadlift', 'deficit-deadlift', 'sumo-deadlift', 'rack-pull']
  },
  {
    id: 'incline-dumbbell-curl',
    name: {
      english: 'Incline Dumbbell Curl',
      korean: '인클라인 덤벨 컬',
      romanization: 'inklain deonbeol keol'
    },
    description: {
      english: 'A single-joint free weight isolation exercise primarily targeting biceps, typically used in bodybuilding for muscle hypertrophy',
      korean: '주로 이두근을 타겟하는 단일 관절 자유중량 고립 운동으로, 보통 근육 비대를 위한 보디빌딩에서 사용'
    },
    category: 'isolation',
    difficulty: 'beginner',
    bodyParts: ['팔'],
    equipment: ['덤벨', '인클라인벤치'],
    targetMuscles: {
      primary: ['이두근'],
      secondary: ['상완근', '완요골근'],
      stabilizers: ['전면삼각근', '코어']
    },
    instructions: {
      english: [
        'Set incline bench to 45-60 degree angle',
        'Sit/lie back on bench with back firmly pressed',
        'Hold dumbbells in supinated (palms up) grip',
        'Start with arms nearly fully extended',
        'Curl dumbbells upward by bending elbows',
        'Lift until forearms contact biceps',
        'Slowly lower dumbbells back to starting position'
      ],
      korean: [
        '인클라인 벤치를 45-60도 각도로 설정',
        '등을 단단히 대고 벤치에 앉거나 눕기',
        '손바닥이 위를 향하게 덤벨 잡기',
        '팔을 거의 완전히 펴고 시작',
        '팔꿈치를 구부려 덤벨을 위로 컬하기',
        '전완이 이두근에 닿을 때까지 올리기',
        '천천히 덤벨을 시작 자세로 내리기'
      ]
    },
    sets: {
      recommended: '3세트',
      beginner: '2-3세트',
      intermediate: '3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '8-12회',
      beginner: '8-12회',
      intermediate: '8-12회',
      advanced: '8-12회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/10/incline-dumbbell-curl.gif'
    },
    tags: ['팔', '이두근', '덤벨', '고립운동', '초급자'],
    tips: {
      english: [
        'Use lighter weights initially',
        'Maintain slow, controlled movements',
        'Keep elbows stationary throughout exercise'
      ],
      korean: [
        '처음에는 가벼운 중량 사용',
        '천천히 제어된 동작 유지',
        '운동 전체에서 팔꿈치 고정'
      ]
    },
    commonMistakes: {
      english: [
        'Swinging dumbbells',
        'Floating elbows',
        'Using incompatible bench angle'
      ],
      korean: [
        '덤벨 흔들기',
        '팔꿈치 떠오르기',
        '부적절한 벤치 각도 사용'
      ]
    },
    alternatives: ['hammer-curl', 'barbell-curl', 'cable-curl', 'preacher-curl']
  },
  {
    id: 'close-grip-pull-up',
    name: {
      english: 'Close Grip Pull-Up',
      korean: '클로즈 그립 풀업',
      romanization: 'keullojeu geurip puleop'
    },
    description: {
      english: 'A pull-up variation where hands are placed shoulder-width apart or closer, focusing on pulling with elbows tucked close to body',
      korean: '손을 어깨너비 또는 더 가깝게 두고 팔꿈치를 몸에 가깝게 당기는 데 집중하는 풀업 변형'
    },
    category: 'compound',
    difficulty: 'advanced',
    bodyParts: ['등', '팔', '어깨'],
    equipment: ['풀업바'],
    targetMuscles: {
      primary: ['광배근'],
      secondary: ['이두근', '전완근', '삼각근'],
      stabilizers: ['승모근', '능형근', '코어']
    },
    instructions: {
      english: [
        'Stand under pull-up bar',
        'Grip bar with hands shoulder-width apart or closer',
        'Palms facing away from body',
        'Engage core and back muscles',
        'Pull body up, keeping elbows close to sides',
        'Aim to bring chin above bar',
        'Slowly lower back to starting position'
      ],
      korean: [
        '풀업바 아래 서기',
        '어깨너비 또는 더 가깝게 바 잡기',
        '손바닥이 몸에서 멀어지게 향하기',
        '코어와 등 근육에 힘주기',
        '팔꿈치를 옆구리에 가깝게 유지하며 몸을 위로 당기기',
        '턱이 바 위에 오도록 목표하기',
        '천천히 시작 자세로 내리기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '5-10회',
      beginner: '3-6회',
      intermediate: '5-10회',
      advanced: '8-12회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/10/close-grip-pull-up.gif'
    },
    tags: ['등', '팔', '풀업바', '복합운동', '고급자'],
    tips: {
      english: [
        'Maintain proper form',
        'Avoid using momentum',
        'Control movement throughout',
        'Focus on muscle engagement'
      ],
      korean: [
        '적절한 폼 유지',
        '반동 사용 금지',
        '동작 전체를 제어',
        '근육 참여에 집중'
      ]
    },
    commonMistakes: {
      english: [
        'Swinging',
        'Using momentum',
        'Poor body control'
      ],
      korean: [
        '몸 흔들기',
        '반동 사용',
        '불량한 몸 제어'
      ]
    },
    alternatives: ['pull-up', 'chin-up', 'lat-pulldown', 'inverted-row']
  },
  {
    id: 'zottman-curl',
    name: {
      english: 'Zottman Curl',
      korean: '조트만 컬',
      romanization: 'joteuman keol'
    },
    description: {
      english: 'A compound arm exercise that combines bicep curl and reverse curl mechanics, targeting multiple arm muscle groups in a single movement',
      korean: '이두근 컬과 리버스 컬 메커니즘을 결합하여 한 번의 움직임으로 여러 팔 근육군을 타겟하는 복합 팔 운동'
    },
    category: 'isolation',
    difficulty: 'intermediate',
    bodyParts: ['팔'],
    equipment: ['덤벨'],
    targetMuscles: {
      primary: ['이두근', '전완굴곡근'],
      secondary: ['완요골근', '상완근'],
      stabilizers: ['전완신전근']
    },
    instructions: {
      english: [
        'Stand upright with dumbbells in neutral grip',
        'Curl dumbbells upward, turning palms upward',
        'At shoulder height, pronate wrists so palms face downward',
        'Slowly lower dumbbells in pronated grip',
        'Return to starting position'
      ],
      korean: [
        '중립 그립으로 덤벨을 잡고 똑바로 서기',
        '손바닥을 위로 돌리며 덤벨을 위로 컬하기',
        '어깨 높이에서 손목을 회내전시켜 손바닥이 아래를 향하게 하기',
        '회내전 그립으로 천천히 덤벨 내리기',
        '시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '2세트',
      intermediate: '2-3세트',
      advanced: '3세트'
    },
    reps: {
      recommended: '8-12회',
      beginner: '8-10회',
      intermediate: '8-12회',
      advanced: '10-12회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/03/dumbbell-seated-zottman-curl.gif'
    },
    tags: ['팔', '이두근', '전완', '덤벨', '중급자'],
    tips: {
      english: [
        'Perform slowly and controlled',
        'Keep elbows close to torso',
        'Focus on smooth wrist rotation',
        'Use lighter weights initially'
      ],
      korean: [
        '천천히 제어된 동작으로 수행',
        '팔꿈치를 몸통에 가깝게 유지',
        '부드러운 손목 회전에 집중',
        '처음에는 가벼운 중량 사용'
      ]
    },
    commonMistakes: {
      english: [
        'Twisting hands too rapidly',
        'Dropping weights quickly during descent',
        'Flaring elbows outward'
      ],
      korean: [
        '손을 너무 빠르게 비틀기',
        '하강 시 중량을 빨리 떨어뜨리기',
        '팔꿈치를 바깥쪽으로 벌리기'
      ]
    },
    alternatives: ['hammer-curl', 'reverse-curl', 'barbell-curl', 'cable-curl']
  },
  {
    id: 'incline-push-up',
    name: {
      english: 'Incline Push-Up',
      korean: '인클라인 푸시업',
      romanization: 'inklain pusieop'
    },
    description: {
      english: 'A variation of traditional push-ups that targets the lower portion of chest muscles by performing the exercise with elevated upper body',
      korean: '상체를 높인 상태에서 운동을 수행하여 가슴근육의 하부를 타겟하는 전통적인 푸시업의 변형'
    },
    category: 'compound',
    difficulty: 'beginner',
    bodyParts: ['가슴', '팔', '어깨'],
    equipment: ['벤치', '계단'],
    targetMuscles: {
      primary: ['대흉근하부'],
      secondary: ['전면삼각근', '상완삼두근', '전거근'],
      stabilizers: ['코어']
    },
    instructions: {
      english: [
        'Place hands on elevated surface, wider than shoulder-width',
        'Keep feet on ground, maintain straight body line',
        'Engage core muscles',
        'Lower chest toward elevated surface by bending elbows',
        'Pause briefly at bottom of movement',
        'Push back to starting position'
      ],
      korean: [
        '어깨너비보다 넓게 손을 높은 면에 올리기',
        '발을 바닥에 두고 몸을 일직선으로 유지',
        '코어 근육에 힘주기',
        '팔꿈치를 구부려 가슴을 높은 면으로 내리기',
        '동작 하단에서 잠깐 멈추기',
        '시작 자세로 밀어올리기'
      ]
    },
    sets: {
      recommended: '3세트',
      beginner: '2-3세트',
      intermediate: '3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '10-15회',
      beginner: '8-12회',
      intermediate: '10-15회',
      advanced: '12-18회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/04/incline-push-up-bench.gif'
    },
    tags: ['가슴', '맨몸', '초급자', '복합운동'],
    tips: {
      english: [
        'Maintain proper form',
        'Keep body in straight line',
        'Avoid hip sagging',
        'Focus on controlled movement'
      ],
      korean: [
        '적절한 폼 유지',
        '몸을 일직선으로 유지',
        '엉덩이 처짐 방지',
        '제어된 동작에 집중'
      ]
    },
    commonMistakes: {
      english: [
        'Hip sagging',
        'Incomplete range of motion',
        'Flaring elbows too wide'
      ],
      korean: [
        '엉덩이 처짐',
        '불완전한 가동범위',
        '팔꿈치를 너무 넓게 벌리기'
      ]
    },
    alternatives: ['push-up', 'wall-push-up', 'knee-push-up', 'decline-push-up']
  },
  {
    id: 'dumbbell-bicep-curl',
    name: {
      english: 'Dumbbell Bicep Curl',
      korean: '덤벨 이두근 컬',
      romanization: 'deonbeol idugeun keol'
    },
    description: {
      english: 'A single joint isolation exercise primarily involving elbow flexion that targets the biceps brachii muscle',
      korean: '주로 팔꿈치 굴곡을 포함하여 이두근을 타겟하는 단일 관절 고립 운동'
    },
    category: 'isolation',
    difficulty: 'beginner',
    bodyParts: ['팔'],
    equipment: ['덤벨'],
    targetMuscles: {
      primary: ['이두근'],
      secondary: ['상완근', '전완굴곡근'],
      stabilizers: ['전면삼각근', '코어']
    },
    instructions: {
      english: [
        'Stand upright with dumbbells at sides, palms facing outward',
        'Keep torso stationary and straight',
        'Keep elbows close to body',
        'Curl dumbbells upward until they reach shoulder height',
        'Squeeze biceps at top of movement',
        'Slowly lower dumbbells back to starting position'
      ],
      korean: [
        '덤벨을 옆구리에 두고 손바닥을 바깥쪽으로 향하게 똑바로 서기',
        '몸통을 고정하고 똑바로 유지',
        '팔꿈치를 몸에 가깝게 유지',
        '덤벨을 어깨 높이까지 위로 컬하기',
        '동작 상단에서 이두근 조이기',
        '천천히 덤벨을 시작 자세로 내리기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '2-3세트',
      intermediate: '2-3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '8-12회',
      beginner: '8-12회',
      intermediate: '8-12회',
      advanced: '8-12회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/03/dumbbell-bicep-curl.gif'
    },
    tags: ['팔', '이두근', '덤벨', '고립운동', '초급자'],
    tips: {
      english: [
        'Perform with full range of motion',
        'Maintain controlled, slow movement',
        'Avoid using momentum to lift weights'
      ],
      korean: [
        '전체 가동범위로 수행',
        '제어된 천천히 동작 유지',
        '중량을 들 때 반동 사용 금지'
      ]
    },
    commonMistakes: {
      english: [
        'Cheating/swinging weights',
        'Insufficient range of motion',
        'Detaching elbows from body',
        'Over-pronating or hyperextending wrists'
      ],
      korean: [
        '속임수/중량 흔들기',
        '불충분한 가동범위',
        '몸에서 팔꿈치 분리',
        '손목 과회내전 또는 과신전'
      ]
    },
    alternatives: ['barbell-curl', 'hammer-curl', 'cable-curl', 'preacher-curl']
  },
  {
    id: 'forearm-push-up',
    name: {
      english: 'Forearm Push-Up',
      korean: '전완 푸시업',
      romanization: 'jeonwan pusieop'
    },
    description: {
      english: 'A bodyweight exercise that emphasizes triceps recruitment by lowering onto forearms at the deepest part of the push-up movement',
      korean: '푸시업 동작의 가장 깊은 부분에서 전완까지 내려가 삼두근 참여를 강조하는 자중 운동'
    },
    category: 'compound',
    difficulty: 'intermediate',
    bodyParts: ['팔', '가슴', '어깨'],
    equipment: ['맨몸'],
    targetMuscles: {
      primary: ['상완삼두근', '전면삼각근', '흉근'],
      secondary: ['전완근', '전거근'],
      stabilizers: ['복근']
    },
    instructions: {
      english: [
        'Start in a plank position with hands shoulder-width apart',
        'Keep core contracted and glutes squeezed',
        'Lower chest towards ground, drawing elbows backward',
        'Allow forearms to follow torso until parallel to floor',
        'Forearms nearly flat on ground',
        'Push through palms, extending elbows to return to starting position'
      ],
      korean: [
        '어깨너비로 손을 벌리고 플랭크 자세에서 시작',
        '코어를 수축하고 둔근을 조이기',
        '팔꿈치를 뒤로 당기며 가슴을 바닥으로 내리기',
        '전완이 바닥과 평행이 될 때까지 몸통을 따라가기',
        '전완이 바닥에 거의 평평하게 놓이기',
        '손바닥으로 밀어 팔꿈치를 펴며 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '2세트',
      intermediate: '2-3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '6-12회',
      beginner: '4-8회',
      intermediate: '6-12회',
      advanced: '8-15회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/11/forearm-push-up.gif'
    },
    tags: ['팔', '삼두근', '맨몸', '복합운동', '중급자'],
    tips: {
      english: [
        'Pair with triceps isolation exercises for maximum hypertrophy',
        'Warm up wrists and elbows before performing',
        'Keep elbows close to torso',
        'Maintain a straight, rigid torso'
      ],
      korean: [
        '최대 비대를 위해 삼두근 고립 운동과 결합',
        '수행 전 손목과 팔꿈치 워밍업',
        '팔꿈치를 몸통에 가깝게 유지',
        '일직선의 단단한 몸통 유지'
      ]
    },
    commonMistakes: {
      english: [
        'Flaring elbows outward',
        'Twisting wrists',
        'Arching lower back/pelvis'
      ],
      korean: [
        '팔꿈치를 바깥쪽으로 벌리기',
        '손목 비틀기',
        '허리/골반 아치 형성'
      ]
    },
    alternatives: ['push-up', 'tricep-dips', 'diamond-push-up', 'close-grip-push-up']
  },
  {
    id: 'wrist-push-up',
    name: {
      english: 'Wrist Push-Up',
      korean: '손목 푸시업',
      romanization: 'sonmok pusieop'
    },
    description: {
      english: 'An advanced calisthenic movement focusing on wrist and forearm conditioning, primarily used in martial arts training',
      korean: '주로 무술 훈련에서 사용되는 손목과 전완 컨디셔닝에 집중하는 고급 맨몸 운동'
    },
    category: 'compound',
    difficulty: 'advanced',
    bodyParts: ['가슴', '팔', '어깨'],
    equipment: ['요가매트'],
    targetMuscles: {
      primary: ['흉근', '전면삼각근', '상완삼두근'],
      secondary: ['완요골근', '전거근'],
      stabilizers: ['코어', '전완근', '대둔근']
    },
    instructions: {
      english: [
        'Start in a push-up plank position with hands bent inwards',
        'Fingers pointed at each other, knuckles touching the floor',
        'Lower chest towards ground while maintaining wrist stability',
        'Push through wrists to return to starting position'
      ],
      korean: [
        '손을 안쪽으로 구부린 푸시업 플랭크 자세에서 시작',
        '손가락이 서로를 향하게 하고 관절이 바닥에 닿게 하기',
        '손목 안정성을 유지하며 가슴을 바닥으로 내리기',
        '손목으로 밀어 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '1-2세트',
      intermediate: '2-3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '3-8회',
      beginner: '1-5회',
      intermediate: '3-8회',
      advanced: '5-12회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/04/full-wrist-push-up.gif'
    },
    tags: ['가슴', '손목', '무술', '고급자', '맨몸'],
    tips: {
      english: [
        'Perform on a soft surface for comfort',
        'Keep wrists stable throughout movement',
        'Move slowly and controlled',
        'Recommended for experienced athletes'
      ],
      korean: [
        '편안함을 위해 부드러운 표면에서 수행',
        '동작 전체에서 손목 안정성 유지',
        '천천히 제어된 동작으로 이동',
        '숙련된 운동선수에게 권장'
      ]
    },
    commonMistakes: {
      english: [
        'Extending wrists at maximum depth',
        'Starting before proper conditioning',
        'Flaring elbows',
        'Kipping or cheating the push-up'
      ],
      korean: [
        '최대 깊이에서 손목 과신전',
        '적절한 컨디셔닝 전에 시작',
        '팔꿈치 벌리기',
        '키핑이나 푸시업 속임수'
      ]
    },
    alternatives: ['knuckle-push-up', 'fingertip-push-up', 'diamond-push-up', 'hindu-push-up']
  },
  {
    id: 'assisted-push-up',
    name: {
      english: 'Assisted Push-Up',
      korean: '보조 푸시업',
      romanization: 'bojo pusieop'
    },
    description: {
      english: 'A multi-joint compound exercise performed as a substitute to conventional push-ups, usually for novice exercisers',
      korean: '보통 초보 운동자를 위해 일반적인 푸시업 대신 수행되는 다관절 복합 운동'
    },
    category: 'compound',
    difficulty: 'beginner',
    bodyParts: ['가슴', '팔', '어깨'],
    equipment: ['저항밴드', 'TRX밴드'],
    targetMuscles: {
      primary: ['흉근', '전면삼각근', '상완삼두근'],
      secondary: ['전거근', '복근', '대둔근'],
      stabilizers: ['전완근']
    },
    instructions: {
      english: [
        'Wrap assistance equipment around torso/hips',
        'Start in plank position with core contracted',
        'Hands set laterally parallel to shoulders',
        'Bend elbows, lower torso near floor',
        'Pause briefly at bottom',
        'Push through palms to return to starting position'
      ],
      korean: [
        '보조 장비를 몸통/엉덩이 둘레에 감기',
        '코어를 수축하고 플랭크 자세에서 시작',
        '손을 어깨와 평행하게 옆으로 설정',
        '팔꿈치를 구부려 몸통을 바닥 근처로 내리기',
        '하단에서 잠깐 멈추기',
        '손바닥으로 밀어 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '2-3세트',
      intermediate: '3세트',
      advanced: '3세트'
    },
    reps: {
      recommended: '8-15회',
      beginner: '5-12회',
      intermediate: '8-15회',
      advanced: '10-18회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/04/assisted-push-up.gif'
    },
    tags: ['가슴', '초급자', '보조운동', '복합운동'],
    tips: {
      english: [
        'Maintain proper form',
        'Keep core engaged',
        'Move slowly and controlled',
        'Avoid bouncing at bottom of movement'
      ],
      korean: [
        '적절한 폼 유지',
        '코어 참여 유지',
        '천천히 제어된 동작',
        '동작 하단에서 바운싱 금지'
      ]
    },
    commonMistakes: {
      english: [
        'Placing equipment around legs',
        'Bouncing at depth',
        'Poor torso/back curvature'
      ],
      korean: [
        '다리 주변에 장비 배치',
        '깊이에서 바운싱',
        '불량한 몸통/등 곡률'
      ]
    },
    alternatives: ['knee-push-up', 'incline-push-up', 'wall-push-up', 'negative-push-up']
  },
  {
    id: 'barbell-reverse-wrist-curl',
    name: {
      english: 'Barbell Reverse Wrist Curl',
      korean: '바벨 리버스 손목 컬',
      romanization: 'babeol ribeosu sonmok keol'
    },
    description: {
      english: 'A popular exercise that specifically targets the muscles in the forearms and wrists by performing a wrist extension movement with an overhand grip',
      korean: '오버핸드 그립으로 손목 신전 동작을 수행하여 전완과 손목의 근육을 특별히 타겟하는 인기 있는 운동'
    },
    category: 'isolation',
    difficulty: 'beginner',
    bodyParts: ['팔'],
    equipment: ['바벨', '벤치'],
    targetMuscles: {
      primary: ['손목신전근', '완요골근', '전완근'],
      secondary: ['회내원근', '요측수근굴근'],
      stabilizers: ['코어']
    },
    instructions: {
      english: [
        'Take an overhand grip on the barbell, palms facing down',
        'Sit on a bench, leaning forward with forearms resting on thighs',
        'Keep elbows stationary',
        'Curl the barbell upward by extending the wrists',
        'Pause briefly at the top of the movement',
        'Slowly lower the barbell back to starting position'
      ],
      korean: [
        '손바닥이 아래를 향하게 바벨을 오버핸드 그립으로 잡기',
        '벤치에 앉아 앞으로 기울이고 전완을 허벅지에 올리기',
        '팔꿈치를 고정 유지',
        '손목을 신전시켜 바벨을 위로 컬하기',
        '동작 상단에서 잠깐 멈추기',
        '천천히 바벨을 시작 자세로 내리기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '2세트',
      intermediate: '2-3세트',
      advanced: '3세트'
    },
    reps: {
      recommended: '12-20회',
      beginner: '12-16회',
      intermediate: '12-20회',
      advanced: '15-20회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/03/barbell-reverse-wrist-curl.gif'
    },
    tags: ['팔', '전완', '손목', '바벨', '고립운동'],
    tips: {
      english: [
        'Maintain proper form',
        'Keep elbows fixed',
        'Avoid using momentum',
        'Gradually increase weight as strength improves'
      ],
      korean: [
        '적절한 폼 유지',
        '팔꿈치 고정',
        '반동 사용 금지',
        '근력 향상에 따라 점진적 중량 증가'
      ]
    },
    commonMistakes: {
      english: [
        'Using momentum to lift weight',
        'Not keeping elbows stationary',
        'Selecting weights too heavy for proper technique'
      ],
      korean: [
        '중량을 들 때 반동 사용',
        '팔꿈치 고정하지 않기',
        '적절한 기술에 비해 너무 무거운 중량 선택'
      ]
    },
    alternatives: ['dumbbell-reverse-wrist-curl', 'wrist-roller', 'reverse-barbell-curl', 'hammer-curl']
  },
  {
    id: 'scapular-pull-up',
    name: {
      english: 'Scapular Pull-Up',
      korean: '견갑골 풀업',
      romanization: 'gyeongapgol puleop'
    },
    description: {
      english: 'An exercise that targets the muscles of the back, shoulders, and arms, focusing on activating the shoulder blades without performing a full pull-up',
      korean: '전체 풀업을 수행하지 않고 견갑골 활성화에 집중하여 등, 어깨, 팔 근육을 타겟하는 운동'
    },
    category: 'isolation',
    difficulty: 'beginner',
    bodyParts: ['등', '어깨'],
    equipment: ['풀업바'],
    targetMuscles: {
      primary: ['능형근', '하부승모근'],
      secondary: ['광배근', '이두근'],
      stabilizers: ['코어', '전완근']
    },
    instructions: {
      english: [
        'Hang from the pull-up bar with arms fully extended',
        'Relax shoulders initially',
        'Engage shoulder blades by pulling them down and back towards the spine',
        'Hold the retracted position for a few seconds',
        'Slowly return to the starting dead hang position'
      ],
      korean: [
        '팔을 완전히 펴고 풀업바에 매달리기',
        '처음에는 어깨 이완하기',
        '견갑골을 아래로 당기고 척추 쪽으로 후퇴시켜 활성화하기',
        '후퇴 자세를 몇 초간 유지하기',
        '천천히 시작 데드행 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '2-3세트',
      intermediate: '3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '8-15회',
      beginner: '5-10회',
      intermediate: '8-15회',
      advanced: '12-20회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/04/scapular-pull-up.gif'
    },
    tags: ['등', '어깨', '견갑골', '풀업바', '초급자'],
    tips: {
      english: [
        'Maintain control throughout the movement',
        'Keep arms straight',
        'Avoid swinging or kipping motions',
        'Focus on scapular muscle engagement'
      ],
      korean: [
        '동작 전체에서 제어 유지',
        '팔을 똑바로 유지',
        '흔들거나 키핑 동작 금지',
        '견갑골 근육 참여에 집중'
      ]
    },
    commonMistakes: {
      english: [
        'Using momentum',
        'Rushing the exercise',
        'Not maintaining proper form'
      ],
      korean: [
        '반동 사용',
        '운동을 급하게 수행',
        '적절한 폼 유지하지 않기'
      ]
    },
    alternatives: ['dead-hang', 'band-pull-apart', 'face-pull', 'reverse-fly']
  },
  {
    id: 'barbell-power-clean',
    name: {
      english: 'Barbell Power Clean',
      korean: '바벨 파워 클린',
      romanization: 'babeol pawo keullin'
    },
    description: {
      english: 'A highly explosive barbell exercise that makes use of the entire body to push a barbell up to shoulder height',
      korean: '바벨을 어깨 높이까지 밀어올리기 위해 전신을 사용하는 매우 폭발적인 바벨 운동'
    },
    category: 'compound',
    difficulty: 'advanced',
    bodyParts: ['전신', '등', '다리', '어깨'],
    equipment: ['바벨', '원판'],
    targetMuscles: {
      primary: ['대둔근', '햄스트링', '대퇴사두근', '광배근', '승모근', '종아리근'],
      secondary: ['이두근', '삼각근', '척추기립근', '코어', '능형근'],
      stabilizers: ['전완근', '중부등근']
    },
    instructions: {
      english: [
        'Start with barbell near shins, feet hip-width apart',
        'Grip bar wider than shoulder-width',
        'Maintain neutral spine and braced core',
        'Push through feet, extending hips and knees',
        'As bar reaches thigh level, rapidly bend knees and thrust hips forward',
        'Shrug shoulders and pull elbows forward',
        'Squat under bar, catching in front rack position',
        'Rise to standing position'
      ],
      korean: [
        '바벨을 정강이 근처에 두고 고관절 너비로 발 벌리기',
        '어깨너비보다 넓게 바 잡기',
        '중립 척추와 조인 코어 유지',
        '발로 밀어 고관절과 무릎 신전',
        '바가 허벅지 수준에 달하면 빠르게 무릎을 구부리고 고관절을 앞으로 밀기',
        '어깨를 으쓱하고 팔꿈치를 앞으로 당기기',
        '바 아래로 스쿼트하여 프론트 랙 자세로 잡기',
        '서 있는 자세로 일어나기'
      ]
    },
    sets: {
      recommended: '3-5세트',
      beginner: '3세트',
      intermediate: '4세트',
      advanced: '5세트'
    },
    reps: {
      recommended: '3-5회',
      beginner: '5-8회',
      intermediate: '3-5회',
      advanced: '3-5회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/04/power-clean.gif'
    },
    tags: ['전신', '폭발력', '바벨', '복합운동', '고급자'],
    tips: {
      english: [
        'Perform when muscles are fresh',
        'Keep bar close to body',
        'Focus on explosive movement',
        'Do not pull with arms'
      ],
      korean: [
        '근육이 신선할 때 수행',
        '바를 몸에 가깝게 유지',
        '폭발적인 움직임에 집중',
        '팔로 당기지 말기'
      ]
    },
    commonMistakes: {
      english: [
        'Poor spinal alignment',
        'Pulling with arms',
        'Bar drifting away from body',
        'Dropping elbows in front rack position'
      ],
      korean: [
        '불량한 척추 정렬',
        '팔로 당기기',
        '바가 몸에서 멀어지기',
        '프론트 랙 자세에서 팔꿈치 떨어뜨리기'
      ]
    },
    alternatives: ['hang-clean', 'dumbbell-clean', 'kettlebell-clean', 'clean-and-jerk']
  },
  {
    id: 'neutral-grip-pull-up',
    name: {
      english: 'Neutral Grip Pull-Up',
      korean: '중립 그립 풀업',
      romanization: 'junglib geurip puleop'
    },
    description: {
      english: 'A bodyweight compound exercise performed with hands gripping parallel bars, palms facing each other, focusing on arm and back muscle development',
      korean: '손바닥이 서로를 향하게 평행 바를 잡고 수행하는 팔과 등 근육 발달에 집중하는 자중 복합 운동'
    },
    category: 'compound',
    difficulty: 'beginner',
    bodyParts: ['등', '팔', '어깨'],
    equipment: ['평행풀업바'],
    targetMuscles: {
      primary: ['상완근', '완요골근', '이두근', '광배근', '승모근', '능형근', '대원근', '극하근'],
      secondary: ['후면삼각근', '코어', '흉근'],
      stabilizers: ['전완근', '전거근']
    },
    instructions: {
      english: [
        'Start in a dead hang position with hands on parallel bars',
        'Palms facing each other, wrists neutral',
        'Contract core to prevent swinging',
        'Pull body upward by bending elbows',
        'Raise head above bars',
        'Slowly lower back to starting position'
      ],
      korean: [
        '평행 바에 손을 두고 데드행 자세에서 시작',
        '손바닥이 서로를 향하고 손목은 중립',
        '흔들림을 방지하기 위해 코어 수축',
        '팔꿈치를 구부려 몸을 위로 당기기',
        '머리를 바 위로 올리기',
        '천천히 시작 자세로 내리기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '6-12회',
      beginner: '3-8회',
      intermediate: '6-12회',
      advanced: '8-15회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/03/neutral-grip-pull-ups-shoulder-width.gif'
    },
    tags: ['등', '팔', '중립그립', '풀업바', '초급자'],
    tips: {
      english: [
        'Maintain a controlled motion',
        'Avoid swinging or kipping',
        'Complete full range of motion',
        'Keep elbows close to body'
      ],
      korean: [
        '제어된 동작 유지',
        '흔들거나 키핑 금지',
        '전체 가동범위 완성',
        '팔꿈치를 몸에 가깝게 유지'
      ]
    },
    commonMistakes: {
      english: [
        'Swinging lower body',
        'Insufficient range of motion',
        'Flaring elbows outwards'
      ],
      korean: [
        '하체 흔들기',
        '불충분한 가동범위',
        '팔꿈치를 바깥쪽으로 벌리기'
      ]
    },
    alternatives: ['pull-up', 'chin-up', 'lat-pulldown', 'hammer-curl-pull-up']
  },
  {
    id: 'clapping-push-up',
    name: {
      english: 'Clapping Push-Up',
      korean: '박수 푸시업',
      romanization: 'baksu pusieop'
    },
    description: {
      english: 'An advanced plyometric bodyweight exercise involving explosive push-up movement where the hands leave the ground and clap mid-air before returning',
      korean: '손이 땅에서 떨어져 공중에서 박수를 치고 돌아오는 폭발적인 푸시업 동작을 포함하는 고급 플라이오메트릭 자중 운동'
    },
    category: 'compound',
    difficulty: 'advanced',
    bodyParts: ['가슴', '팔', '어깨'],
    equipment: ['맨몸'],
    targetMuscles: {
      primary: ['흉근', '전면삼각근', '상완삼두근'],
      secondary: ['전거근', '중부삼각근'],
      stabilizers: ['복근', '전완근', '대둔근']
    },
    instructions: {
      english: [
        'Start in standard push-up plank position',
        'Lower chest toward ground',
        'Pause briefly at bottom position',
        'Explosively push palms against ground',
        'Launch torso into air',
        'Clap hands mid-air',
        'Rapidly return hands to floor',
        'Catch yourself in original plank position'
      ],
      korean: [
        '표준 푸시업 플랭크 자세에서 시작',
        '가슴을 바닥으로 내리기',
        '하단 자세에서 잠깐 멈추기',
        '손바닥으로 땅을 폭발적으로 밀기',
        '몸통을 공중으로 발사하기',
        '공중에서 손뼉 치기',
        '빠르게 손을 바닥으로 되돌리기',
        '원래 플랭크 자세로 자신을 잡기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '1-2세트',
      intermediate: '2-3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '3-8회',
      beginner: '1-5회',
      intermediate: '3-8회',
      advanced: '5-12회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/04/clapping-push-up.gif'
    },
    tags: ['가슴', '폭발력', '플라이오메트릭', '고급자', '맨몸'],
    tips: {
      english: [
        'Maintain core and glute engagement',
        'Keep lower body stable during movement',
        'Perform on soft, non-slip surface',
        'Master conventional push-ups first'
      ],
      korean: [
        '코어와 둔근 참여 유지',
        '동작 중 하체 안정성 유지',
        '부드럽고 미끄럽지 않은 표면에서 수행',
        '먼저 일반 푸시업 마스터하기'
      ]
    },
    commonMistakes: {
      english: [
        'Allowing lower body to rise with torso',
        'Extending wrists/fingers during lift-off',
        'Hands not parallel with shoulders',
        'Failing to engage core and glutes'
      ],
      korean: [
        '몸통과 함께 하체가 올라가게 하기',
        '들어올릴 때 손목/손가락 신전',
        '손이 어깨와 평행하지 않음',
        '코어와 둔근 참여 실패'
      ]
    },
    alternatives: ['plyometric-push-up', 'explosive-push-up', 'medicine-ball-push-up', 'hindu-push-up']
  },
  {
    id: 'weighted-push-up',
    name: {
      english: 'Weighted Push-Up',
      korean: '웨이트 푸시업',
      romanization: 'weiteu pusieop'
    },
    description: {
      english: 'A push-up variation that adds external weight to increase resistance and muscle development, typically performed by intermediate to advanced exercisers',
      korean: '저항을 증가시키고 근육 발달을 위해 외부 중량을 추가하는 푸시업 변형으로, 보통 중급자에서 고급자가 수행'
    },
    category: 'compound',
    difficulty: 'intermediate',
    bodyParts: ['가슴', '팔', '어깨'],
    equipment: ['웨이트조끼', '원판', '백팩'],
    targetMuscles: {
      primary: ['흉근', '전면삼각근', '상완삼두근'],
      secondary: ['전거근', '코어', '중부삼각근'],
      stabilizers: ['전완근', '대둔근']
    },
    instructions: {
      english: [
        'Start in a plank position',
        'Hands wider than shoulder-width apart',
        'Core firmly contracted',
        'Lower chest close to floor',
        'Push back up to starting position'
      ],
      korean: [
        '플랭크 자세에서 시작',
        '어깨너비보다 넓게 손 벌리기',
        '코어를 단단히 수축',
        '가슴을 바닥 가까이 내리기',
        '시작 자세로 밀어올리기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '5-10회',
      beginner: '3-8회',
      intermediate: '5-10회',
      advanced: '8-12회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/05/weighted-push-up.gif'
    },
    tags: ['가슴', '웨이트', '복합운동', '중급자'],
    tips: {
      english: [
        'Maintain proper form',
        'Ensure weight is centered on upper back',
        'Keep hands properly spaced',
        'Warm up with regular push-ups first'
      ],
      korean: [
        '적절한 폼 유지',
        '중량이 등 상부 중앙에 위치하도록 보장',
        '손 간격을 적절히 유지',
        '먼저 일반 푸시업으로 워밍업'
      ]
    },
    commonMistakes: {
      english: [
        'Placing weight on wrong part of back',
        'Setting hands too close together',
        'Using multiple unsecured weight plates'
      ],
      korean: [
        '등의 잘못된 부분에 중량 배치',
        '손을 너무 가깝게 설정',
        '고정되지 않은 여러 원판 사용'
      ]
    },
    alternatives: ['push-up', 'decline-push-up', 'diamond-push-up', 'archer-push-up']
  },
  {
    id: 't-bar-row',
    name: {
      english: 'T-Bar Row',
      korean: 'T바 로우',
      romanization: 'tiba lou'
    },
    description: {
      english: 'A compound back exercise that allows for a neutral grip and horizontal torso angle, targeting multiple back muscles with high loading capacity',
      korean: '중립 그립과 수평 몸통 각도를 허용하여 높은 부하 용량으로 여러 등 근육을 타겟하는 복합 등 운동'
    },
    category: 'compound',
    difficulty: 'beginner',
    bodyParts: ['등', '팔', '어깨'],
    equipment: ['바벨', '원판', 'T바어태치먼트'],
    targetMuscles: {
      primary: ['승모근', '후면삼각근', '광배근', '능형근', '대원근', '소원근', '이두근', '극하근'],
      secondary: ['완요골근', '척추기립근', '상완근', '중부삼각근'],
      stabilizers: ['코어']
    },
    instructions: {
      english: [
        'Step over loaded barbell with legs spread',
        'Secure opposite barbell end to floor',
        'Bend forward at 45-degree angle',
        'Grip T-bar handles',
        'Maintain neutral spine',
        'Pull barbell upwards until plates nearly touch chest',
        'Slowly return to starting position'
      ],
      korean: [
        '다리를 벌리고 바벨 위로 서기',
        '바벨의 반대쪽 끝을 바닥에 고정',
        '45도 각도로 앞으로 구부리기',
        'T바 핸들 잡기',
        '중립 척추 유지',
        '원판이 가슴에 거의 닿을 때까지 바벨을 위로 당기기',
        '천천히 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '5-8회',
      beginner: '6-10회',
      intermediate: '5-8회',
      advanced: '5-8회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/08/t-bar-row.gif'
    },
    tags: ['등', 'T바', '복합운동', '초급자'],
    tips: {
      english: [
        'Maintain controlled, slow movement',
        'Keep elbows close to torso',
        'Bend knees slightly',
        'Use smaller plates for fuller range of motion'
      ],
      korean: [
        '제어된 천천히 동작 유지',
        '팔꿈치를 몸통에 가깝게 유지',
        '무릎을 약간 구부리기',
        '더 완전한 가동범위를 위해 작은 원판 사용'
      ]
    },
    commonMistakes: {
      english: [
        'Jerking bar by bending torso',
        'Limiting range of motion with large plates',
        'Flaring elbows outward',
        'Fully extending legs'
      ],
      korean: [
        '몸통을 구부려 바를 급격히 당기기',
        '큰 원판으로 가동범위 제한',
        '팔꿈치를 바깥쪽으로 벌리기',
        '다리를 완전히 펴기'
      ]
    },
    alternatives: ['barbell-row', 'dumbbell-row', 'cable-row', 'chest-supported-row']
  },
  {
    id: 'donkey-calf-raise',
    name: {
      english: 'Donkey Calf Raise',
      korean: '동키 종아리 레이즈',
      romanization: 'dongki jongari reijeu'
    },
    description: {
      english: 'A calisthenic isolation exercise targeting the calf muscles, performed by bending forward at the waist with heels hanging off an elevated platform',
      korean: '허리에서 앞으로 구부리고 발뒤꿈치를 높은 플랫폼에서 매달아 종아리 근육을 타겟하는 맨몸 고립 운동'
    },
    category: 'isolation',
    difficulty: 'intermediate',
    bodyParts: ['다리'],
    equipment: ['플라이오박스', '계단'],
    targetMuscles: {
      primary: ['비복근'],
      secondary: ['가자미근'],
      stabilizers: ['코어', '전완근']
    },
    instructions: {
      english: [
        'Place balls of feet on elevated platform, heels hanging off edge',
        'Bend at waist, gripping nearby object for support',
        'Slowly lower heels down to maximum ankle range of motion',
        'Pause briefly at bottom position',
        'Contract calf muscles and rise up to tiptoes',
        'Return to starting position'
      ],
      korean: [
        '발가락 끝을 높은 플랫폼에 올리고 발뒤꿈치는 가장자리에 매달기',
        '허리에서 구부리고 지지를 위해 근처 물체 잡기',
        '최대 발목 가동범위까지 천천히 발뒤꿈치 내리기',
        '하단 자세에서 잠깐 멈추기',
        '종아리 근육을 수축시키고 발끝으로 올라가기',
        '시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '2세트',
      intermediate: '2-3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '10-20회',
      beginner: '8-15회',
      intermediate: '10-20회',
      advanced: '15-25회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/04/donkey-calf-raise.gif'
    },
    tags: ['다리', '종아리', '맨몸', '고립운동', '중급자'],
    tips: {
      english: [
        'Keep knees fully extended',
        'Perform slowly and controlled',
        'Bend torso nearly perpendicular to floor',
        'Focus on full range of motion'
      ],
      korean: [
        '무릎을 완전히 펴고 유지',
        '천천히 제어된 동작으로 수행',
        '몸통을 바닥과 거의 수직으로 구부리기',
        '전체 가동범위에 집중'
      ]
    },
    commonMistakes: {
      english: [
        'Bouncing instead of controlled movement',
        'Bending knees during exercise',
        'Insufficient trunk bend'
      ],
      korean: [
        '제어된 동작 대신 바운싱',
        '운동 중 무릎 구부리기',
        '불충분한 몸통 굽힘'
      ]
    },
    alternatives: ['standing-calf-raise', 'seated-calf-raise', 'single-leg-calf-raise', 'jump-rope']
  },
  {
    id: 'svend-press',
    name: {
      english: 'Svend Press',
      korean: '스벤드 프레스',
      romanization: 'seubenedeu peuleseu'
    },
    description: {
      english: 'A unique isometric chest exercise focusing on constant opposing tension to stimulate muscle growth, performed by pressing a weight plate between hands',
      korean: '근육 성장을 자극하기 위해 지속적인 대항 장력에 집중하는 독특한 등척성 가슴 운동으로, 손 사이에 원판을 눌러서 수행'
    },
    category: 'isolation',
    difficulty: 'beginner',
    bodyParts: ['가슴', '팔', '어깨'],
    equipment: ['원판'],
    targetMuscles: {
      primary: ['흉근', '전면삼각근'],
      secondary: ['상완삼두근', '이두근', '중부삼각근'],
      stabilizers: ['코어', '전완근']
    },
    instructions: {
      english: [
        'Hold weight plate at sternum level, close to chest',
        'Arms bent at sides, plate held by opposing hand forces',
        'Rotate shoulders backward, push chest outward',
        'Squeeze plate and extend elbows, pushing plate away from chest',
        'Extend arms nearly fully',
        'Squeeze chest again',
        'Reverse motion to return to starting position'
      ],
      korean: [
        '원판을 흉골 높이에서 가슴 가까이 잡기',
        '팔을 옆으로 구부리고 대항하는 손 힘으로 원판 잡기',
        '어깨를 뒤로 돌리고 가슴을 바깥으로 밀기',
        '원판을 조이고 팔꿈치를 펴서 원판을 가슴에서 멀리 밀기',
        '팔을 거의 완전히 펴기',
        '가슴을 다시 조이기',
        '역동작으로 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '2세트',
      intermediate: '2-3세트',
      advanced: '3세트'
    },
    reps: {
      recommended: '12회',
      beginner: '8-12회',
      intermediate: '12회',
      advanced: '12-15회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/03/svend-press.gif'
    },
    tags: ['가슴', '등척성', '원판', '고립운동', '초급자'],
    tips: {
      english: [
        'Perform slowly (3 seconds per phase)',
        'Maintain tension in pectoral muscles',
        'Keep shoulders rolled upward and slightly back',
        'Keep plate at sternum height'
      ],
      korean: [
        '천천히 수행 (단계당 3초)',
        '가슴근육에 긴장 유지',
        '어깨를 위로 말고 약간 뒤로 유지',
        '원판을 흉골 높이에 유지'
      ]
    },
    commonMistakes: {
      english: [
        'Rushing repetitions',
        'Depressing shoulder blades',
        'Raising plate above shoulder height'
      ],
      korean: [
        '반복을 급하게 수행',
        '견갑골 하강',
        '원판을 어깨 높이 위로 올리기'
      ]
    },
    alternatives: ['chest-squeeze', 'dumbbell-fly', 'cable-fly', 'pec-deck']
  },
  {
    id: 'dumbbell-sumo-deadlift',
    name: {
      english: 'Dumbbell Sumo Deadlift',
      korean: '덤벨 스모 데드리프트',
      romanization: 'deonbeol seumo dedeulipeuteu'
    },
    description: {
      english: 'A compound lower body exercise that provides a wider range of motion compared to conventional barbell deadlifts, targeting multiple muscle groups',
      korean: '일반적인 바벨 데드리프트에 비해 더 넓은 가동범위를 제공하여 여러 근육군을 타겟하는 복합 하체 운동'
    },
    category: 'compound',
    difficulty: 'intermediate',
    bodyParts: ['다리', '등', '엉덩이'],
    equipment: ['덤벨'],
    targetMuscles: {
      primary: ['대퇴사두근', '햄스트링', '대둔근', '내전근', '하부등근'],
      secondary: ['종아리근', '코어', '그립근'],
      stabilizers: ['척추기립근', '승모근']
    },
    instructions: {
      english: [
        'Stand with feet wider than shoulder-width, toes pointed outward',
        'Position dumbbells in front of you',
        'Bend knees and lower hips to grab dumbbells with an overhand grip',
        'Keep back straight and core engaged',
        'Extend hips and knees to stand upright, lifting weights to hip level',
        'Pause briefly at the top',
        'Lower weights back to starting position with controlled motion'
      ],
      korean: [
        '어깨너비보다 넓게 발을 벌리고 발가락을 바깥쪽으로 향하게 서기',
        '덤벨을 앞쪽에 위치시키기',
        '무릎을 구부리고 고관절을 낮춰 오버핸드 그립으로 덤벨 잡기',
        '등을 똑바로 유지하고 코어에 힘주기',
        '고관절과 무릎을 펴서 똑바로 서면서 중량을 고관절 높이까지 들기',
        '상단에서 잠깐 멈추기',
        '제어된 동작으로 중량을 시작 자세로 내리기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '8-12회',
      beginner: '8-12회',
      intermediate: '8-12회',
      advanced: '6-10회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/04/dumbbell-sumo-deadlift.gif'
    },
    tags: ['다리', '등', '덤벨', '복합운동', '중급자'],
    tips: {
      english: [
        'Start with lighter weights',
        'Maintain a straight back',
        'Keep core engaged throughout movement',
        'Focus on controlled, steady motion'
      ],
      korean: [
        '가벼운 중량으로 시작',
        '등을 똑바로 유지',
        '동작 전체에서 코어에 힘주기',
        '제어된 안정적인 동작에 집중'
      ]
    },
    commonMistakes: {
      english: [
        'Rounding the back',
        'Using momentum',
        'Not engaging core properly',
        'Feet positioned incorrectly'
      ],
      korean: [
        '등 굽히기',
        '반동 사용',
        '코어를 적절히 참여시키지 않기',
        '발 위치를 잘못 설정'
      ]
    },
    alternatives: ['barbell-sumo-deadlift', 'goblet-squat', 'conventional-deadlift', 'romanian-deadlift']
  },
  {
    id: 'triceps-pushdown',
    name: {
      english: 'Triceps Pushdown',
      korean: '삼두근 푸시다운',
      romanization: 'samdugeun pusidaun'
    },
    description: {
      english: 'A single-joint isolation exercise that makes use of elbow extension to work the triceps brachii for high volume sets',
      korean: '팔꿈치 신전을 이용하여 삼두근에 대용량 세트로 작업하는 단일 관절 고립 운동'
    },
    category: 'isolation',
    difficulty: 'beginner',
    bodyParts: ['팔'],
    equipment: ['케이블머신', '로프', 'V바', '스트레이트바'],
    targetMuscles: {
      primary: ['상완삼두근'],
      secondary: [],
      stabilizers: ['전면삼각근', '코어', '전완근']
    },
    instructions: {
      english: [
        'Stand facing cable machine',
        'Grip handle at chest height with overhand grip',
        'Keep torso and upper arms stationary',
        'Push handle downward using elbows until arms are fully extended',
        'Slowly return handle to chest height'
      ],
      korean: [
        '케이블 머신을 향해 서기',
        '가슴 높이에서 오버핸드 그립으로 핸들 잡기',
        '몸통과 상완을 고정 유지',
        '팔꿈치를 사용하여 팔이 완전히 펴질 때까지 핸들을 아래로 밀기',
        '천천히 핸들을 가슴 높이로 되돌리기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '2-3세트',
      intermediate: '2-3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '8-12회',
      beginner: '8-12회',
      intermediate: '8-12회',
      advanced: '8-12회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/11/cable-pushdown.gif'
    },
    tags: ['팔', '삼두근', '케이블', '고립운동', '초급자'],
    tips: {
      english: [
        'Perform as an accessory exercise near end of workout',
        'Maintain strict form',
        'Focus on isolating triceps',
        'Avoid using momentum'
      ],
      korean: [
        '운동 끝부분에서 보조 운동으로 수행',
        '엄격한 폼 유지',
        '삼두근 고립에 집중',
        '반동 사용 금지'
      ]
    },
    commonMistakes: {
      english: [
        'Bending forward at waist/legs',
        'Swinging upper arms or elbows',
        'Standing too far from cable machine'
      ],
      korean: [
        '허리/다리에서 앞으로 구부리기',
        '상완이나 팔꿈치 흔들기',
        '케이블 머신에서 너무 멀리 서기'
      ]
    },
    alternatives: ['rope-pushdown', 'overhead-extension', 'close-grip-bench-press', 'dips']
  },
  {
    id: 'reverse-squat',
    name: {
      english: 'Reverse Squat',
      korean: '리버스 스쿼트',
      romanization: 'ribeosu seukwoteu'
    },
    description: {
      english: 'A cable machine or resistance band movement that features the lifter performing a squatting motion against resistance that is not downward in angle',
      korean: '하향 각도가 아닌 저항에 대해 스쿼트 동작을 수행하는 케이블 머신 또는 저항밴드 운동'
    },
    category: 'compound',
    difficulty: 'beginner',
    bodyParts: ['다리', '엉덩이', '코어'],
    equipment: ['저항밴드', '케이블머신'],
    targetMuscles: {
      primary: ['고관절내전근', '고관절외전근', '햄스트링', '대둔근'],
      secondary: ['대퇴사두근', '전경골근', '코어'],
      stabilizers: ['복직근']
    },
    instructions: {
      english: [
        'Lie on back with resistance band/cable wrapped around midfoot',
        'Spread arms for torso stability',
        'Draw knees upwards like a squat',
        'Allow knees to point outwards',
        'Open hips until knees are parallel with pelvis',
        'Slowly return to full leg extension',
        'Squeeze core and upper leg muscles during movement'
      ],
      korean: [
        '등을 대고 누워 저항밴드/케이블을 중족부에 감기',
        '몸통 안정성을 위해 팔 벌리기',
        '스쿼트처럼 무릎을 위로 당기기',
        '무릎이 바깥쪽을 향하게 하기',
        '무릎이 골반과 평행이 될 때까지 고관절 열기',
        '천천히 다리를 완전 신전으로 되돌리기',
        '동작 중 코어와 상부 다리 근육 조이기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '2-3세트',
      intermediate: '2-3세트',
      advanced: '3세트'
    },
    reps: {
      recommended: '8-12회',
      beginner: '8-12회',
      intermediate: '8-12회',
      advanced: '10-15회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/03/band-reverse-squat.gif'
    },
    tags: ['다리', '엉덩이', '저항밴드', '재활운동', '초급자'],
    tips: {
      english: [
        'Perform at end of workout or as low-resistance warm-up',
        'Focus on controlled, deliberate movements'
      ],
      korean: [
        '운동 마지막이나 저저항 워밍업으로 수행',
        '제어된 의도적인 동작에 집중'
      ]
    },
    commonMistakes: {
      english: [
        'Using momentum',
        'Not maintaining torso stability',
        'Incomplete range of motion'
      ],
      korean: [
        '반동 사용',
        '몸통 안정성 유지하지 않기',
        '불완전한 가동범위'
      ]
    },
    alternatives: ['clamshell', 'glute-bridge', 'wall-sit', 'bodyweight-squat']
  },
  {
    id: 'seated-calf-raise',
    name: {
      english: 'Seated Calf Raise',
      korean: '시티드 종아리 레이즈',
      romanization: 'sitideu jongari reijeu'
    },
    description: {
      english: 'A single-joint isolation exercise that targets the calf muscles, specifically focusing on the soleus muscle beneath the gastrocnemius',
      korean: '비복근 아래의 가자미근에 특별히 집중하여 종아리 근육을 타겟하는 단일 관절 고립 운동'
    },
    category: 'isolation',
    difficulty: 'beginner',
    bodyParts: ['다리'],
    equipment: ['벤치', '시티드종아리머신', '덤벨', '원판'],
    targetMuscles: {
      primary: ['가자미근', '종아리근'],
      secondary: [],
      stabilizers: ['발목안정근', '코어']
    },
    instructions: {
      english: [
        'Sit on a bench or machine',
        'Place moderate weight on knees',
        'Position toes pointing slightly outward',
        'Roll foot onto ball of foot',
        'Extend ankles nearly to full extension',
        'Slowly return heels to ground'
      ],
      korean: [
        '벤치나 머신에 앉기',
        '무릎에 적당한 중량 올리기',
        '발가락이 약간 바깥쪽을 향하게 위치시키기',
        '발을 발가락 끝으로 굴리기',
        '발목을 거의 완전 신전까지 펴기',
        '천천히 발뒤꿈치를 바닥으로 되돌리기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '2-3세트',
      intermediate: '2-3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '8-15회',
      beginner: '8-12회',
      intermediate: '8-15회',
      advanced: '12-20회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/10/seated-calf-raise.gif'
    },
    tags: ['다리', '종아리', '가자미근', '고립운동', '초급자'],
    tips: {
      english: [
        'Perform slowly and controlled',
        'Focus on full range of motion',
        'Use moderate weight',
        'Keep shins stationary during movement'
      ],
      korean: [
        '천천히 제어된 동작으로 수행',
        '전체 가동범위에 집중',
        '적당한 중량 사용',
        '동작 중 정강이 고정 유지'
      ]
    },
    commonMistakes: {
      english: [
        'Moving shins during exercise',
        'Using excessive weight',
        'Performing repetitions too quickly'
      ],
      korean: [
        '운동 중 정강이 움직이기',
        '과도한 중량 사용',
        '반복을 너무 빠르게 수행'
      ]
    },
    alternatives: ['standing-calf-raise', 'donkey-calf-raise', 'leg-press-calf-raise', 'single-leg-calf-raise']
  },
  {
    id: 'dumbbell-hip-thrust',
    name: {
      english: 'Dumbbell Hip Thrust',
      korean: '덤벨 힙 스러스트',
      romanization: 'deonbeol hip seuleseuteu'
    },
    description: {
      english: 'A lower-body exercise performed while sitting on the ground with a dumbbell resting on the hips, involving lifting the hips towards the ceiling',
      korean: '덤벨을 엉덩이에 올리고 바닥에 앉아서 엉덩이를 천장쪽으로 들어올리는 하체 운동'
    },
    category: 'compound',
    difficulty: 'intermediate',
    bodyParts: ['엉덩이', '다리', '등'],
    equipment: ['덤벨', '벤치'],
    targetMuscles: {
      primary: ['대둔근'],
      secondary: ['햄스트링'],
      stabilizers: ['하부등근', '코어']
    },
    instructions: {
      english: [
        'Sit on the ground with a bench behind your back',
        'Place a dumbbell on your hips',
        'Bend knees to 90 degrees, feet flat on ground',
        'Engage core muscles',
        'Use glutes to lift hips towards ceiling',
        'Keep shoulders and upper back on bench',
        'Hold at top for a few seconds',
        'Slowly lower hips back to ground'
      ],
      korean: [
        '등 뒤에 벤치를 두고 바닥에 앉기',
        '덤벨을 엉덩이에 올리기',
        '무릎을 90도로 구부리고 발을 바닥에 평평히 두기',
        '코어 근육에 힘주기',
        '둔근을 사용하여 엉덩이를 천장쪽으로 들기',
        '어깨와 등 상부를 벤치에 유지',
        '상단에서 몇 초간 유지',
        '천천히 엉덩이를 바닥으로 내리기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '8-15회',
      beginner: '8-12회',
      intermediate: '10-15회',
      advanced: '12-20회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/04/dumbbell-hip-thrust.gif'
    },
    tags: ['엉덩이', '둔근', '덤벨', '복합운동', '중급자'],
    tips: {
      english: [
        'Maintain proper form to avoid injury',
        'Focus on engaging glutes during movement',
        'Avoid hyperextending spine'
      ],
      korean: [
        '부상 방지를 위해 적절한 폼 유지',
        '동작 중 둔근 참여에 집중',
        '척추 과신전 금지'
      ]
    },
    commonMistakes: {
      english: [
        'Not keeping shoulders on bench',
        'Failing to engage core',
        'Hyperextending lower back'
      ],
      korean: [
        '어깨를 벤치에 유지하지 않기',
        '코어 참여 실패',
        '허리 과신전'
      ]
    },
    alternatives: ['barbell-hip-thrust', 'glute-bridge', 'single-leg-hip-thrust', 'bulgarian-split-squat']
  },
  {
    id: 'leg-press-calf-raise',
    name: {
      english: 'Leg Press Calf Raise',
      korean: '레그 프레스 종아리 레이즈',
      romanization: 'regeu peuleseu jongari reijeu'
    },
    description: {
      english: 'A machine-based, single-joint isolation exercise targeting the calf muscles, performed on a leg press machine with a focus on the gastrocnemius muscle',
      korean: '비복근에 집중하여 레그 프레스 머신에서 수행하는 머신 기반 단일 관절 고립 운동으로 종아리 근육을 타겟'
    },
    category: 'isolation',
    difficulty: 'beginner',
    bodyParts: ['다리'],
    equipment: ['레그프레스머신', '원판'],
    targetMuscles: {
      primary: ['비복근'],
      secondary: ['가자미근'],
      stabilizers: ['발목관절구조']
    },
    instructions: {
      english: [
        'Sit in the leg press machine',
        'Place only the balls of your feet on the sled plate',
        'Keep legs almost fully extended',
        'Push through the forefoot, raising heels',
        'Slowly return to starting position'
      ],
      korean: [
        '레그 프레스 머신에 앉기',
        '발가락 끝만 슬레드 플레이트에 올리기',
        '다리를 거의 완전히 펴고 유지',
        '앞발로 밀어 발뒤꿈치 올리기',
        '천천히 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '2-3세트',
      intermediate: '2-3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '8-16회',
      beginner: '8-12회',
      intermediate: '8-16회',
      advanced: '12-20회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/04/leg-press-calf-raise.gif'
    },
    tags: ['다리', '종아리', '레그프레스', '고립운동', '초급자'],
    tips: {
      english: [
        'Keep knees almost locked (but not fully)',
        'Focus on controlled, slow movements',
        'Use a weight that allows 8-9 repetitions without total muscle failure'
      ],
      korean: [
        '무릎을 거의 잠그기 (완전히는 아님)',
        '제어된 천천히 동작에 집중',
        '완전한 근육 실패 없이 8-9회 가능한 중량 사용'
      ]
    },
    commonMistakes: {
      english: [
        'Placing entire foot on plate',
        'Cheating by bending knees',
        'Overloading with excessive weight'
      ],
      korean: [
        '발 전체를 플레이트에 올리기',
        '무릎을 구부려 속임수 사용',
        '과도한 중량으로 과부하'
      ]
    },
    alternatives: ['standing-calf-raise', 'seated-calf-raise', 'donkey-calf-raise', 'single-leg-calf-raise']
  },
  {
    id: 'barbell-sumo-squat',
    name: {
      english: 'Barbell Sumo Squat',
      korean: '바벨 스모 스쿼트',
      romanization: 'babeol seumo seukwoteu'
    },
    description: {
      english: 'A compound exercise that works muscles of the lower extremity such as the quadriceps, hamstrings, and glutes muscles',
      korean: '대퇴사두근, 햄스트링, 둔근과 같은 하지 근육을 작업하는 복합 운동'
    },
    category: 'compound',
    difficulty: 'intermediate',
    bodyParts: ['다리', '엉덩이'],
    equipment: ['바벨', '스쿼트랙'],
    targetMuscles: {
      primary: ['대퇴사두근', '햄스트링', '대둔근', '내전근'],
      secondary: ['하부등근', '코어', '종아리근'],
      stabilizers: ['척추기립근']
    },
    instructions: {
      english: [
        'Position barbell on rack at comfortable height',
        'Grip bar shoulder-width apart',
        'Stand with feet wider than shoulder-width apart',
        'Point toes outward at 45-degree angle',
        'Lower body while keeping back straight and chest up',
        'Descend until thighs are parallel to floor',
        'Push through heels to return to starting position'
      ],
      korean: [
        '편안한 높이에서 랙에 바벨 위치시키기',
        '어깨너비로 바 잡기',
        '어깨너비보다 넓게 발을 벌리고 서기',
        '발가락을 45도 각도로 바깥쪽을 향하게 하기',
        '등을 똑바로 유지하고 가슴을 올리며 몸을 낮추기',
        '허벅지가 바닥과 평행이 될 때까지 내려가기',
        '발뒤꿈치로 밀어 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '6-12회',
      beginner: '8-12회',
      intermediate: '6-10회',
      advanced: '5-8회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/03/barbell-sumo-squat.gif'
    },
    tags: ['다리', '엉덩이', '바벨', '복합운동', '중급자'],
    tips: {
      english: [
        'Maintain proper posture',
        'Keep knees aligned with toes',
        'Start with lighter weights',
        'Engage core throughout movement'
      ],
      korean: [
        '적절한 자세 유지',
        '무릎을 발가락과 정렬 유지',
        '가벼운 중량으로 시작',
        '동작 전체에서 코어 참여'
      ]
    },
    commonMistakes: {
      english: [
        'Improper knee alignment',
        'Rounded back',
        'Lifting too heavy too soon'
      ],
      korean: [
        '부적절한 무릎 정렬',
        '등 굽히기',
        '너무 이른 중량 증가'
      ]
    },
    alternatives: ['regular-squat', 'goblet-squat', 'dumbbell-sumo-squat', 'front-squat']
  },
  {
    id: 'hang-clean',
    name: {
      english: 'Hang Clean',
      korean: '행 클린',
      romanization: 'haeng keullin'
    },
    description: {
      english: 'A highly explosive, multi-joint compound exercise that builds whole-body power and is fundamental to Olympic weightlifting training',
      korean: '전신 파워를 구축하고 올림픽 역도 훈련의 기본이 되는 매우 폭발적인 다관절 복합 운동'
    },
    category: 'compound',
    difficulty: 'intermediate',
    bodyParts: ['전신', '등', '다리', '어깨'],
    equipment: ['바벨', '원판'],
    targetMuscles: {
      primary: ['삼각근', '광배근', '승모근', '대둔근', '다리근육'],
      secondary: ['코어', '팔근육', '척추기립근'],
      stabilizers: ['전완근', '중부등근']
    },
    instructions: {
      english: [
        'Start with barbell hanging at pelvis height',
        'Perform a shrug and thrust barbell upwards',
        'Maintain loose grip while bar moves upward',
        'Squat beneath the bar, rotating grip',
        'Rack bar near clavicles/chest',
        'Perform front squat',
        'Return to standing position'
      ],
      korean: [
        '바벨을 골반 높이에서 매달린 상태로 시작',
        '으쓱하고 바벨을 위로 밀어올리기',
        '바가 위로 움직이는 동안 느슨한 그립 유지',
        '바 아래로 스쿼트하며 그립 회전',
        '쇄골/가슴 근처에 바 랙하기',
        '프론트 스쿼트 수행',
        '서 있는 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3-5세트',
      beginner: '3세트',
      intermediate: '4세트',
      advanced: '5세트'
    },
    reps: {
      recommended: '3-6회',
      beginner: '5-8회',
      intermediate: '3-6회',
      advanced: '3-5회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/04/hang-clean.gif'
    },
    tags: ['전신', '폭발력', '바벨', '올림픽리프팅', '중급자'],
    tips: {
      english: [
        'Perform steps seamlessly and rapidly',
        'Keep arms relatively straight',
        'Maintain bar close to body',
        'Use shoulder-width grip'
      ],
      korean: [
        '단계를 매끄럽고 빠르게 수행',
        '팔을 비교적 똑바로 유지',
        '바를 몸에 가깝게 유지',
        '어깨너비 그립 사용'
      ]
    },
    commonMistakes: {
      english: [
        'Bar drifting too far forward',
        'Incorrect grip width',
        'Overusing arm muscles'
      ],
      korean: [
        '바가 너무 앞으로 떠밀려 나가기',
        '잘못된 그립 너비',
        '팔 근육 과사용'
      ]
    },
    alternatives: ['power-clean', 'clean-and-jerk', 'high-pull', 'upright-row']
  },
  {
    id: 'negative-push-up',
    name: {
      english: 'Negative Push-Up',
      korean: '네거티브 푸시업',
      romanization: 'negeoitibeu pusieop'
    },
    description: {
      english: 'A bodyweight exercise that focuses on slowly lowering the body during the descending phase of a push-up to increase muscle tension and improve strength',
      korean: '근육 장력을 증가시키고 근력을 향상시키기 위해 푸시업의 하강 단계에서 몸을 천천히 낮추는 데 집중하는 자중 운동'
    },
    category: 'compound',
    difficulty: 'beginner',
    bodyParts: ['가슴', '팔', '어깨'],
    equipment: ['맨몸'],
    targetMuscles: {
      primary: ['흉근', '상완삼두근', '전면삼각근'],
      secondary: ['중부삼각근', '후면삼각근', '전거근', '코어'],
      stabilizers: ['대둔근']
    },
    instructions: {
      english: [
        'Start in a standard plank position with hands parallel to shoulders',
        'Contract core and keep legs together',
        'Slowly lower body to the ground over several seconds',
        'Maintain a straight body position',
        'Push back up to starting plank position'
      ],
      korean: [
        '손이 어깨와 평행한 표준 플랭크 자세에서 시작',
        '코어를 수축하고 다리를 함께 유지',
        '몇 초에 걸쳐 천천히 몸을 바닥으로 내리기',
        '일직선 몸 자세 유지',
        '시작 플랭크 자세로 밀어올리기'
      ]
    },
    sets: {
      recommended: '3세트',
      beginner: '2-3세트',
      intermediate: '3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '5-10회',
      beginner: '3-8회',
      intermediate: '5-10회',
      advanced: '8-12회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/04/negative-push-up.gif'
    },
    tags: ['가슴', '편심성', '맨몸', '초급자'],
    tips: {
      english: [
        'Count seconds during descent to maintain consistent tempo',
        'Focus on controlled, deliberate movement',
        'Maintain proper body alignment'
      ],
      korean: [
        '일관된 템포를 유지하기 위해 하강 중 초 세기',
        '제어된 의도적인 동작에 집중',
        '적절한 몸 정렬 유지'
      ]
    },
    commonMistakes: {
      english: [
        'Descending too quickly',
        'Allowing core or lower body to sag',
        'Incorrect hand positioning'
      ],
      korean: [
        '너무 빠르게 하강',
        '코어나 하체 처짐 허용',
        '잘못된 손 위치'
      ]
    },
    alternatives: ['push-up', 'incline-push-up', 'knee-push-up', 'assisted-push-up']
  },
  {
    id: 'reverse-curl',
    name: {
      english: 'Reverse Curl',
      korean: '리버스 컬',
      romanization: 'ribeosu keol'
    },
    description: {
      english: 'A single-joint free weight compound exercise primarily performed to build muscular strength and size in the arms',
      korean: '주로 팔의 근육 강도와 크기를 구축하기 위해 수행되는 단일 관절 자유중량 복합 운동'
    },
    category: 'isolation',
    difficulty: 'beginner',
    bodyParts: ['팔'],
    equipment: ['덤벨', 'EZ바', '바벨'],
    targetMuscles: {
      primary: ['이두근', '상완근', '완요골근'],
      secondary: ['전완근'],
      stabilizers: ['전면삼각근', '코어']
    },
    instructions: {
      english: [
        'Stand upright with weights in a pronated (overhand) grip',
        'Keep elbows and upper arms stationary at sides',
        'Start with weights hanging near pelvis',
        'Curl weights upward to shoulder level',
        'Squeeze biceps and forearms at top of movement',
        'Slowly lower weights back to starting position'
      ],
      korean: [
        '오버핸드 그립으로 중량을 잡고 똑바로 서기',
        '팔꿈치와 상완을 옆구리에 고정 유지',
        '중량을 골반 근처에 매달린 상태로 시작',
        '중량을 어깨 수준까지 위로 컬하기',
        '동작 상단에서 이두근과 전완 조이기',
        '천천히 중량을 시작 자세로 내리기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '2-3세트',
      intermediate: '2-3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '6-12회',
      beginner: '8-12회',
      intermediate: '6-10회',
      advanced: '6-8회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/09/reverse-curl.gif'
    },
    tags: ['팔', '이두근', '전완', '고립운동', '초급자'],
    tips: {
      english: [
        'Maintain controlled, slow movements',
        'Keep wrists neutral with forearms',
        'Avoid using momentum',
        'Focus on muscle contraction'
      ],
      korean: [
        '제어된 천천히 동작 유지',
        '손목을 전완과 중립으로 유지',
        '반동 사용 금지',
        '근육 수축에 집중'
      ]
    },
    commonMistakes: {
      english: [
        'Using excessive weight',
        'Utilizing momentum',
        'Hyperextending wrists',
        'Moving torso during exercise'
      ],
      korean: [
        '과도한 중량 사용',
        '반동 이용',
        '손목 과신전',
        '운동 중 몸통 움직임'
      ]
    },
    alternatives: ['hammer-curl', 'barbell-curl', 'cable-curl', 'preacher-curl']
  },
  {
    id: 'pike-push-up',
    name: {
      english: 'Pike Push-Up',
      korean: '파이크 푸시업',
      romanization: 'paike pusieop'
    },
    description: {
      english: 'A bodyweight calisthenics exercise where the lifter raises their pelvis to form a triangle with their body, focusing on shoulder and upper body strength',
      korean: '몸으로 삼각형을 형성하기 위해 골반을 올리고 어깨와 상체 근력에 집중하는 자중 맨몸 운동'
    },
    category: 'compound',
    difficulty: 'intermediate',
    bodyParts: ['어깨', '팔', '가슴'],
    equipment: ['맨몸'],
    targetMuscles: {
      primary: ['상완삼두근', '삼각근', '흉근'],
      secondary: ['전거근', '광배근', '코어', '이두근'],
      stabilizers: ['전완근']
    },
    instructions: {
      english: [
        'Start in standard plank position',
        'Raise pelvis upward and forward to form a triangle',
        'Bend elbows toward the rear of the body',
        'Lower chest toward the ground',
        'Stop when head is several inches from floor',
        'Reverse motion to return to starting position'
      ],
      korean: [
        '표준 플랭크 자세에서 시작',
        '골반을 위쪽과 앞쪽으로 올려 삼각형 형성',
        '팔꿈치를 몸 뒤쪽을 향해 구부리기',
        '가슴을 바닥으로 내리기',
        '머리가 바닥에서 몇 인치 떨어질 때 멈추기',
        '역동작으로 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '2세트',
      intermediate: '2-3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '5-12회',
      beginner: '3-8회',
      intermediate: '5-12회',
      advanced: '8-15회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/08/pike-push-up.gif'
    },
    tags: ['어깨', '삼두근', '맨몸', '복합운동', '중급자'],
    tips: {
      english: [
        'Maintain a triangular body shape',
        'Keep core contracted',
        'Perform slowly and controlled',
        'Feet should be wider than hip-width apart'
      ],
      korean: [
        '삼각형 몸 형태 유지',
        '코어 수축 유지',
        '천천히 제어된 동작으로 수행',
        '발을 고관절보다 넓게 벌리기'
      ]
    },
    commonMistakes: {
      english: [
        'Rounding back/pelvis',
        'Using excessive momentum',
        'Setting feet too close together',
        'Placing hands too far forward'
      ],
      korean: [
        '등/골반 굽히기',
        '과도한 반동 사용',
        '발을 너무 가깝게 설정',
        '손을 너무 앞쪽에 배치'
      ]
    },
    alternatives: ['handstand-push-up', 'overhead-press', 'arnold-press', 'decline-push-up']
  },

  // Page 38 exercises
  {
    id: 'clean-and-press',
    name: {
      english: 'Clean and Press',
      korean: '클린 앤 프레스',
      romanization: 'keullin aen peureseseu'
    },
    description: {
      english: 'A highly dynamic free weight compound exercise that involves the usage of nearly every joint and muscle group within the body',
      korean: '거의 모든 관절과 근육군을 사용하는 매우 역동적인 자유 중량 복합 운동'
    },
    targetMuscles: {
      primary: ['대퇴사두근', '둔근', '삼각근', '광배근', '승모근', '상완삼두근'],
      secondary: ['코어', '척추기립근', '허리', '상완이두근', '햄스트링', '종아리'],
      stabilizers: ['전완근', '어깨 안정근', '발목 안정근']
    },
    equipment: ['바벨', '웨이트 플레이트'],
    category: 'compound',
    bodyParts: ['전신', '어깨', '다리', '등'],
    difficulty: 'advanced',
    instructions: {
      english: [
        'Stand with barbell at feet, stance slightly wider than hip-width',
        'Squat down and grab barbell with pronated grip',
        'Rapidly straighten and throw barbell upwards',
        'Half-squat and rack barbell on chest shelf',
        'Press barbell overhead until arms are fully extended'
      ],
      korean: [
        '바벨을 발 앞에 두고 엉덩이 너비보다 약간 넓게 서기',
        '쪼그려 앉아 순손으로 바벨 잡기',
        '빠르게 일어서며 바벨을 위로 던지기',
        '반쪼그리기로 바벨을 가슴에 받기',
        '팔이 완전히 펴질 때까지 바벨을 머리 위로 누르기'
      ]
    },
    sets: {
      recommended: '3-5세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '3-8회',
      beginner: '5-8회',
      intermediate: '4-6회',
      advanced: '3-5회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/02/barbell-clean-and-press-muscles.gif'
    },
    tags: ['전신', '올림픽', '폭발적', '근력', '고급'],
    tips: {
      english: [
        'Maintain neutral spine throughout movement',
        'Keep core braced',
        'Practice with empty bar first',
        'Experiment with grip width for comfort'
      ],
      korean: [
        '운동 전체에서 중립적인 척추 유지',
        '코어를 긴장하게 유지',
        '먼저 빈 바로 연습',
        '편안한 그립 너비 실험'
      ]
    },
    commonMistakes: {
      english: [
        'Rounding back during lift',
        'Incorrect hand distance',
        'Heels rising from floor',
        'Squatting too deeply'
      ],
      korean: [
        '들어올리는 동안 등 굽히기',
        '잘못된 손 간격',
        '발뒤꿈치가 바닥에서 떨어짐',
        '너무 깊게 쪼그리기'
      ]
    },
    alternatives: ['overhead-press', 'front-squat', 'deadlift', 'push-press']
  },

  {
    id: 'kettlebell-sumo-deadlift',
    name: {
      english: 'Kettlebell Sumo Deadlift',
      korean: '케틀벨 스모 데드리프트',
      romanization: 'keteuelbel seumo dedeuripeuteu'
    },
    description: {
      english: 'A multi-joint compound exercise focusing on posterior chain muscles, recruiting nearly every muscle group in the body',
      korean: '후면 사슬 근육에 집중하며 몸의 거의 모든 근육군을 동원하는 다관절 복합 운동'
    },
    targetMuscles: {
      primary: ['둔근', '햄스트링', '대퇴사두근', '고관절 굴근'],
      secondary: ['코어', '삼각근', '승모근', '척추기립근', '종아리'],
      stabilizers: ['전완근', '어깨 안정근']
    },
    equipment: ['케틀벨'],
    category: 'compound',
    bodyParts: ['다리', '둔부', '등'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Stand with feet wider than hip-width apart',
        'Place kettlebell between feet',
        'Maintain neutral spine',
        'Bend hips and knees simultaneously',
        'Grip kettlebell with both hands',
        'Push through heels to lift',
        'Extend hips and knees fully',
        'Hold apex position briefly',
        'Lower kettlebell back down'
      ],
      korean: [
        '발을 엉덩이 너비보다 넓게 벌리고 서기',
        '케틀벨을 발 사이에 놓기',
        '중립적인 척추 유지',
        '엉덩이와 무릎을 동시에 굽히기',
        '양손으로 케틀벨 잡기',
        '발뒤꿈치로 밀어 올리기',
        '엉덩이와 무릎을 완전히 펴기',
        '최고점에서 잠시 멈추기',
        '케틀벨을 천천히 내리기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '3-5세트'
    },
    reps: {
      recommended: '8-15회',
      beginner: '10-15회',
      intermediate: '8-12회',
      advanced: '6-10회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/02/kettlebell-sumo-deadlift.gif'
    },
    tags: ['다리', '케틀벨', '데드리프트', '둔부', '중급'],
    tips: {
      english: [
        'Use hip hinge, not squatting motion',
        'Maintain neutral spine throughout',
        'Bend hips and knees simultaneously',
        'Keep core braced'
      ],
      korean: [
        '스쿼트 동작이 아닌 힙 힌지 사용',
        '전체적으로 중립 척추 유지',
        '엉덩이와 무릎을 동시에 굽히기',
        '코어를 긴장하게 유지'
      ]
    },
    commonMistakes: {
      english: [
        'Squatting downwards instead of hip hinge',
        'Rounding lower back',
        'Retracting scapula unnecessarily',
        'Uneven joint movement'
      ],
      korean: [
        '힙 힌지 대신 쪼그리기',
        '허리 굽히기',
        '불필요한 견갑골 수축',
        '불균등한 관절 움직임'
      ]
    },
    alternatives: ['sumo-deadlift', 'kettlebell-deadlift', 'goblet-squat', 'wide-stance-squat']
  },

  {
    id: 'half-knee-bends',
    name: {
      english: 'Half Knee Bends',
      korean: '하프 니 벤드',
      romanization: 'hapeu ni bendeu'
    },
    description: {
      english: 'A multi-joint bodyweight compound movement primarily encountered in novice level calisthenic programs or as a rehabilitative exercise',
      korean: '주로 초급자 맨몸 운동 프로그램이나 재활 운동으로 사용되는 다관절 자중 복합 운동'
    },
    targetMuscles: {
      primary: ['대퇴사두근'],
      secondary: ['둔근', '햄스트링'],
      stabilizers: ['코어', '종아리']
    },
    equipment: ['맨몸'],
    category: 'compound',
    bodyParts: ['다리', '둔부'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Stand with feet slightly wider than hip-width apart',
        'Toes facing slightly outwards',
        'Keep head facing forward and core braced',
        'Bend at hips and knees simultaneously',
        'Descend until just shy of 90° knee angle',
        'Keep heels flat on floor',
        'Hold position briefly',
        'Return to standing by extending hips and knees'
      ],
      korean: [
        '발을 엉덩이 너비보다 약간 넓게 벌리고 서기',
        '발가락을 약간 바깥쪽으로 향하게',
        '머리를 앞으로 향하고 코어 긴장',
        '엉덩이와 무릎을 동시에 굽히기',
        '무릎 각도가 90도에 가깝게 내려가기',
        '발뒤꿈치를 바닥에 평평하게 유지',
        '자세를 잠시 유지',
        '엉덩이와 무릎을 펴며 서기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '2세트',
      intermediate: '3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '15-25회',
      beginner: '15-20회',
      intermediate: '20-25회',
      advanced: '25-30회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/02/half-knee-bend-squat.gif'
    },
    tags: ['초급자', '맨몸', '재활', '다리', '기초'],
    tips: {
      english: [
        'Synchronize hip and knee movement',
        'Stop at 90° knee angle',
        'Avoid using excessive momentum',
        'Focus on controlled movement'
      ],
      korean: [
        '엉덩이와 무릎 움직임 동조',
        '무릎 각도 90도에서 멈추기',
        '과도한 반동 피하기',
        '통제된 움직임에 집중'
      ]
    },
    commonMistakes: {
      english: [
        'Descending unevenly',
        'Going past 90° angle',
        'Diving and bouncing during movement',
        'Leaning too far forward'
      ],
      korean: [
        '불균등하게 내려가기',
        '90도 각도를 넘어가기',
        '움직임 중 급하게 내려가고 튕기기',
        '너무 앞으로 기울기'
      ]
    },
    alternatives: ['bodyweight-squat', 'wall-squat', 'chair-squat', 'goblet-squat']
  },

  {
    id: 'hammer-curls',
    name: {
      english: 'Hammer Curls',
      korean: '해머 컬',
      romanization: 'haemeo keol'
    },
    description: {
      english: 'A dumbbell-based compound exercise best known for inducing strength and hypertrophy developments in the forearms and biceps',
      korean: '전완과 이두근의 근력 및 비대 발달을 유도하는 것으로 잘 알려진 덤벨 기반 복합 운동'
    },
    targetMuscles: {
      primary: ['상완이두근', '상완근', '상완요골근'],
      secondary: ['전완근'],
      stabilizers: ['코어', '어깨 안정근']
    },
    equipment: ['덤벨'],
    category: 'isolation',
    bodyParts: ['팔'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Stand with dumbbells at sides, core contracted',
        'Keep palms facing each other',
        'Bend elbow, curl dumbbells towards shoulders',
        'Keep upper arms stationary',
        'Squeeze biceps at top of movement',
        'Slowly return dumbbells to starting position'
      ],
      korean: [
        '덤벨을 옆에 두고 서서 코어 긴장',
        '손바닥이 서로 마주보게 유지',
        '팔꿈치를 굽혀 덤벨을 어깨 쪽으로 컬',
        '상완을 고정하여 유지',
        '운동 최고점에서 이두근 수축',
        '천천히 덤벨을 시작 자세로 되돌리기'
      ]
    },
    sets: {
      recommended: '2-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '8-12회',
      beginner: '10-15회',
      intermediate: '8-12회',
      advanced: '6-10회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2022/04/dumbbell-hammer-curl.gif'
    },
    tags: ['팔', '이두근', '덤벨', '초급자', '고립'],
    tips: {
      english: [
        'Perform slowly and controlled',
        'Maintain neutral wrist position',
        'Keep elbows close to body',
        'Use weight that allows full range of motion'
      ],
      korean: [
        '느리고 통제된 움직임으로 수행',
        '중립적인 손목 자세 유지',
        '팔꿈치를 몸 가까이 유지',
        '전체 가동 범위를 허용하는 중량 사용'
      ]
    },
    commonMistakes: {
      english: [
        'Swinging torso',
        'Moving upper arms',
        'Detaching elbows from sides',
        'Rotating wrists',
        'Rushing movement',
        'Insufficient range of motion'
      ],
      korean: [
        '몸통 흔들기',
        '상완 움직임',
        '팔꿈치를 옆구리에서 떼기',
        '손목 회전',
        '급하게 움직이기',
        '불충분한 가동 범위'
      ]
    },
    alternatives: ['bicep-curls', 'concentration-curls', 'cable-hammer-curls', 'preacher-curls']
  },

  {
    id: 'frog-hip-thrust',
    name: {
      english: 'Frog Hip Thrust',
      korean: '프로그 힙 스러스트',
      romanization: 'peurogeu hip seuruseuteu'
    },
    description: {
      english: 'A variation of the traditional hip thrust exercise that targets gluteal muscles by performing the movement in a unique frog-like position with the soles of the feet touching and the knees splayed at a wide angle',
      korean: '발바닥을 맞대고 무릎을 넓게 벌린 개구리 같은 자세로 둔근을 타겟하는 전통적인 힙 스러스트의 변형 운동'
    },
    targetMuscles: {
      primary: ['둔근', '햄스트링', '내전근'],
      secondary: ['코어', '허리'],
      stabilizers: ['골반저근', '복사근']
    },
    equipment: ['맨몸', '바벨(선택사항)', '저항밴드(선택사항)'],
    category: 'isolation',
    bodyParts: ['둔부', '다리'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Lie on floor in supine position',
        'Bend knees at 90-degree angle',
        'Press feet soles together',
        'Splay knees wide',
        'Optional: Place barbell at hips',
        'Push through heels and lift hips',
        'Squeeze glutes at top of movement',
        'Pause briefly',
        'Lower hips back to starting position'
      ],
      korean: [
        '바닥에 등을 대고 누워서',
        '무릎을 90도 각도로 굽히기',
        '발바닥을 서로 붙이기',
        '무릎을 넓게 벌리기',
        '선택사항: 바벨을 엉덩이에 올리기',
        '발뒤꿈치로 밀어 엉덩이 들어올리기',
        '운동 최고점에서 둔근 수축',
        '잠시 멈추기',
        '엉덩이를 시작 자세로 내리기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '3-5세트'
    },
    reps: {
      recommended: '8-12회',
      beginner: '10-15회',
      intermediate: '8-12회',
      advanced: '8-10회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/01/frog-hip-thrust.gif'
    },
    tags: ['둔부', '힙 스러스트', '내전근', '중급', '변형'],
    tips: {
      english: [
        'Start with lighter weight',
        'Focus on controlled movement',
        'Squeeze glutes at top of lift',
        'Keep core engaged throughout'
      ],
      korean: [
        '가벼운 중량으로 시작',
        '통제된 움직임에 집중',
        '리프트 최고점에서 둔근 수축',
        '전체적으로 코어 긴장 유지'
      ]
    },
    commonMistakes: {
      english: [
        'Using too much weight',
        'Arching the back',
        'Lifting shoulders off floor',
        'Lifting hips too high',
        'Neglecting warm-up'
      ],
      korean: [
        '너무 무거운 중량 사용',
        '등 아치 만들기',
        '어깨를 바닥에서 들어올리기',
        '엉덩이를 너무 높이 들어올리기',
        '워밍업 소홀'
      ]
    },
    alternatives: ['hip-thrust', 'glute-bridge', 'single-leg-hip-thrust', 'bulgarian-split-squat']
  },

  {
    id: 'incline-hammer-curls',
    name: {
      english: 'Incline Hammer Curls',
      korean: '인클라인 해머 컬',
      romanization: 'inklain haemeo keol'
    },
    description: {
      english: 'A biceps exercise that may be performed with light weight and at great volume, widely accessible to exercisers of all levels of experience',
      korean: '가벼운 중량으로 큰 볼륨으로 수행할 수 있는 이두근 운동으로 모든 경험 수준의 운동자에게 널리 접근 가능'
    },
    targetMuscles: {
      primary: ['상완이두근', '상완근', '상완요골근'],
      secondary: ['전완근'],
      stabilizers: ['코어', '어깨 안정근']
    },
    equipment: ['덤벨', '인클라인 벤치'],
    category: 'isolation',
    bodyParts: ['팔'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Lie on an incline bench at a 45-70 degree angle',
        'Hold dumbbells with palms facing each other',
        'Pin shoulder blades back and keep shoulders neutral',
        'Keep upper arms stationary',
        'Curl dumbbells upward, bending elbows',
        'Squeeze biceps near top of movement',
        'Slowly lower dumbbells back to starting position'
      ],
      korean: [
        '45-70도 각도의 인클라인 벤치에 눕기',
        '손바닥이 서로 마주보게 덤벨 잡기',
        '견갑골을 뒤로 고정하고 어깨 중립 유지',
        '상완을 고정하여 유지',
        '팔꿈치를 굽혀 덤벨을 위로 컬',
        '운동 최고점 근처에서 이두근 수축',
        '천천히 덤벨을 시작 자세로 내리기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '2세트',
      intermediate: '3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '8-10회',
      beginner: '10-12회',
      intermediate: '8-10회',
      advanced: '6-8회'
    },
    media: {
      gifUrl: 'https://www.inspireusafoundation.org/wp-content/uploads/2023/02/dumbbell-incline-hammer-curl.gif'
    },
    tags: ['팔', '이두근', '인클라인', '덤벨', '초급자'],
    tips: {
      english: [
        'Perform slowly and controlled',
        'Focus on time under tension',
        'Start with light weights',
        'Creates thicker, 3-dimensional arms'
      ],
      korean: [
        '느리고 통제된 움직임으로 수행',
        '긴장 시간에 집중',
        '가벼운 중량으로 시작',
        '더 두껍고 입체적인 팔 만들기'
      ]
    },
    commonMistakes: {
      english: [
        'Swinging arms',
        'Detaching elbows from body',
        'Rotating wrists',
        'Performing movement too quickly'
      ],
      korean: [
        '팔 흔들기',
        '팔꿈치를 몸에서 떼기',
        '손목 회전',
        '너무 빠르게 움직이기'
      ]
    },
    alternatives: ['hammer-curls', 'preacher-hammer-curls', 'cable-hammer-curls', 'concentration-curls']
  }

  // More exercises will be added as we continue extraction...
];

// Exercise categories for filtering
export const EXERCISE_CATEGORIES = {
  BODY_PARTS: {
    BACK: '등',
    CHEST: '가슴', 
    SHOULDERS: '어깨',
    ARMS: '팔',
    LEGS: '다리',
    CORE: '코어'
  },
  EQUIPMENT: {
    CABLE: '케이블',
    DUMBBELL: '덤벨',
    BARBELL: '바벨',
    MACHINE: '머신',
    BODYWEIGHT: '맨몸'
  },
  DIFFICULTY: {
    BEGINNER: '초급',
    INTERMEDIATE: '중급',
    ADVANCED: '고급'
  },
  TYPE: {
    COMPOUND: '복합운동',
    ISOLATION: '고립운동'
  }
};

export default EXERCISE_DATABASE;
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
    gifUnavailable?: boolean; // Mark exercises where GIF failed to download
  };
  tags: string[]; // for search and filtering
  tips: {
    english: string[];
    korean: string[];
  };
  commonMistakes?: {
    english: string[];
    korean: string[];
  };
  alternatives?: string[]; // IDs of alternative exercises
  variations?: string[]; // Optional variations field
  createdAt?: string; // Optional timestamp
  updatedAt?: string; // Optional timestamp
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
    id: 'assisted-pull-ups',
    name: {
      english: 'Assisted Pull Ups',
      korean: '어시스트 풀업',
      romanization: '어시스트 풀업'
    },
    description: {
      english: 'A compound back exercise targeting 광배근, 등',
      korean: '광배근, 등을 대상으로 하는 등 복합 운동'
    },
    targetMuscles: {
      primary: ['광배근', '등'],
      secondary: [],
      stabilizers: ['코어']
    },
    equipment: ['어시스트머신'],
    category: 'compound',
    bodyParts: ['등'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Set up in proper starting position',
        'Perform the movement with controlled form',
        'Focus on back muscle engagement',
        'Return to starting position with control'
      ],
      korean: [
        '적절한 시작 자세로 준비',
        '통제된 동작으로 운동 수행',
        '등 근육 참여에 집중',
        '통제하며 시작 자세로 돌아가기'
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
      gifUrl: './assets/exercise-gifs/back/assisted-pull-ups.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/assisted-pull-ups.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/assisted-pull-ups.gif', // Using GIF as thumbnail,
    },
    tags: ['등', '복합운동', '어시스트머신'],
    tips: {
      english: [
        'Maintain proper back alignment',
        'Control the negative portion',
        'Squeeze at peak contraction'
      ],
      korean: [
        '올바른 등 정렬 유지',
        '네거티브 동작 통제',
        '최대 수축 시 조이기'
      ]
    },
    commonMistakes: {
      english: [
        'Using momentum',
        'Not engaging lats properly',
        'Rounding the back'
      ],
      korean: [
        '반동 사용',
        '광배근 참여 부족',
        '등 둥글게 하기'
      ]
    },
    alternatives: []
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
      gifUrl: './assets/exercise-gifs/back/band-pull-apart.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/band-pull-apart.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/band-pull-apart.gif', // Using GIF as thumbnail,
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
    id: 'band-pull-aparts',
    name: {
      english: 'Resistance Band Pull Aparts',
      korean: '저항 밴드 풀 어파트',
      romanization: 'jeohang baendeu pul apateu'
    },
    description: {
      english: 'A compound exercise targeting shoulder and upper back muscles using a resistance band, focusing on arm abduction, scapular retraction, and external shoulder rotation',
      korean: '저항 밴드를 사용하여 어깨와 상부 등근육을 목표로 하는 복합 운동으로 팔 외전, 견갑골 수축, 외부 어깨 회전에 집중함'
    },
    targetMuscles: {
      primary: ['후면 삼각근', '중간 승모근', '능형근', '소원근 및 대원근', '극하근'],
      secondary: ['흉근', '전면 및 측면 삼각근', '팔꿈치 굴근'],
      stabilizers: ['코어', '어깨 안정근']
    },
    equipment: ['저항 밴드'],
    category: 'compound',
    bodyParts: ['어깨', '등'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Hold resistance band at chest height, shoulder-width apart',
        'Grip can be pronated or neutral',
        'Chest up, torso upright',
        'Pull band apart by stretching arms to sides',
        'Pull until band touches chest and arms are parallel to torso',
        'Retract shoulder blades, pinching them together',
        'Slowly return to starting position'
      ],
      korean: [
        '가슴 높이에서 어깨너비로 저항 밴드 잡기',
        '회전 또는 중립 그립 가능',
        '가슴을 내밀고 상체를 똑바로',
        '팔을 옆으로 펴며 밴드를 당겨 떨어뜨리기',
        '밴드가 가슴에 닿고 팔이 몸통과 평행할 때까지 당기기',
        '어깨뼈를 수축시켜 함께 조이기',
        '천천히 시작 위치로 돌아가기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '2세트',
      intermediate: '2-3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '12-15회',
      beginner: '10-12회',
      intermediate: '12-15회',
      advanced: '15-20회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/back/band-pull-aparts.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/band-pull-aparts.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/band-pull-aparts.gif', // Using GIF as thumbnail,
    },
    tags: ['어깨', '등', '저항 밴드', '복합운동', '초급자', '자세 교정'],
    tips: {
      english: [
        'Maintain slight elbow flexion',
        'Avoid internally rotating shoulders',
        'Do not hunch shoulders',
        'Focus on time under tension'
      ],
      korean: [
        '약간의 팔꿈치 굽힘 유지',
        '어깨 내회전 피하기',
        '어깨를 움츠리지 않기',
        '긴장 시간에 집중'
      ]
    },
    commonMistakes: {
      english: [
        'Fully extending elbows',
        'Internally rotating shoulders',
        'Hunching/elevating scapula',
        'Using momentum'
      ],
      korean: [
        '팔꿈치를 완전히 펴기',
        '어깨를 내회전시키기',
        '견갑골 움츠리기/들어올리기',
        '추진력 사용'
      ]
    },
    alternatives: ['reverse-fly', 'face-pulls', 'cable-rear-delt-row', 'bent-over-reverse-fly']
  },
{
    id: 'banded-face-pull',
    name: {
      english: 'Banded Face Pull',
      korean: '밴드 페이스 풀',
      romanization: 'baendeu peiseu pul'
    },
    description: {
      english: 'A resistance exercise targeting the shoulders and upper back muscles using a resistance band anchored to a stationary object',
      korean: '고정된 물체에 고정된 저항 밴드를 사용하여 어깨와 상부 등 근육을 타겟하는 저항 운동'
    },
    targetMuscles: {
      primary: ['승모근', '능형근', '삼각근', '회전근개'],
      secondary: ['상완이두근'],
      stabilizers: ['코어', '전완근']
    },
    equipment: ['저항밴드', '고정점'],
    category: 'isolation',
    bodyParts: ['어깨', '등'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Choose appropriate resistance band',
        'Stand with feet shoulder-width apart',
        'Hold band with overhand grip, arms extended in front',
        'Pull band towards sides of face, keeping elbows at shoulder height',
        'Slowly return to starting position',
        'Repeat for 8-12 repetitions'
      ],
      korean: [
        '적절한 저항 밴드 선택',
        '발을 어깨 너비로 벌리고 서기',
        '오버핸드 그립으로 밴드를 잡고 팔을 앞으로 펴기',
        '팔꿈치를 어깨 높이에 유지하며 밴드를 얼굴 옆으로 당기기',
        '천천히 시작 자세로 돌아가기',
        '8-12회 반복'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '2세트',
      intermediate: '3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '8-12회',
      beginner: '10-15회',
      intermediate: '8-12회',
      advanced: '12-15회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/back/banded-face-pull.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/banded-face-pull.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/banded-face-pull.gif', // Using GIF as thumbnail,
    },
    tags: ['어깨', '등', '밴드', '초급', '자세교정'],
    tips: {
      english: [
        'Maintain proper form',
        'Keep core engaged',
        'Shoulders should remain down',
        'Control movement throughout',
        'Perform slowly and deliberately'
      ],
      korean: [
        '올바른 폼 유지',
        '코어 긴장 유지',
        '어깨를 아래로 유지',
        '전체적으로 움직임 통제',
        '느리고 의도적으로 수행'
      ]
    },
    commonMistakes: {
      english: [
        'Improper form',
        'Pulling too hard',
        'Using insufficient resistance',
        'Not keeping band taut',
        'Rushing through exercise'
      ],
      korean: [
        '잘못된 폼',
        '너무 세게 당기기',
        '불충분한 저항 사용',
        '밴드를 팽팽하게 유지하지 않음',
        '운동을 급하게 수행'
      ]
    },
    alternatives: ['rear-delt-fly', 'reverse-fly', 'cable-face-pull', 'band-pull-apart']
  },

  // Page 41 exercises
  {
    id: 'push-ups-with-rotation',
    name: {
      english: 'Push-ups with Rotation',
      korean: '로테이션 푸시업',
      romanization: 'roteisyeon pusieop'
    },
    description: {
      english: 'A compound exercise that combines a traditional push-up with a rotational movement, adding complexity to the standard push-up by incorporating a side rotation during the movement',
      korean: '전통적인 푸시업에 회전 동작을 결합한 복합 운동으로, 동작 중 옆으로 회전을 포함하여 표준 푸시업에 복잡성을 추가'
    },
    targetMuscles: {
      primary: ['흉근', '상완삼두근', '삼각근', '회전근개'],
      secondary: ['코어', '대퇴사두근', '둔근', '햄스트링'],
      stabilizers: ['복직근', '복사근', '복횡근']
    },
    equipment: ['맨몸'],
    category: 'compound',
    bodyParts: ['가슴', '팔', '어깨', '코어'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Start in a plank position with hands slightly wider than shoulder-width apart',
        'Perform a standard push-up',
        'At the top of the push-up, rotate the body to one side',
        'Lift one hand towards the sky',
        'Lower hand back to ground',
        'Repeat on opposite side, alternating with each repetition'
      ],
      korean: [
        '손을 어깨 너비보다 약간 넓게 하여 플랭크 자세로 시작',
        '표준 푸시업 수행',
        '푸시업 최고점에서 몸을 한쪽으로 회전',
        '한 손을 하늘로 들어올리기',
        '손을 다시 바닥으로 내리기',
        '각 반복마다 반대쪽으로 번갈아 반복'
      ]
    },
    sets: {
      recommended: '3세트',
      beginner: '2세트',
      intermediate: '3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '8-12회 (각 방향)',
      beginner: '6-8회 (각 방향)',
      intermediate: '8-12회 (각 방향)',
      advanced: '12-15회 (각 방향)'
    },
    media: {
      gifUrl: './assets/exercise-gifs/back/banded-face-pull.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/banded-face-pull.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/banded-face-pull.gif', // Using GIF as thumbnail,
    },
    tags: ['가슴', '푸시업', '로테이션', '중급', '코어'],
    tips: {
      english: [
        'Maintain a stable plank position',
        'Engage core muscles',
        'Rotate fully to each side',
        'Control the movement'
      ],
      korean: [
        '안정적인 플랭크 자세 유지',
        '코어 근육 긴장',
        '각 방향으로 완전히 회전',
        '움직임 통제'
      ]
    },
    commonMistakes: {
      english: [
        'Not maintaining a stable plank position',
        'Rushing through the exercise',
        'Insufficient rotation',
        'Placing hands too close together'
      ],
      korean: [
        '안정적인 플랭크 자세 유지하지 않음',
        '운동을 급하게 수행',
        '불충분한 회전',
        '손을 너무 가깝게 놓기'
      ]
    },
    alternatives: ['t-push-up', 'standard-push-up', 'side-plank', 'mountain-climbers']
  },
{
    id: 'barbell-pendlay-row',
    name: {
      english: 'Barbell Pendlay Row',
      korean: '바벨 펜들레이 로우',
      romanization: 'babeol pendeullei lou'
    },
    description: {
      english: 'A barbell row variation where each repetition starts from a dead-stop position on the floor, requiring explosive strength and minimizing momentum',
      korean: '각 반복이 바닥의 데드스톱 위치에서 시작되는 바벨 로우 변형으로 폭발적인 힘이 필요하고 추진력을 최소화함'
    },
    targetMuscles: {
      primary: ['광배근', '능형근', '승모근', '대원근 및 소원근'],
      secondary: ['상완이두근', '후면 삼각근', '코어'],
      stabilizers: ['척추기립근', '전완근', '그립 근육']
    },
    equipment: ['바벨'],
    category: 'compound',
    bodyParts: ['등', '팔'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Stand with feet hip-width apart, toes under the barbell',
        'Bend at hips, keeping back flat and parallel to floor',
        'Grip bar with overhand grip, slightly wider than shoulder-width',
        'Explosively pull bar toward lower chest',
        'Lower bar back to floor for each repetition'
      ],
      korean: [
        '엉덩이 너비로 발을 벌리고 서고 발가락을 바벨 아래에',
        '엉덩이에서 굽혀 등을 평평하게 유지하고 바닥과 평행하게',
        '어깨너비보다 약간 넓게 오버핸드 그립으로 바 잡기',
        '폭발적으로 바를 하체 가슴 쪽으로 당기기',
        '각 반복마다 바를 바닥으로 다시 내리기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '5-8회',
      beginner: '5-6회',
      intermediate: '6-8회',
      advanced: '8-10회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/back/barbell-pendlay-row.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/barbell-pendlay-row.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/barbell-pendlay-row.gif', // Using GIF as thumbnail,
    },
    tags: ['등', '바벨', '복합운동', '중급자', '폭발력'],
    tips: {
      english: [
        'Maintain parallel body position throughout movement',
        'Use explosive force to lift bar',
        'Keep elbows at approximately 45-degree angle from body',
        'Engage core muscles immediately at lifts start'
      ],
      korean: [
        '운동 전반에 걸쳐 평행한 몸 위치 유지',
        '폭발적인 힘으로 바 들어올리기',
        '팔꿈치를 몸에서 약 45도 각도로 유지',
        '리프트 시작 즉시 코어 근육 활용'
      ]
    },
    commonMistakes: {
      english: [
        'Using momentum',
        'Changing trunk alignment',
        'Flaring elbows too wide',
        'Using too heavy weight before mastering form'
      ],
      korean: [
        '추진력 사용',
        '몸통 정렬 변경',
        '팔꿈치를 너무 넓게 벌리기',
        '폼을 숙달하기 전에 너무 무거운 무게 사용'
      ]
    },
    alternatives: ['bent-over-barbell-row', 'dumbbell-row', 'cable-row', 'inverted-row']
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
      gifUrl: './assets/exercise-gifs/back/barbell-pullover.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/barbell-pullover.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/barbell-pullover.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/back/barbell-row.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/barbell-row.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/barbell-row.gif', // Using GIF as thumbnail,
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
    id: 'behind-neck-pulldown',
    name: {
      english: 'Behind Neck Pulldown',
      korean: '비하인드 넥 풀다운',
      romanization: '비하인드 넥 풀다운'
    },
    description: {
      english: 'A compound back exercise targeting 광배근, 등',
      korean: '광배근, 등을 대상으로 하는 등 복합 운동'
    },
    targetMuscles: {
      primary: ['광배근', '등'],
      secondary: [],
      stabilizers: ['코어']
    },
    equipment: ['케이블머신'],
    category: 'compound',
    bodyParts: ['등'],
    difficulty: 'advanced',
    instructions: {
      english: [
        'Set up in proper starting position',
        'Perform the movement with controlled form',
        'Focus on back muscle engagement',
        'Return to starting position with control'
      ],
      korean: [
        '적절한 시작 자세로 준비',
        '통제된 동작으로 운동 수행',
        '등 근육 참여에 집중',
        '통제하며 시작 자세로 돌아가기'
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
      gifUrl: './assets/exercise-gifs/back/behind-neck-pulldown.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/behind-neck-pulldown.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/behind-neck-pulldown.gif', // Using GIF as thumbnail,
    },
    tags: ['등', '복합운동', '케이블머신'],
    tips: {
      english: [
        'Maintain proper back alignment',
        'Control the negative portion',
        'Squeeze at peak contraction'
      ],
      korean: [
        '올바른 등 정렬 유지',
        '네거티브 동작 통제',
        '최대 수축 시 조이기'
      ]
    },
    commonMistakes: {
      english: [
        'Using momentum',
        'Not engaging lats properly',
        'Rounding the back'
      ],
      korean: [
        '반동 사용',
        '광배근 참여 부족',
        '등 둥글게 하기'
      ]
    },
    alternatives: []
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
      gifUrl: './assets/exercise-gifs/back/bent-over-dumbbell-row.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/bent-over-dumbbell-row.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/bent-over-dumbbell-row.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/back/cable-face-pull.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/cable-face-pull.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/cable-face-pull.gif', // Using GIF as thumbnail,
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
    id: 'cable-pullover',
    name: {
      english: 'Cable Pullover',
      korean: '케이블 풀오버',
      romanization: '케이블 풀오버'
    },
    description: {
      english: 'A isolation back exercise targeting 광배근, 대흉근',
      korean: '광배근, 대흉근을 대상으로 하는 등 고립 운동'
    },
    targetMuscles: {
      primary: ['광배근', '대흉근'],
      secondary: [],
      stabilizers: ['코어']
    },
    equipment: ['케이블머신'],
    category: 'isolation',
    bodyParts: ['등'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Set up in proper starting position',
        'Perform the movement with controlled form',
        'Focus on back muscle engagement',
        'Return to starting position with control'
      ],
      korean: [
        '적절한 시작 자세로 준비',
        '통제된 동작으로 운동 수행',
        '등 근육 참여에 집중',
        '통제하며 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '12-15회',
      beginner: '10-15회',
      intermediate: '8-12회',
      advanced: '6-10회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/back/cable-pullover.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/cable-pullover.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/cable-pullover.gif', // Using GIF as thumbnail,
    },
    tags: ['등', '고립운동', '케이블머신'],
    tips: {
      english: [
        'Maintain proper back alignment',
        'Control the negative portion',
        'Squeeze at peak contraction'
      ],
      korean: [
        '올바른 등 정렬 유지',
        '네거티브 동작 통제',
        '최대 수축 시 조이기'
      ]
    },
    commonMistakes: {
      english: [
        'Using momentum',
        'Not engaging lats properly',
        'Rounding the back'
      ],
      korean: [
        '반동 사용',
        '광배근 참여 부족',
        '등 둥글게 하기'
      ]
    },
    alternatives: []
  },
{
    id: 'cable-rope-arm-pulldown',
    name: {
      english: 'Cable Rope Arm Pulldown',
      korean: '케이블 로프 암 풀다운',
      romanization: '케이블 로프 암 풀다운'
    },
    description: {
      english: 'A isolation back exercise targeting 광배근, 후면삼각근',
      korean: '광배근, 후면삼각근을 대상으로 하는 등 고립 운동'
    },
    targetMuscles: {
      primary: ['광배근', '후면삼각근'],
      secondary: [],
      stabilizers: ['코어']
    },
    equipment: ['케이블', '로프'],
    category: 'isolation',
    bodyParts: ['등'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Set up in proper starting position',
        'Perform the movement with controlled form',
        'Focus on back muscle engagement',
        'Return to starting position with control'
      ],
      korean: [
        '적절한 시작 자세로 준비',
        '통제된 동작으로 운동 수행',
        '등 근육 참여에 집중',
        '통제하며 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '12-15회',
      beginner: '10-15회',
      intermediate: '8-12회',
      advanced: '6-10회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/back/cable-rope-arm-pulldown.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/cable-rope-arm-pulldown.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/cable-rope-arm-pulldown.gif', // Using GIF as thumbnail,
    },
    tags: ['등', '고립운동', '케이블', '로프'],
    tips: {
      english: [
        'Maintain proper back alignment',
        'Control the negative portion',
        'Squeeze at peak contraction'
      ],
      korean: [
        '올바른 등 정렬 유지',
        '네거티브 동작 통제',
        '최대 수축 시 조이기'
      ]
    },
    commonMistakes: {
      english: [
        'Using momentum',
        'Not engaging lats properly',
        'Rounding the back'
      ],
      korean: [
        '반동 사용',
        '광배근 참여 부족',
        '등 둥글게 하기'
      ]
    },
    alternatives: []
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
      gifUrl: './assets/exercise-gifs/back/cable-row.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/cable-row.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/cable-row.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/back/cable-seated-row.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/cable-seated-row.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/cable-seated-row.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/back/chest-supported-barbell-row.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/chest-supported-barbell-row.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/chest-supported-barbell-row.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/back/chest-supported-dumbbell-row.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/chest-supported-dumbbell-row.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/chest-supported-dumbbell-row.gif', // Using GIF as thumbnail,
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
    id: 'chest-supported-t-bar-row-machine',
    name: {
      english: 'Chest Supported T-Bar Row Machine',
      korean: '체스트 서포티드 티바 로우 머신',
      romanization: '체스트 서포티드 티바 로우 머신'
    },
    description: {
      english: 'A compound back exercise targeting 광배근, 능형근',
      korean: '광배근, 능형근을 대상으로 하는 등 복합 운동'
    },
    targetMuscles: {
      primary: ['광배근', '능형근'],
      secondary: [],
      stabilizers: ['코어']
    },
    equipment: ['머신'],
    category: 'compound',
    bodyParts: ['등'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Set up in proper starting position',
        'Perform the movement with controlled form',
        'Focus on back muscle engagement',
        'Return to starting position with control'
      ],
      korean: [
        '적절한 시작 자세로 준비',
        '통제된 동작으로 운동 수행',
        '등 근육 참여에 집중',
        '통제하며 시작 자세로 돌아가기'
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
      gifUrl: './assets/exercise-gifs/back/chest-supported-t-bar-row-machine.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/chest-supported-t-bar-row-machine.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/chest-supported-t-bar-row-machine.gif', // Using GIF as thumbnail,
    },
    tags: ['등', '복합운동', '머신'],
    tips: {
      english: [
        'Maintain proper back alignment',
        'Control the negative portion',
        'Squeeze at peak contraction'
      ],
      korean: [
        '올바른 등 정렬 유지',
        '네거티브 동작 통제',
        '최대 수축 시 조이기'
      ]
    },
    commonMistakes: {
      english: [
        'Using momentum',
        'Not engaging lats properly',
        'Rounding the back'
      ],
      korean: [
        '반동 사용',
        '광배근 참여 부족',
        '등 둥글게 하기'
      ]
    },
    alternatives: []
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
      gifUrl: './assets/exercise-gifs/back/chin-up.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/chin-up.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/chin-up.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/back/close-grip-lat-pulldown.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/close-grip-lat-pulldown.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/close-grip-lat-pulldown.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/back/dead-hang.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/dead-hang.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/dead-hang.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/back/dumbbell-face-pull.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/dumbbell-face-pull.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/dumbbell-face-pull.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/back/dumbbell-row.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/dumbbell-row.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/dumbbell-row.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/back/face-pull.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/face-pull.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/face-pull.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/back/inverted-row.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/inverted-row.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/inverted-row.gif', // Using GIF as thumbnail,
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
    id: 'jumping_pull_ups',
    name: {
      english: 'Jumping Pull Ups',
      korean: '점핑 풀업',
      romanization: 'jeomping pulleop'
    },
    description: {
      english: 'A dynamic, full-body calisthenic exercise that combines jumping and pull-up movements to engage multiple muscle groups simultaneously',
      korean: '점프와 풀업 동작을 결합하여 여러 근육군을 동시에 참여시키는 역동적인 전신 맨몸 운동'
    },
    targetMuscles: {
      primary: ['광배근', '이두근', '대퇴사두근', '승모근', '삼각근'],
      secondary: [],
      stabilizers: ['복부 안정근']
    },
    equipment: ['풀업 바'],
    category: 'compound',
    bodyParts: ['등', '팔', '다리'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Position yourself beneath pull-up bar, about 2-3 feet away',
        'Spread hands upward, angled towards the bar',
        'Jump explosively, propelling body towards the bar',
        'Grip the bar at shoulder-width distance',
        'Pull chest towards the bar, bringing chin above bar',
        'Squeeze upper body at the top of the movement',
        'Slowly lower back to starting position',
        'Release grip and return to ground'
      ],
      korean: [
        '풀업 바 아래 약 2-3피트 떨어진 곳에 위치',
        '손을 바를 향해 각도를 만들며 위로 펼치기',
        '폭발적으로 점프하여 몸을 바 쪽으로 추진',
        '어깨 너비 거리로 바를 잡기',
        '가슴을 바 쪽으로 당기며 턱을 바 위로',
        '동작 정점에서 상체 조이기',
        '천천히 시작 자세로 낮추기',
        '그립을 놓고 바닥으로 돌아가기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '3세트',
      intermediate: '4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '5-15회',
      beginner: '5-8회',
      intermediate: '8-12회',
      advanced: '10-15회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/back/jumping_pull_ups.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/jumping_pull_ups.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/jumping_pull_ups.gif', // Using GIF as thumbnail,
    },
    tags: ['등', '팔', '다리', '복합운동', '중급', '맨몸', '점프'],
    tips: {
      english: [
        'Excellent for cardiovascular conditioning',
        'Promotes muscular hypertrophy',
        'Improves neurological movement patterns',
        'Potential weight loss benefits',
        'Enhances joint flexibility'
      ],
      korean: [
        '심혈관 컨디셔닝에 탁월',
        '근육 비대 촉진',
        '신경학적 움직임 패턴 개선',
        '체중 감량 효과 잠재력',
        '관절 유연성 향상'
      ]
    },
    commonMistakes: {
      english: [
        'Poor jump momentum control',
        'Not maintaining proper form',
        'Rushing through the movement',
        'Inadequate warm-up'
      ],
      korean: [
        '점프 추진력 제어 부족',
        '적절한 폼을 유지하지 않음',
        '동작을 급하게 진행',
        '부적절한 워밍업'
      ]
    },
    alternatives: [
      'Assisted Pull-Ups',
      'Regular Pull-Ups',
      'Lat Pulldowns'
    ]
  },
{
    id: 'kettlebell-upright-row',
    name: {
      english: 'Kettlebell Upright Row',
      korean: '케틀벨 업라이트 로우',
      romanization: 'keteubeol eobeuraiteu lou'
    },
    description: {
      english: 'A compound upper body exercise targeting the shoulders, traps, and biceps, primarily used to develop vertical pulling strength and assist in weightlifting movements',
      korean: '어깨, 승모근, 이두근을 목표로 하는 복합 상체 운동으로 주로 수직 끌어당기기 힘을 개발하고 웨이트리프팅 움직임을 돕는 데 사용됨'
    },
    targetMuscles: {
      primary: ['중간 삼각근', '승모근', '상완이두근'],
      secondary: ['전면 삼각근', '후면 삼각근'],
      stabilizers: ['코어', '전완근', '그립 근육']
    },
    equipment: ['케틀벨'],
    category: 'compound',
    bodyParts: ['어깨', '팔'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Stand with feet shoulder-width apart, knees slightly bent',
        'Grip kettlebell on the rounded corners of the handle with an overhand grip',
        'Engage core, maintain straight back, chest out',
        'Pull weight up using elbows, keeping weight close to body',
        'Stop when upper arms are almost parallel to floor',
        'Lower weight back to starting position without fully extending arms'
      ],
      korean: [
        '어깨너비로 발을 벌리고 서고 무릎을 약간 굽히기',
        '오버핸드 그립으로 케틀벨 핸들의 둥근 모서리를 잡기',
        '코어에 힘주고 등을 곧게 유지하며 가슴을 내밀기',
        '팔꿈치를 사용하여 무게를 올리고 무게를 몸에 가깝게 유지',
        '상완이 바닥과 거의 평행할 때까지 멈추기',
        '팔을 완전히 펴지 않고 시작 위치로 무게를 다시 내리기'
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
      beginner: '5-8회',
      intermediate: '8-10회',
      advanced: '10-12회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/back/kettlebell-upright-row.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/kettlebell-upright-row.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/kettlebell-upright-row.gif', // Using GIF as thumbnail,
    },
    tags: ['어깨', '케틀벨', '복합운동', '중급자', '승모근'],
    tips: {
      english: [
        'Pull with elbows, not wrists',
        'Keep weight close to body',
        'Avoid lifting weight above shoulder height',
        'Use lighter weights to maintain proper form'
      ],
      korean: [
        '손목이 아닌 팔꿈치로 당기기',
        '무게를 몸에 가깝게 유지',
        '어깨 높이 위로 무게 들지 않기',
        '적절한 폼 유지를 위해 가벼운 무게 사용'
      ]
    },
    commonMistakes: {
      english: [
        'Using too much resistance',
        'Excessive range of motion',
        'Holding weight too far from body',
        'Pulling with wrists',
        'Jerking movements'
      ],
      korean: [
        '너무 많은 저항 사용',
        '과도한 가동 범위',
        '무게를 몸에서 너무 멀리 잡기',
        '손목으로 당기기',
        '급작스러운 움직임'
      ]
    },
    alternatives: ['barbell-upright-row', 'dumbbell-upright-row', 'cable-upright-row', 'lateral-raises']
  },
{
    id: 'lat_pulldown',
    name: {
      english: 'Lat Pulldown',
      korean: '랫 풀다운',
      romanization: 'laet puldaun'
    },
    description: {
      english: 'One of the most common exercises for strengthening the back and shoulders, primarily targeting the latissimus dorsi muscle',
      korean: '등과 어깨를 강화하는 가장 일반적인 운동 중 하나로, 주로 광배근을 타겟하는 운동'
    },
    targetMuscles: {
      primary: ['광배근'],
      secondary: ['대원근', '후면삼각근', '승모근', '능형근'],
      stabilizers: ['이두근', '상완근', '완요골근']
    },
    equipment: ['랫 풀다운 머신', '오버헤드 바'],
    category: 'compound',
    bodyParts: ['등', '어깨'],
    difficulty: 'beginner',
    instructions: {
      english: [
        "Sit on machine with knees under pad",
        "Grab bar with palms facing forward",
        "Draw in abdomen and brace core",
        "Pull bar down to upper chest, drawing shoulders back",
        "Squeeze back muscles at bottom of movement",
        "Slowly return to starting position"
      ],
      korean: [
        "무릎을 패드 아래 두고 머신에 앉기",
        "손바닥이 앞을 향하게 하여 바 잡기",
        "복부를 당기고 코어에 힘주기",
        "어깨를 뒤로 당기며 바를 상부 가슴까지 당기기",
        "동작 바닥에서 등 근육 조이기",
        "천천히 시작 자세로 돌아가기"
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '3세트',
      intermediate: '4세트',
      advanced: '4세트'
    },
    reps: {
      recommended: '8-12회',
      beginner: '8-10회',
      intermediate: '10-12회',
      advanced: '12-15회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/back/lat_pulldown.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/lat_pulldown.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/lat_pulldown.gif', // Using GIF as thumbnail,
    },
    tags: ['등', '어깨', '머신', '복합운동', '초급자'],
    tips: {
      english: [
        "Wide grip maximizes latissimus dorsi contraction",
        "Narrow grip easier movement, more biceps involvement",
        "Builds back muscle mass",
        "Improves posture and upper body strength"
      ],
      korean: [
        "와이드 그립은 광배근 수축을 최대화",
        "내로우 그립은 쉬운 움직임, 더 많은 이두근 관여",
        "등 근육량 증가",
        "자세와 상체 근력 개선"
      ]
    },
    commonMistakes: {
      english: [
        "Using too much weight",
        "Leaning back excessively",
        "Not engaging lats properly"
      ],
      korean: [
        "너무 많은 무게 사용",
        "과도하게 뒤로 기울이기",
        "광배근을 제대로 활성화하지 않기"
      ]
    },
    alternatives: ['pull-ups', 'cable-row', 'bent-over-row']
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
      gifUrl: './assets/exercise-gifs/back/lat-pulldown.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/lat-pulldown.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/lat-pulldown.gif', // Using GIF as thumbnail,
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
    id: 'machine-high-row',
    name: {
      english: 'Machine High Row',
      korean: '머신 하이 로우',
      romanization: '머신 하이 로우'
    },
    description: {
      english: 'A compound back exercise targeting 광배근, 능형근',
      korean: '광배근, 능형근을 대상으로 하는 등 복합 운동'
    },
    targetMuscles: {
      primary: ['광배근', '능형근'],
      secondary: [],
      stabilizers: ['코어']
    },
    equipment: ['머신'],
    category: 'compound',
    bodyParts: ['등'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Set up in proper starting position',
        'Perform the movement with controlled form',
        'Focus on back muscle engagement',
        'Return to starting position with control'
      ],
      korean: [
        '적절한 시작 자세로 준비',
        '통제된 동작으로 운동 수행',
        '등 근육 참여에 집중',
        '통제하며 시작 자세로 돌아가기'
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
      gifUrl: './assets/exercise-gifs/back/machine-high-row.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/machine-high-row.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/machine-high-row.gif', // Using GIF as thumbnail,
    },
    tags: ['등', '복합운동', '머신'],
    tips: {
      english: [
        'Maintain proper back alignment',
        'Control the negative portion',
        'Squeeze at peak contraction'
      ],
      korean: [
        '올바른 등 정렬 유지',
        '네거티브 동작 통제',
        '최대 수축 시 조이기'
      ]
    },
    commonMistakes: {
      english: [
        'Using momentum',
        'Not engaging lats properly',
        'Rounding the back'
      ],
      korean: [
        '반동 사용',
        '광배근 참여 부족',
        '등 둥글게 하기'
      ]
    },
    alternatives: []
  },
{
    id: 'machine-pullover',
    name: {
      english: 'Machine Pullover',
      korean: '머신 풀오버',
      romanization: '머신 풀오버'
    },
    description: {
      english: 'A isolation back exercise targeting 광배근, 대흉근',
      korean: '광배근, 대흉근을 대상으로 하는 등 고립 운동'
    },
    targetMuscles: {
      primary: ['광배근', '대흉근'],
      secondary: [],
      stabilizers: ['코어']
    },
    equipment: ['머신'],
    category: 'isolation',
    bodyParts: ['등'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Set up in proper starting position',
        'Perform the movement with controlled form',
        'Focus on back muscle engagement',
        'Return to starting position with control'
      ],
      korean: [
        '적절한 시작 자세로 준비',
        '통제된 동작으로 운동 수행',
        '등 근육 참여에 집중',
        '통제하며 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '12-15회',
      beginner: '10-15회',
      intermediate: '8-12회',
      advanced: '6-10회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/back/machine-pullover.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/machine-pullover.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/machine-pullover.gif', // Using GIF as thumbnail,
    },
    tags: ['등', '고립운동', '머신'],
    tips: {
      english: [
        'Maintain proper back alignment',
        'Control the negative portion',
        'Squeeze at peak contraction'
      ],
      korean: [
        '올바른 등 정렬 유지',
        '네거티브 동작 통제',
        '최대 수축 시 조이기'
      ]
    },
    commonMistakes: {
      english: [
        'Using momentum',
        'Not engaging lats properly',
        'Rounding the back'
      ],
      korean: [
        '반동 사용',
        '광배근 참여 부족',
        '등 둥글게 하기'
      ]
    },
    alternatives: []
  },
{
    id: 'machine-t-bar-row',
    name: {
      english: 'Machine T-Bar Row',
      korean: '머신 티바 로우',
      romanization: '머신 티바 로우'
    },
    description: {
      english: 'A compound back exercise targeting 광배근, 능형근',
      korean: '광배근, 능형근을 대상으로 하는 등 복합 운동'
    },
    targetMuscles: {
      primary: ['광배근', '능형근'],
      secondary: [],
      stabilizers: ['코어']
    },
    equipment: ['머신'],
    category: 'compound',
    bodyParts: ['등'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Set up in proper starting position',
        'Perform the movement with controlled form',
        'Focus on back muscle engagement',
        'Return to starting position with control'
      ],
      korean: [
        '적절한 시작 자세로 준비',
        '통제된 동작으로 운동 수행',
        '등 근육 참여에 집중',
        '통제하며 시작 자세로 돌아가기'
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
      gifUrl: './assets/exercise-gifs/back/machine-seated-row.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/machine-seated-row.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/machine-seated-row.gif', // Using GIF as thumbnail,
    },
    tags: ['등', '복합운동', '머신'],
    tips: {
      english: [
        'Maintain proper back alignment',
        'Control the negative portion',
        'Squeeze at peak contraction'
      ],
      korean: [
        '올바른 등 정렬 유지',
        '네거티브 동작 통제',
        '최대 수축 시 조이기'
      ]
    },
    commonMistakes: {
      english: [
        'Using momentum',
        'Not engaging lats properly',
        'Rounding the back'
      ],
      korean: [
        '반동 사용',
        '광배근 참여 부족',
        '등 둥글게 하기'
      ]
    },
    alternatives: []
  },
{
    id: 'machine-t-bar-row',
    name: {
      english: 'Machine T-Bar Row',
      korean: '머신 티바 로우',
      romanization: '머신 티바 로우'
    },
    description: {
      english: 'A compound back exercise targeting 광배근, 능형근',
      korean: '광배근, 능형근을 대상으로 하는 등 복합 운동'
    },
    targetMuscles: {
      primary: ['광배근', '능형근'],
      secondary: [],
      stabilizers: ['코어']
    },
    equipment: ['머신'],
    category: 'compound',
    bodyParts: ['등'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Set up in proper starting position',
        'Perform the movement with controlled form',
        'Focus on back muscle engagement',
        'Return to starting position with control'
      ],
      korean: [
        '적절한 시작 자세로 준비',
        '통제된 동작으로 운동 수행',
        '등 근육 참여에 집중',
        '통제하며 시작 자세로 돌아가기'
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
      gifUrl: './assets/exercise-gifs/back/machine-t-bar-row.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/machine-t-bar-row.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/machine-t-bar-row.gif', // Using GIF as thumbnail,
    },
    tags: ['등', '복합운동', '머신'],
    tips: {
      english: [
        'Maintain proper back alignment',
        'Control the negative portion',
        'Squeeze at peak contraction'
      ],
      korean: [
        '올바른 등 정렬 유지',
        '네거티브 동작 통제',
        '최대 수축 시 조이기'
      ]
    },
    commonMistakes: {
      english: [
        'Using momentum',
        'Not engaging lats properly',
        'Rounding the back'
      ],
      korean: [
        '반동 사용',
        '광배근 참여 부족',
        '등 둥글게 하기'
      ]
    },
    alternatives: []
  },
{
    id: 'machine-wide-pulldown',
    name: {
      english: 'Machine Wide Pulldown',
      korean: '머신 와이드 풀다운',
      romanization: '머신 와이드 풀다운'
    },
    description: {
      english: 'A compound back exercise targeting 광배근, 등',
      korean: '광배근, 등을 대상으로 하는 등 복합 운동'
    },
    targetMuscles: {
      primary: ['광배근', '등'],
      secondary: [],
      stabilizers: ['코어']
    },
    equipment: ['머신'],
    category: 'compound',
    bodyParts: ['등'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Set up in proper starting position',
        'Perform the movement with controlled form',
        'Focus on back muscle engagement',
        'Return to starting position with control'
      ],
      korean: [
        '적절한 시작 자세로 준비',
        '통제된 동작으로 운동 수행',
        '등 근육 참여에 집중',
        '통제하며 시작 자세로 돌아가기'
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
      gifUrl: './assets/exercise-gifs/back/machine-wide-pulldown.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/machine-wide-pulldown.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/machine-wide-pulldown.gif', // Using GIF as thumbnail,
    },
    tags: ['등', '복합운동', '머신'],
    tips: {
      english: [
        'Maintain proper back alignment',
        'Control the negative portion',
        'Squeeze at peak contraction'
      ],
      korean: [
        '올바른 등 정렬 유지',
        '네거티브 동작 통제',
        '최대 수축 시 조이기'
      ]
    },
    commonMistakes: {
      english: [
        'Using momentum',
        'Not engaging lats properly',
        'Rounding the back'
      ],
      korean: [
        '반동 사용',
        '광배근 참여 부족',
        '등 둥글게 하기'
      ]
    },
    alternatives: []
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
      gifUrl: './assets/exercise-gifs/back/negative-pull-up.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/negative-pull-up.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/negative-pull-up.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/back/neutral-grip-lat-pulldown.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/neutral-grip-lat-pulldown.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/neutral-grip-lat-pulldown.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/back/neutral-grip-pull-up.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/neutral-grip-pull-up.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/neutral-grip-pull-up.gif', // Using GIF as thumbnail,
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
    id: 'plate-row',
    name: {
      english: 'Plate Row',
      korean: '플레이트 로우',
      romanization: '플레이트 로우'
    },
    description: {
      english: 'A compound back exercise targeting 광배근, 능형근',
      korean: '광배근, 능형근을 대상으로 하는 등 복합 운동'
    },
    targetMuscles: {
      primary: ['광배근', '능형근'],
      secondary: [],
      stabilizers: ['코어']
    },
    equipment: ['플레이트'],
    category: 'compound',
    bodyParts: ['등'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Set up in proper starting position',
        'Perform the movement with controlled form',
        'Focus on back muscle engagement',
        'Return to starting position with control'
      ],
      korean: [
        '적절한 시작 자세로 준비',
        '통제된 동작으로 운동 수행',
        '등 근육 참여에 집중',
        '통제하며 시작 자세로 돌아가기'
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
      gifUrl: './assets/exercise-gifs/back/plate-row.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/plate-row.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/plate-row.gif', // Using GIF as thumbnail,
    },
    tags: ['등', '복합운동', '플레이트'],
    tips: {
      english: [
        'Maintain proper back alignment',
        'Control the negative portion',
        'Squeeze at peak contraction'
      ],
      korean: [
        '올바른 등 정렬 유지',
        '네거티브 동작 통제',
        '최대 수축 시 조이기'
      ]
    },
    commonMistakes: {
      english: [
        'Using momentum',
        'Not engaging lats properly',
        'Rounding the back'
      ],
      korean: [
        '반동 사용',
        '광배근 참여 부족',
        '등 둥글게 하기'
      ]
    },
    alternatives: []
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
      gifUrl: './assets/exercise-gifs/back/pull-up.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/pull-up.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/pull-up.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/back/pull-ups.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/pull-ups.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/pull-ups.gif', // Using GIF as thumbnail,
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
    id: 'rack_pull',
    name: {
      english: 'Rack Pull',
      korean: '랙 풀',
      romanization: 'laek pul'
    },
    description: {
      english: 'A short range of motion compound exercise using a barbell rack to train back and posterior chain muscles with higher resistance loading potential',
      korean: '바벨 랙을 사용하여 등과 후방연쇄 근육을 훈련하는 짧은 운동 범위의 복합 운동으로, 더 높은 저항 부하 잠재력을 가짐'
    },
    targetMuscles: {
      primary: ['승모근', '광배근', '능형근', '둔근', '척추기립근'],
      secondary: ['전완근', '삼각근', '햄스트링'],
      stabilizers: ['이두근', '복사근', '코어안정근']
    },
    equipment: ['바벨', '웨이트 플레이트', '파워 랙 또는 스쿼트 랙'],
    category: 'compound',
    bodyParts: ['등'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        "Position barbell 3-4 inches below hip height in rack",
        "Load barbell to 7-9 RPE (1-5 rep range)",
        "Grip barbell shoulder-width apart",
        "Bend hips and knees",
        "Lift barbell off rack pins",
        "Push chest out, maintain neutral spine",
        "Extend hips and knees to full position",
        "Lower barbell by hinging at hips"
      ],
      korean: [
        "랙에서 바벨을 엉덩이 높이 3-4인치 아래에 위치시키기",
        "바벨을 7-9 RPE로 로드하기 (1-5회 범위)",
        "어깨 너비로 바벨 잡기",
        "엉덩이와 무릎 굽히기",
        "랙 핀에서 바벨 들어올리기",
        "가슴을 내밀고 중립적인 척추 유지하기",
        "엉덩이와 무릎을 완전한 위치까지 신전하기",
        "엉덩이에서 굽혀 바벨 내리기"
      ]
    },
    sets: {
      recommended: '3-5세트',
      beginner: '3세트',
      intermediate: '4세트',
      advanced: '5세트'
    },
    reps: {
      recommended: '1-5회',
      beginner: '3-5회',
      intermediate: '2-4회',
      advanced: '1-3회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/back/rack_pull.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/rack_pull.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/rack_pull.gif', // Using GIF as thumbnail,
    },
    tags: ['등', '바벨', '복합운동', '중급자', '부분범위'],
    tips: {
      english: [
        "Significant muscle hypertrophy potential",
        "Lower injury risk than full deadlift",
        "Shorter range of motion allows heavier loading",
        "Focus on posterior chain development"
      ],
      korean: [
        "상당한 근육 비대 잠재력",
        "풀 데드리프트보다 낮은 부상 위험",
        "짧은 운동 범위로 더 무거운 로딩 허용",
        "후방연쇄 개발에 집중"
      ]
    },
    commonMistakes: {
      english: [
        "Setting bar too high or too low",
        "Using excessive weight too early",
        "Poor spinal alignment"
      ],
      korean: [
        "바를 너무 높거나 낮게 설정",
        "너무 일찍 과도한 무게 사용",
        "잘못된 척추 정렬"
      ]
    },
    alternatives: ['block-pull', 'conventional-deadlift', 'shrug']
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
      gifUrl: './assets/exercise-gifs/back/single-arm-landmine-row.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/single-arm-landmine-row.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/single-arm-landmine-row.gif', // Using GIF as thumbnail,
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
    id: 'single-arm-lat-pulldown',
    name: {
      english: 'Single Arm Lat Pulldown',
      korean: '원암 랫 풀다운',
      romanization: '원암 랫 풀다운'
    },
    description: {
      english: 'A compound back exercise targeting 광배근, 등',
      korean: '광배근, 등을 대상으로 하는 등 복합 운동'
    },
    targetMuscles: {
      primary: ['광배근', '등'],
      secondary: [],
      stabilizers: ['코어']
    },
    equipment: ['케이블머신'],
    category: 'compound',
    bodyParts: ['등'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Set up in proper starting position',
        'Perform the movement with controlled form',
        'Focus on back muscle engagement',
        'Return to starting position with control'
      ],
      korean: [
        '적절한 시작 자세로 준비',
        '통제된 동작으로 운동 수행',
        '등 근육 참여에 집중',
        '통제하며 시작 자세로 돌아가기'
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
      gifUrl: './assets/exercise-gifs/back/single-arm-lat-pulldown.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/single-arm-lat-pulldown.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/single-arm-lat-pulldown.gif', // Using GIF as thumbnail,
    },
    tags: ['등', '복합운동', '케이블머신'],
    tips: {
      english: [
        'Maintain proper back alignment',
        'Control the negative portion',
        'Squeeze at peak contraction'
      ],
      korean: [
        '올바른 등 정렬 유지',
        '네거티브 동작 통제',
        '최대 수축 시 조이기'
      ]
    },
    commonMistakes: {
      english: [
        'Using momentum',
        'Not engaging lats properly',
        'Rounding the back'
      ],
      korean: [
        '반동 사용',
        '광배근 참여 부족',
        '등 둥글게 하기'
      ]
    },
    alternatives: []
  },
{
    id: 'smith-barbell-row',
    name: {
      english: 'Smith Barbell Row',
      korean: '스미스 바벨 로우',
      romanization: '스미스 바벨 로우'
    },
    description: {
      english: 'A compound back exercise targeting 광배근, 능형근',
      korean: '광배근, 능형근을 대상으로 하는 등 복합 운동'
    },
    targetMuscles: {
      primary: ['광배근', '능형근'],
      secondary: [],
      stabilizers: ['코어']
    },
    equipment: ['스미스머신'],
    category: 'compound',
    bodyParts: ['등'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Set up in proper starting position',
        'Perform the movement with controlled form',
        'Focus on back muscle engagement',
        'Return to starting position with control'
      ],
      korean: [
        '적절한 시작 자세로 준비',
        '통제된 동작으로 운동 수행',
        '등 근육 참여에 집중',
        '통제하며 시작 자세로 돌아가기'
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
      gifUrl: './assets/exercise-gifs/back/smith-barbell-row.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/smith-barbell-row.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/smith-barbell-row.gif', // Using GIF as thumbnail,
    },
    tags: ['등', '복합운동', '스미스머신'],
    tips: {
      english: [
        'Maintain proper back alignment',
        'Control the negative portion',
        'Squeeze at peak contraction'
      ],
      korean: [
        '올바른 등 정렬 유지',
        '네거티브 동작 통제',
        '최대 수축 시 조이기'
      ]
    },
    commonMistakes: {
      english: [
        'Using momentum',
        'Not engaging lats properly',
        'Rounding the back'
      ],
      korean: [
        '반동 사용',
        '광배근 참여 부족',
        '등 둥글게 하기'
      ]
    },
    alternatives: []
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
      gifUrl: './assets/exercise-gifs/back/standing-straight-arm-lat-pulldown.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/standing-straight-arm-lat-pulldown.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/standing-straight-arm-lat-pulldown.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/back/t-bar-row.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/t-bar-row.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/t-bar-row.gif', // Using GIF as thumbnail,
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
    id: 'underhand-barbell-row',
    name: {
      english: 'Underhand Barbell Row',
      korean: '언더그립 바벨 로우',
      romanization: '언더그립 바벨 로우'
    },
    description: {
      english: 'A compound back exercise targeting 광배근, 이두근',
      korean: '광배근, 이두근을 대상으로 하는 등 복합 운동'
    },
    targetMuscles: {
      primary: ['광배근', '이두근'],
      secondary: [],
      stabilizers: ['코어']
    },
    equipment: ['바벨'],
    category: 'compound',
    bodyParts: ['등'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Set up in proper starting position',
        'Perform the movement with controlled form',
        'Focus on back muscle engagement',
        'Return to starting position with control'
      ],
      korean: [
        '적절한 시작 자세로 준비',
        '통제된 동작으로 운동 수행',
        '등 근육 참여에 집중',
        '통제하며 시작 자세로 돌아가기'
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
      gifUrl: './assets/exercise-gifs/back/underhand-barbell-row.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/underhand-barbell-row.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/underhand-barbell-row.gif', // Using GIF as thumbnail,
    },
    tags: ['등', '복합운동', '바벨'],
    tips: {
      english: [
        'Maintain proper back alignment',
        'Control the negative portion',
        'Squeeze at peak contraction'
      ],
      korean: [
        '올바른 등 정렬 유지',
        '네거티브 동작 통제',
        '최대 수축 시 조이기'
      ]
    },
    commonMistakes: {
      english: [
        'Using momentum',
        'Not engaging lats properly',
        'Rounding the back'
      ],
      korean: [
        '반동 사용',
        '광배근 참여 부족',
        '등 둥글게 하기'
      ]
    },
    alternatives: []
  },
{
    id: 'weighted-pull-up',
    name: {
      english: 'Weighted Pull-Up',
      korean: '웨이티드 풀업',
      romanization: 'weitideu pureop'
    },
    description: {
      english: 'A closed kinetic chain free weight compound exercise of high intensity performed by adding external weight to the standard pull-up movement',
      korean: '표준 풀업 동작에 외부 중량을 추가하여 수행하는 고강도의 폐쇄 운동 연쇄 자유 중량 복합 운동'
    },
    targetMuscles: {
      primary: ['광배근', '상완이두근', '승모근', '삼각근', '능형근'],
      secondary: ['흉근', '코어', '척추기립근', '상완요골근'],
      stabilizers: ['전완근', '어깨 안정근']
    },
    equipment: ['풀업바', '딥 벨트', '웨이트 플레이트', '덤벨'],
    category: 'compound',
    bodyParts: ['등', '팔'],
    difficulty: 'advanced',
    instructions: {
      english: [
        'Place hands wider than shoulder-width on pull-up bar',
        'Face upwards and contract core',
        'Pull body upward by contracting latissimus dorsi',
        'Raise until head clears the bar',
        'Slowly lower back to starting position with controlled movement'
      ],
      korean: [
        '풀업바에 어깨 너비보다 넓게 손 놓기',
        '위를 향하고 코어 수축',
        '광배근을 수축하여 몸을 위로 당기기',
        '머리가 바를 넘을 때까지 올리기',
        '통제된 움직임으로 천천히 시작 자세로 내리기'
      ]
    },
    sets: {
      recommended: '3-5세트',
      beginner: '3세트',
      intermediate: '4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '3-8회',
      beginner: '5-8회',
      intermediate: '4-6회',
      advanced: '3-5회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/back/weighted-pull-up.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/weighted-pull-up.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/weighted-pull-up.gif', // Using GIF as thumbnail,
    },
    tags: ['등', '풀업', '웨이티드', '고급', '복합'],
    tips: {
      english: [
        'Start with minimal additional weight',
        'Maintain full range of motion',
        'Avoid swinging or momentum',
        'Keep rate of perceived exertion between 6-9'
      ],
      korean: [
        '최소한의 추가 중량으로 시작',
        '전체 가동 범위 유지',
        '흔들림이나 반동 피하기',
        '주관적 운동강도를 6-9 사이로 유지'
      ]
    },
    commonMistakes: {
      english: [
        'Swinging/kipping',
        'Incorrect hand placement',
        'Incomplete range of motion',
        'Using excessive weight'
      ],
      korean: [
        '흔들림/키핑',
        '잘못된 손 위치',
        '불완전한 가동 범위',
        '과도한 중량 사용'
      ]
    },
    alternatives: ['pull-up', 'chin-up', 'lat-pulldown', 'assisted-pull-up']
  },
{
    id: 'wide-grip-lat-pulldown',
    name: {
      english: 'Wide-Grip Lat Pulldown',
      korean: '와이드 그립 풀다운',
      romanization: 'waideu geurip puldaun'
    },
    description: {
      english: 'A back exercise performed on a cable machine with a wide grip to target the latissimus dorsi.',
      korean: '케이블 머신에서 넓은 그립으로 광배근을 타겟으로 하는 등 운동입니다.'
    },
    targetMuscles: {
      primary: ['latissimus dorsi'],
      secondary: ['middle back', 'biceps', 'rear deltoids']
    },
    equipment: ['cable machine', 'lat pulldown bar'],
    category: 'compound',
    bodyParts: ['등'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Sit at a lat pulldown machine and grasp the bar with a wide overhand grip',
        'Keep your chest up and lean back slightly',
        'Pull the bar down to your upper chest',
        'Squeeze your shoulder blades together at the bottom',
        'Slowly return to the starting position'
      ],
      korean: [
        '랫 풀다운 머신에 앉아 바를 넓은 오버핸드 그립으로 잡습니다',
        '가슴을 펴고 약간 뒤로 기대세요',
        '바를 가슴 위쪽으로 당겨내립니다',
        '하단에서 견갑골을 함께 조입니다',
        '천천히 시작 위치로 돌아갑니다'
      ]
    },
    sets: {
      recommended: '3-4 sets',
      beginner: '2-3 sets',
      intermediate: '3-4 sets',
      advanced: '4-5 sets'
    },
    reps: {
      recommended: '8-12 reps',
      beginner: '10-12 reps',
      intermediate: '8-12 reps',
      advanced: '6-10 reps'
    },
    media: {
      gifUrl: './assets/exercise-gifs/back/wide-grip-lat-pulldown.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/wide-grip-lat-pulldown.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/wide-grip-lat-pulldown.gif', // Using GIF as thumbnail,
    },
    tags: ['back', 'cable', 'pull', 'compound'],
    tips: {
      english: [
        'Focus on pulling with your elbows, not your hands',
        'Keep your core engaged throughout the movement',
        'Avoid using momentum or swinging'
      ],
      korean: [
        '손이 아닌 팔꿈치로 당기는 것에 집중하세요',
        '운동 내내 코어를 단단히 유지하세요',
        '반동이나 스윙을 사용하지 마세요'
      ]
    },
    variations: ['close-grip lat pulldown', 'reverse-grip lat pulldown', 'v-bar pulldown'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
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
      gifUrl: './assets/exercise-gifs/back/yates-row.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/yates-row.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/yates-row.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/biceps/barbell-cheat-curl.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/barbell-cheat-curl.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/barbell-cheat-curl.gif', // Using GIF as thumbnail,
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
    id: 'cable-drag-curl',
    name: {
      english: 'Cable Drag Curl',
      korean: '케이블 드래그 컬',
      romanization: 'keibeul deuraegeu keol'
    },
    description: {
      english: 'An isolation exercise for the biceps brachii commonly used by bodybuilders and athletes to develop biceps strength and size',
      korean: '이두근 힘과 크기 발달을 위해 보디빌더와 운동선수들이 일반적으로 사용하는 상완이두근 고립 운동'
    },
    targetMuscles: {
      primary: ['상완이두근'],
      secondary: ['상완근', '상완요골근', '손목 굴근'],
      stabilizers: ['코어', '어깨 안정근']
    },
    equipment: ['케이블 머신', '스트레이트 바', 'EZ바'],
    category: 'isolation',
    bodyParts: ['팔'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Attach straight/EZ bar to cable pulley',
        'Stand facing machine, feet shoulder-width apart',
        'Grab bar, starting at belly button level',
        'Lift by bending elbows and pushing bar against abdomen',
        'Pull handles to sternum',
        'Slowly lower back to starting position'
      ],
      korean: [
        '케이블 풀리에 스트레이트/EZ바 부착',
        '머신을 향해 서고 발을 어깨 너비로 벌리기',
        '배꼽 높이에서 시작하여 바 잡기',
        '팔꿈치를 굽히고 바를 복부에 밀어붙이며 들어올리기',
        '핸들을 흉골까지 당기기',
        '천천히 시작 자세로 내리기'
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
      beginner: '10-15회',
      intermediate: '8-12회',
      advanced: '6-10회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/biceps/cable-drag-curl.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/cable-drag-curl.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/cable-drag-curl.gif', // Using GIF as thumbnail,
    },
    tags: ['팔', '이두근', '케이블', '중급', '고립'],
    tips: {
      english: [
        'Focus on biceps contraction',
        'Use lighter weights initially',
        'Maintain full range of motion',
        'Keep elbows close to body'
      ],
      korean: [
        '이두근 수축에 집중',
        '처음에는 가벼운 중량 사용',
        '전체 가동 범위 유지',
        '팔꿈치를 몸 가까이 유지'
      ]
    },
    commonMistakes: {
      english: [
        'Standing too far from machine',
        'Using weights too heavy',
        'Flaring elbows',
        'Using momentum',
        'Partial range of motion'
      ],
      korean: [
        '머신에서 너무 멀리 서기',
        '너무 무거운 중량 사용',
        '팔꿈치 벌리기',
        '반동 사용',
        '부분적인 가동 범위'
      ]
    },
    alternatives: ['bicep-curls', 'hammer-curls', 'cable-curls', 'preacher-curls']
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
      gifUrl: './assets/exercise-gifs/biceps/crossbody-hammer-curl.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/crossbody-hammer-curl.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/crossbody-hammer-curl.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/biceps/dumbbell-bicep-curl.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/dumbbell-bicep-curl.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/dumbbell-bicep-curl.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/biceps/dumbbell-hammer-curl.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/dumbbell-hammer-curl.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/dumbbell-hammer-curl.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/biceps/hammer-curls.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/hammer-curls.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/hammer-curls.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/biceps/high-pulley-cable-curl.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/high-pulley-cable-curl.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/high-pulley-cable-curl.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/biceps/incline-dumbbell-curl.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/incline-dumbbell-curl.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/incline-dumbbell-curl.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/biceps/incline-hammer-curls.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/incline-hammer-curls.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/incline-hammer-curls.gif', // Using GIF as thumbnail,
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
  },

  // Page 39 exercises
  {
    id: 'preacher-curls',
    name: {
      english: 'Preacher Curls',
      korean: '프리처 컬',
      romanization: 'peuricheo keol'
    },
    description: {
      english: 'A variation of the standard bicep curl that makes use of a preacher bench so as to maximize biceps recruitment and minimize the chance of the lifter cheating during the repetition',
      korean: '프리처 벤치를 사용하여 이두근 활성화를 극대화하고 반복 중 부정행위 가능성을 최소화하는 표준 이두 컬의 변형'
    },
    targetMuscles: {
      primary: ['상완이두근'],
      secondary: ['전완 굴근', '상완근'],
      stabilizers: ['코어', '어깨 안정근']
    },
    equipment: ['프리처 벤치', 'EZ바', '덤벨', '케틀벨', '바벨'],
    category: 'isolation',
    bodyParts: ['팔'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Sit behind a preacher bench with armpits in contact with the pad',
        'Grip weight with an underhand grip',
        'Keep upper arms firmly against the bench',
        'Curl weight upward until parallel with shoulders',
        'Pause briefly at the top',
        'Slowly lower weight back to starting position'
      ],
      korean: [
        '프리처 벤치 뒤에 앉아 겨드랑이가 패드에 닿게 하기',
        '언더핸드 그립으로 중량 잡기',
        '상완을 벤치에 단단히 대고 유지',
        '어깨와 평행할 때까지 중량을 위로 컬',
        '최고점에서 잠시 멈추기',
        '천천히 중량을 시작 자세로 내리기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '2세트',
      intermediate: '3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '10-12회',
      beginner: '12-15회',
      intermediate: '10-12회',
      advanced: '8-10회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/biceps/incline-hammer-curls.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/incline-hammer-curls.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/incline-hammer-curls.gif', // Using GIF as thumbnail,
    },
    tags: ['팔', '이두근', '프리처', '중급', '고립'],
    tips: {
      english: [
        'Maintain slow, controlled movements',
        'Focus on full range of motion',
        'Keep wrist in neutral position',
        'Use lighter weight to maintain proper form'
      ],
      korean: [
        '느리고 통제된 움직임 유지',
        '전체 가동 범위에 집중',
        '손목을 중립 위치에 유지',
        '올바른 폼 유지를 위해 가벼운 중량 사용'
      ]
    },
    commonMistakes: {
      english: [
        'Using too much weight',
        'Shortening range of motion',
        'Performing repetitions too quickly',
        'Poor wrist positioning'
      ],
      korean: [
        '너무 무거운 중량 사용',
        '가동 범위 단축',
        '너무 빠르게 반복 수행',
        '잘못된 손목 위치'
      ]
    },
    alternatives: ['bicep-curls', 'hammer-curls', 'concentration-curls', 'cable-curls']
  },

  // Page 40 exercises
  {
    id: 'weighted-pull-up',
    name: {
      english: 'Weighted Pull-Up',
      korean: '웨이티드 풀업',
      romanization: 'weitideu pureop'
    },
    description: {
      english: 'A closed kinetic chain free weight compound exercise of high intensity performed by adding external weight to the standard pull-up movement',
      korean: '표준 풀업 동작에 외부 중량을 추가하여 수행하는 고강도의 폐쇄 운동 연쇄 자유 중량 복합 운동'
    },
    targetMuscles: {
      primary: ['광배근', '상완이두근', '승모근', '삼각근', '능형근'],
      secondary: ['흉근', '코어', '척추기립근', '상완요골근'],
      stabilizers: ['전완근', '어깨 안정근']
    },
    equipment: ['풀업바', '딥 벨트', '웨이트 플레이트', '덤벨'],
    category: 'compound',
    bodyParts: ['등', '팔'],
    difficulty: 'advanced',
    instructions: {
      english: [
        'Place hands wider than shoulder-width on pull-up bar',
        'Face upwards and contract core',
        'Pull body upward by contracting latissimus dorsi',
        'Raise until head clears the bar',
        'Slowly lower back to starting position with controlled movement'
      ],
      korean: [
        '풀업바에 어깨 너비보다 넓게 손 놓기',
        '위를 향하고 코어 수축',
        '광배근을 수축하여 몸을 위로 당기기',
        '머리가 바를 넘을 때까지 올리기',
        '통제된 움직임으로 천천히 시작 자세로 내리기'
      ]
    },
    sets: {
      recommended: '3-5세트',
      beginner: '3세트',
      intermediate: '4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '3-8회',
      beginner: '5-8회',
      intermediate: '4-6회',
      advanced: '3-5회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/biceps/incline-hammer-curls.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/incline-hammer-curls.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/incline-hammer-curls.gif', // Using GIF as thumbnail,
    },
    tags: ['등', '풀업', '웨이티드', '고급', '복합'],
    tips: {
      english: [
        'Start with minimal additional weight',
        'Maintain full range of motion',
        'Avoid swinging or momentum',
        'Keep rate of perceived exertion between 6-9'
      ],
      korean: [
        '최소한의 추가 중량으로 시작',
        '전체 가동 범위 유지',
        '흔들림이나 반동 피하기',
        '주관적 운동강도를 6-9 사이로 유지'
      ]
    },
    commonMistakes: {
      english: [
        'Swinging/kipping',
        'Incorrect hand placement',
        'Incomplete range of motion',
        'Using excessive weight'
      ],
      korean: [
        '흔들림/키핑',
        '잘못된 손 위치',
        '불완전한 가동 범위',
        '과도한 중량 사용'
      ]
    },
    alternatives: ['pull-up', 'chin-up', 'lat-pulldown', 'assisted-pull-up']
  },
{
    id: 'inner-biceps-curl',
    name: {
      english: 'Inner Biceps Curl',
      korean: '이너 바이셉 컬',
      romanization: 'ineo baisep keol'
    },
    description: {
      english: 'An isolation exercise intended to target the short head of the biceps with a focus on external shoulder rotation and forearm supination',
      korean: '외부 어깨 회전과 전완 회외에 중점을 두고 이두근의 단두를 타겟하는 고립 운동'
    },
    targetMuscles: {
      primary: ['상완이두근 단두'],
      secondary: ['전완근'],
      stabilizers: ['코어', '어깨 안정근']
    },
    equipment: ['덤벨'],
    category: 'isolation',
    bodyParts: ['팔'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Stand with feet hip-width apart',
        'Hold dumbbells at sides with underhand grip',
        'Externally rotate shoulders',
        'Curl weights towards shoulders while keeping upper arms stationary',
        'Squeeze biceps at top of movement',
        'Slowly return to starting position',
        'Maintain external shoulder rotation throughout'
      ],
      korean: [
        '발을 엉덩이 너비로 벌리고 서기',
        '언더핸드 그립으로 덤벨을 옆에서 잡기',
        '어깨를 외회전시키기',
        '상완을 고정한 채 덤벨을 어깨 쪽으로 컬',
        '운동 최고점에서 이두근 수축',
        '천천히 시작 자세로 돌아가기',
        '전체적으로 어깨 외회전 유지'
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
      beginner: '8-12회',
      intermediate: '6-10회',
      advanced: '5-8회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/biceps/inner-biceps-curl.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/inner-biceps-curl.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/inner-biceps-curl.gif', // Using GIF as thumbnail,
    },
    tags: ['팔', '이두근', '이너', '중급', '고립'],
    tips: {
      english: [
        'Focus on controlled, fluid motion',
        'Prioritize form over weight lifted',
        'Gradually increase weight as strength improves',
        'Keep elbows close to body'
      ],
      korean: [
        '통제된, 유연한 움직임에 집중',
        '들어올리는 중량보다 폼 우선',
        '근력 향상에 따라 점진적으로 중량 증가',
        '팔꿈치를 몸 가까이 유지'
      ]
    },
    commonMistakes: {
      english: [
        'Using too heavy a weight',
        'Swaying body during movement',
        'Not maintaining elbow position close to body',
        'Losing proper form'
      ],
      korean: [
        '너무 무거운 중량 사용',
        '움직임 중 몸 흔들기',
        '팔꿈치 위치를 몸 가까이 유지하지 않음',
        '올바른 폼 상실'
      ]
    },
    alternatives: ['hammer-curls', 'concentration-curls', 'preacher-curls', 'cable-curls']
  },
{
    id: 'preacher-curls',
    name: {
      english: 'Preacher Curls',
      korean: '프리처 컬',
      romanization: 'peuricheo keol'
    },
    description: {
      english: 'A variation of the standard bicep curl that makes use of a preacher bench so as to maximize biceps recruitment and minimize the chance of the lifter cheating during the repetition',
      korean: '프리처 벤치를 사용하여 이두근 활성화를 극대화하고 반복 중 부정행위 가능성을 최소화하는 표준 이두 컬의 변형'
    },
    targetMuscles: {
      primary: ['상완이두근'],
      secondary: ['전완 굴근', '상완근'],
      stabilizers: ['코어', '어깨 안정근']
    },
    equipment: ['프리처 벤치', 'EZ바', '덤벨', '케틀벨', '바벨'],
    category: 'isolation',
    bodyParts: ['팔'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Sit behind a preacher bench with armpits in contact with the pad',
        'Grip weight with an underhand grip',
        'Keep upper arms firmly against the bench',
        'Curl weight upward until parallel with shoulders',
        'Pause briefly at the top',
        'Slowly lower weight back to starting position'
      ],
      korean: [
        '프리처 벤치 뒤에 앉아 겨드랑이가 패드에 닿게 하기',
        '언더핸드 그립으로 중량 잡기',
        '상완을 벤치에 단단히 대고 유지',
        '어깨와 평행할 때까지 중량을 위로 컬',
        '최고점에서 잠시 멈추기',
        '천천히 중량을 시작 자세로 내리기'
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '2세트',
      intermediate: '3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '10-12회',
      beginner: '12-15회',
      intermediate: '10-12회',
      advanced: '8-10회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/biceps/preacher-curls.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/preacher-curls.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/preacher-curls.gif', // Using GIF as thumbnail,
    },
    tags: ['팔', '이두근', '프리처', '중급', '고립'],
    tips: {
      english: [
        'Maintain slow, controlled movements',
        'Focus on full range of motion',
        'Keep wrist in neutral position',
        'Use lighter weight to maintain proper form'
      ],
      korean: [
        '느리고 통제된 움직임 유지',
        '전체 가동 범위에 집중',
        '손목을 중립 위치에 유지',
        '올바른 폼 유지를 위해 가벼운 중량 사용'
      ]
    },
    commonMistakes: {
      english: [
        'Using too much weight',
        'Shortening range of motion',
        'Performing repetitions too quickly',
        'Poor wrist positioning'
      ],
      korean: [
        '너무 무거운 중량 사용',
        '가동 범위 단축',
        '너무 빠르게 반복 수행',
        '잘못된 손목 위치'
      ]
    },
    alternatives: ['bicep-curls', 'hammer-curls', 'concentration-curls', 'cable-curls']
  },

  // Page 40 exercises
  {
    id: 'weighted-pull-up',
    name: {
      english: 'Weighted Pull-Up',
      korean: '웨이티드 풀업',
      romanization: 'weitideu pureop'
    },
    description: {
      english: 'A closed kinetic chain free weight compound exercise of high intensity performed by adding external weight to the standard pull-up movement',
      korean: '표준 풀업 동작에 외부 중량을 추가하여 수행하는 고강도의 폐쇄 운동 연쇄 자유 중량 복합 운동'
    },
    targetMuscles: {
      primary: ['광배근', '상완이두근', '승모근', '삼각근', '능형근'],
      secondary: ['흉근', '코어', '척추기립근', '상완요골근'],
      stabilizers: ['전완근', '어깨 안정근']
    },
    equipment: ['풀업바', '딥 벨트', '웨이트 플레이트', '덤벨'],
    category: 'compound',
    bodyParts: ['등', '팔'],
    difficulty: 'advanced',
    instructions: {
      english: [
        'Place hands wider than shoulder-width on pull-up bar',
        'Face upwards and contract core',
        'Pull body upward by contracting latissimus dorsi',
        'Raise until head clears the bar',
        'Slowly lower back to starting position with controlled movement'
      ],
      korean: [
        '풀업바에 어깨 너비보다 넓게 손 놓기',
        '위를 향하고 코어 수축',
        '광배근을 수축하여 몸을 위로 당기기',
        '머리가 바를 넘을 때까지 올리기',
        '통제된 움직임으로 천천히 시작 자세로 내리기'
      ]
    },
    sets: {
      recommended: '3-5세트',
      beginner: '3세트',
      intermediate: '4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '3-8회',
      beginner: '5-8회',
      intermediate: '4-6회',
      advanced: '3-5회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/biceps/preacher-curls.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/preacher-curls.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/preacher-curls.gif', // Using GIF as thumbnail,
    },
    tags: ['등', '풀업', '웨이티드', '고급', '복합'],
    tips: {
      english: [
        'Start with minimal additional weight',
        'Maintain full range of motion',
        'Avoid swinging or momentum',
        'Keep rate of perceived exertion between 6-9'
      ],
      korean: [
        '최소한의 추가 중량으로 시작',
        '전체 가동 범위 유지',
        '흔들림이나 반동 피하기',
        '주관적 운동강도를 6-9 사이로 유지'
      ]
    },
    commonMistakes: {
      english: [
        'Swinging/kipping',
        'Incorrect hand placement',
        'Incomplete range of motion',
        'Using excessive weight'
      ],
      korean: [
        '흔들림/키핑',
        '잘못된 손 위치',
        '불완전한 가동 범위',
        '과도한 중량 사용'
      ]
    },
    alternatives: ['pull-up', 'chin-up', 'lat-pulldown', 'assisted-pull-up']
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
      gifUrl: './assets/exercise-gifs/biceps/spider-curl.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/spider-curl.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/spider-curl.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/biceps/wide-grip-barbell-curl.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/wide-grip-barbell-curl.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/wide-grip-barbell-curl.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/biceps/zottman-curl.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/zottman-curl.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/zottman-curl.gif', // Using GIF as thumbnail,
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
    id: 'seated-calf-raise',
    name: {
      english: 'Seated Calf Raise',
      korean: '시티드 카프 레이즈',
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
      gifUrl: './assets/exercise-gifs/calves/seated-calf-raise.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/calves/seated-calf-raise.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/calves/seated-calf-raise.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/calves/single-leg-calf-raise.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/calves/single-leg-calf-raise.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/calves/single-leg-calf-raise.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/calves/smith-machine-calf-raise.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/calves/smith-machine-calf-raise.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/calves/smith-machine-calf-raise.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/deltoids/arnold-press.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/arnold-press.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/arnold-press.gif', // Using GIF as thumbnail,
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
    id: 'barbell-front-raise',
    name: {
      english: 'Barbell Front Raise',
      korean: '바벨 프론트 레이즈',
      romanization: 'babel peuronteu reijeu'
    },
    description: {
      english: 'A isolation shoulder exercise targeting 전면삼각근',
      korean: '전면삼각근을 대상으로 하는 어깨 고립 운동'
    },
    targetMuscles: {
      primary: ['전면삼각근'],
      secondary: ['코어'],
      stabilizers: ['코어']
    },
    equipment: ['바벨'],
    category: 'isolation',
    bodyParts: ['어깨'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Set up in proper starting position',
        'Perform the movement with controlled form',
        'Focus on shoulder muscle engagement',
        'Return to starting position with control'
      ],
      korean: [
        '적절한 시작 자세로 준비',
        '통제된 동작으로 운동 수행',
        '어깨 근육 참여에 집중',
        '통제하며 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '12-15회',
      beginner: '12-15회',
      intermediate: '10-12회',
      advanced: '8-10회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/deltoids/barbell-front-raise.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/barbell-front-raise.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/barbell-front-raise.gif', // Using GIF as thumbnail,
    },
    tags: ['어깨', '고립운동', '중급', '바벨'],
    tips: {
      english: [
        'Maintain proper shoulder alignment',
        'Avoid using momentum',
        'Focus on controlled movement',
        'Keep core engaged throughout'
      ],
      korean: [
        '올바른 어깨 정렬 유지',
        '반동 사용 금지',
        '통제된 움직임에 집중',
        '전체 동작에서 코어 참여'
      ]
    },
    commonMistakes: {
      english: [
        'Using too much weight',
        'Poor shoulder posture',
        'Rushing through the movement',
        'Neglecting warm-up'
      ],
      korean: [
        '너무 무거운 중량 사용',
        '잘못된 어깨 자세',
        '동작을 서두르기',
        '워밍업 소홀'
      ]
    },
    alternatives: []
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
      gifUrl: './assets/exercise-gifs/deltoids/barbell-push-press.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/barbell-push-press.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/barbell-push-press.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/deltoids/barbell-shoulder-press.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/barbell-shoulder-press.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/barbell-shoulder-press.gif', // Using GIF as thumbnail,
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
    id: 'cable-front-raise',
    name: {
      english: 'Cable Front Raise',
      korean: '케이블 프론트 레이즈',
      romanization: 'keibeul peuronteu reijeu'
    },
    description: {
      english: 'A isolation shoulder exercise targeting 전면삼각근',
      korean: '전면삼각근을 대상으로 하는 어깨 고립 운동'
    },
    targetMuscles: {
      primary: ['전면삼각근'],
      secondary: ['코어'],
      stabilizers: ['코어']
    },
    equipment: ['케이블'],
    category: 'isolation',
    bodyParts: ['어깨'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Set up in proper starting position',
        'Perform the movement with controlled form',
        'Focus on shoulder muscle engagement',
        'Return to starting position with control'
      ],
      korean: [
        '적절한 시작 자세로 준비',
        '통제된 동작으로 운동 수행',
        '어깨 근육 참여에 집중',
        '통제하며 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '12-15회',
      beginner: '12-15회',
      intermediate: '10-12회',
      advanced: '8-10회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/deltoids/cable-front-raise.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/cable-front-raise.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/cable-front-raise.gif', // Using GIF as thumbnail,
    },
    tags: ['어깨', '고립운동', '초급', '케이블'],
    tips: {
      english: [
        'Maintain proper shoulder alignment',
        'Avoid using momentum',
        'Focus on controlled movement',
        'Keep core engaged throughout'
      ],
      korean: [
        '올바른 어깨 정렬 유지',
        '반동 사용 금지',
        '통제된 움직임에 집중',
        '전체 동작에서 코어 참여'
      ]
    },
    commonMistakes: {
      english: [
        'Using too much weight',
        'Poor shoulder posture',
        'Rushing through the movement',
        'Neglecting warm-up'
      ],
      korean: [
        '너무 무거운 중량 사용',
        '잘못된 어깨 자세',
        '동작을 서두르기',
        '워밍업 소홀'
      ]
    },
    alternatives: []
  },
{
    id: 'cable-kneeling-shoulder-press',
    name: {
      english: 'Cable Kneeling Shoulder Press',
      korean: '케이블 닐링 숄더 프레스',
      romanization: 'keibeul nilling syoldeo peuleseu'
    },
    description: {
      english: 'A compound shoulder exercise targeting 전면삼각근, 어깨',
      korean: '전면삼각근, 어깨을 대상으로 하는 어깨 복합 운동'
    },
    targetMuscles: {
      primary: ['전면삼각근', '어깨'],
      secondary: ['삼두근', '코어'],
      stabilizers: ['코어']
    },
    equipment: ['케이블'],
    category: 'compound',
    bodyParts: ['어깨', '팔'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Set up in proper starting position',
        'Perform the movement with controlled form',
        'Focus on shoulder muscle engagement',
        'Return to starting position with control'
      ],
      korean: [
        '적절한 시작 자세로 준비',
        '통제된 동작으로 운동 수행',
        '어깨 근육 참여에 집중',
        '통제하며 시작 자세로 돌아가기'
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
      beginner: '10-12회',
      intermediate: '8-10회',
      advanced: '6-8회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/deltoids/cable-kneeling-shoulder-press.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/cable-kneeling-shoulder-press.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/cable-kneeling-shoulder-press.gif', // Using GIF as thumbnail,
    },
    tags: ['어깨', '팔', '복합운동', '중급', '케이블'],
    tips: {
      english: [
        'Maintain proper shoulder alignment',
        'Avoid using momentum',
        'Focus on controlled movement',
        'Keep core engaged throughout'
      ],
      korean: [
        '올바른 어깨 정렬 유지',
        '반동 사용 금지',
        '통제된 움직임에 집중',
        '전체 동작에서 코어 참여'
      ]
    },
    commonMistakes: {
      english: [
        'Using too much weight',
        'Poor shoulder posture',
        'Rushing through the movement',
        'Neglecting warm-up'
      ],
      korean: [
        '너무 무거운 중량 사용',
        '잘못된 어깨 자세',
        '동작을 서두르기',
        '워밍업 소홀'
      ]
    },
    alternatives: []
  },
{
    id: 'cable-rear-delt-row',
    name: {
      english: 'Cable Rear Delt Row',
      korean: '케이블 후면 삼각근 로우',
      romanization: 'keibeul humyeon samgakgeun lou'
    },
    description: {
      english: 'An upper-body compound exercise primarily targeting the posterior deltoids using a cable machine, designed to build shoulder muscle size and definition',
      korean: '케이블 머신을 사용하여 주로 후면 삼각근을 목표로 하는 상체 복합 운동으로 어깨 근육 크기와 정의를 구축하도록 설계됨'
    },
    targetMuscles: {
      primary: ['후면 삼각근'],
      secondary: ['극하근', '소원근', '측면 삼각근', '중간 및 하부 승모근', '능형근'],
      stabilizers: ['상완이두근', '회전근개', '손가락 굴근', '손목 신근']
    },
    equipment: ['케이블 머신'],
    category: 'compound',
    bodyParts: ['어깨', '등'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Set cable machine at chest height',
        'Grab handles with overhand grip',
        'Step back to create tension in cables',
        'Keep elbows slightly bent',
        'Pull handles back by squeezing shoulder blades',
        'Focus on rear delt contraction',
        'Slowly return to starting position'
      ],
      korean: [
        '케이블 머신을 가슴 높이에 설정',
        '오버핸드 그립으로 핸들 잡기',
        '뒤로 물러나 케이블에 긴장 만들기',
        '팔꿈치를 약간 굽힌 상태 유지',
        '어깨뼈를 조이며 핸들을 뒤로 당기기',
        '후면 삼각근 수축에 집중',
        '천천히 시작 위치로 돌아가기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '12-15회',
      beginner: '10-12회',
      intermediate: '12-15회',
      advanced: '15-20회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/deltoids/cable-rear-delt-row.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/cable-rear-delt-row.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/cable-rear-delt-row.gif', // Using GIF as thumbnail,
    },
    tags: ['어깨', '케이블', '복합운동', '초급자', '후면 삼각근'],
    tips: {
      english: [
        'Focus on squeezing shoulder blades',
        'Keep elbows slightly bent',
        'Control the movement',
        'Maintain good posture'
      ],
      korean: [
        '어깨뼈 조이기에 집중',
        '팔꿈치를 약간 굽힌 상태 유지',
        '움직임 제어',
        '좋은 자세 유지'
      ]
    },
    commonMistakes: {
      english: [
        'Using too much weight',
        'Swinging the body',
        'Poor shoulder blade engagement',
        'Incorrect cable height'
      ],
      korean: [
        '너무 무거운 무게 사용',
        '몸을 흔들기',
        '잘못된 어깨뼈 활용',
        '부정확한 케이블 높이'
      ]
    },
    alternatives: ['bent-over-reverse-fly', 'face-pulls', 'reverse-pec-deck', 'band-pull-aparts']
  },
{
    id: 'dumbbell-bent-over-lateral-raise',
    name: {
      english: 'Dumbbell Bent Over Lateral Raise',
      korean: '덤벨 벤트오버 레터럴 레이즈',
      romanization: 'deombel bentobeo reteoreal reijeu'
    },
    description: {
      english: 'A isolation shoulder exercise targeting 후면삼각근, 어깨',
      korean: '후면삼각근, 어깨을 대상으로 하는 어깨 고립 운동'
    },
    targetMuscles: {
      primary: ['후면삼각근', '어깨'],
      secondary: ['승모근', '능형근'],
      stabilizers: ['코어']
    },
    equipment: ['덤벨'],
    category: 'isolation',
    bodyParts: ['어깨'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Set up in proper starting position',
        'Perform the movement with controlled form',
        'Focus on shoulder muscle engagement',
        'Return to starting position with control'
      ],
      korean: [
        '적절한 시작 자세로 준비',
        '통제된 동작으로 운동 수행',
        '어깨 근육 참여에 집중',
        '통제하며 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '12-15회',
      beginner: '12-15회',
      intermediate: '10-12회',
      advanced: '8-10회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/deltoids/dumbbell-bent-over-lateral-raise.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/dumbbell-bent-over-lateral-raise.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/dumbbell-bent-over-lateral-raise.gif', // Using GIF as thumbnail,
    },
    tags: ['어깨', '고립운동', '중급', '덤벨'],
    tips: {
      english: [
        'Maintain proper shoulder alignment',
        'Avoid using momentum',
        'Focus on controlled movement',
        'Keep core engaged throughout'
      ],
      korean: [
        '올바른 어깨 정렬 유지',
        '반동 사용 금지',
        '통제된 움직임에 집중',
        '전체 동작에서 코어 참여'
      ]
    },
    commonMistakes: {
      english: [
        'Using too much weight',
        'Poor shoulder posture',
        'Rushing through the movement',
        'Neglecting warm-up'
      ],
      korean: [
        '너무 무거운 중량 사용',
        '잘못된 어깨 자세',
        '동작을 서두르기',
        '워밍업 소홀'
      ]
    },
    alternatives: []
  },
{
    id: 'dumbbell-lateral-raise',
    name: {
      english: 'Dumbbell Lateral Raise',
      korean: '덤벨 레터럴 레이즈',
      romanization: 'deombel reteoreal reijeu'
    },
    description: {
      english: 'A isolation shoulder exercise targeting 측면삼각근, 어깨',
      korean: '측면삼각근, 어깨을 대상으로 하는 어깨 고립 운동'
    },
    targetMuscles: {
      primary: ['측면삼각근', '어깨'],
      secondary: ['승모근'],
      stabilizers: ['코어']
    },
    equipment: ['덤벨'],
    category: 'isolation',
    bodyParts: ['어깨'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Set up in proper starting position',
        'Perform the movement with controlled form',
        'Focus on shoulder muscle engagement',
        'Return to starting position with control'
      ],
      korean: [
        '적절한 시작 자세로 준비',
        '통제된 동작으로 운동 수행',
        '어깨 근육 참여에 집중',
        '통제하며 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '12-15회',
      beginner: '12-15회',
      intermediate: '10-12회',
      advanced: '8-10회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/deltoids/dumbbell-lateral-raise.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/dumbbell-lateral-raise.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/dumbbell-lateral-raise.gif', // Using GIF as thumbnail,
    },
    tags: ['어깨', '고립운동', '초급', '덤벨'],
    tips: {
      english: [
        'Maintain proper shoulder alignment',
        'Avoid using momentum',
        'Focus on controlled movement',
        'Keep core engaged throughout'
      ],
      korean: [
        '올바른 어깨 정렬 유지',
        '반동 사용 금지',
        '통제된 움직임에 집중',
        '전체 동작에서 코어 참여'
      ]
    },
    commonMistakes: {
      english: [
        'Using too much weight',
        'Poor shoulder posture',
        'Rushing through the movement',
        'Neglecting warm-up'
      ],
      korean: [
        '너무 무거운 중량 사용',
        '잘못된 어깨 자세',
        '동작을 서두르기',
        '워밍업 소홀'
      ]
    },
    alternatives: []
  },
{
    id: 'dumbbell-push-press',
    name: {
      english: 'Dumbbell Push Press',
      korean: '덤벨 푸시 프레스',
      romanization: 'deombeol pusi peuleseu'
    },
    description: {
      english: 'A full-body compound exercise that involves pressing dumbbells overhead using leg drive and upper body strength',
      korean: '다리 구동력과 상체 힘을 사용하여 덤벨을 머리 위로 누르는 전신 복합 운동'
    },
    targetMuscles: {
      primary: ['삼각근', '상완삼두근', '승모근', '대퇴사두근', '둔근'],
      secondary: ['햄스트링', '코어'],
      stabilizers: ['어깨 안정근', '척추기립근']
    },
    equipment: ['덤벨'],
    category: 'compound',
    bodyParts: ['어깨', '다리', '코어'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Start with dumbbells at shoulder height, palms facing each other',
        'Perform a slight dip/knee bend to generate momentum',
        'Explosively extend hips and knees while simultaneously pressing dumbbells overhead',
        'Fully extend arms overhead',
        'Lower dumbbells back to shoulder height and repeat'
      ],
      korean: [
        '어깨 높이에서 덤벨을 시작하고 손바닥이 서로 마주보게',
        '추진력을 만들기 위해 약간의 딥/무릎 굽힘 수행',
        '엉덩이와 무릎을 폭발적으로 펴면서 동시에 덤벨을 머리 위로 누르기',
        '팔을 머리 위로 완전히 펴기',
        '덤벨을 어깨 높이로 다시 내리고 반복'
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
      beginner: '6-8회',
      intermediate: '8-10회',
      advanced: '10-12회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/deltoids/dumbbell-push-press.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/dumbbell-push-press.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/dumbbell-push-press.gif', // Using GIF as thumbnail,
    },
    tags: ['어깨', '덤벨', '복합운동', '중급자', '폭발력'],
    tips: {
      english: [
        'Keep core tight',
        'Maintain neutral wrist position',
        'Generate most force from legs',
        'Perform warm-up exercises before attempting'
      ],
      korean: [
        '코어를 단단히 유지',
        '중립 손목 위치 유지',
        '다리에서 대부분의 힘 생성',
        '시도 전에 워밍업 운동 수행'
      ]
    },
    commonMistakes: {
      english: [
        'Placing dumbbells too far in front',
        'Arching lower back',
        'Skipping warm-up',
        'Hyperextending wrists'
      ],
      korean: [
        '덤벨을 너무 앞쪽에 위치시키기',
        '하부 허리 아치',
        '워밍업 건너뛰기',
        '손목 과신전'
      ]
    },
    alternatives: ['overhead-press', 'push-press', 'dumbbell-shoulder-press', 'arnold-press']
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
      gifUrl: './assets/exercise-gifs/deltoids/handstand-push-up.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/handstand-push-up.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/handstand-push-up.gif', // Using GIF as thumbnail,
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
    id: 'incline-leaning-dumbbell-lateral-raise',
    name: {
      english: 'Incline Leaning Dumbbell Lateral Raise',
      korean: '인클라인 리닝 덤벨 레터럴 레이즈',
      romanization: 'inkullain rining deombel reteoreal reijeu'
    },
    description: {
      english: 'A isolation shoulder exercise targeting 측면삼각근, 어깨',
      korean: '측면삼각근, 어깨을 대상으로 하는 어깨 고립 운동'
    },
    targetMuscles: {
      primary: ['측면삼각근', '어깨'],
      secondary: [],
      stabilizers: ['코어']
    },
    equipment: ['덤벨', '인클라인벤치'],
    category: 'isolation',
    bodyParts: ['어깨'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Set up in proper starting position',
        'Perform the movement with controlled form',
        'Focus on shoulder muscle engagement',
        'Return to starting position with control'
      ],
      korean: [
        '적절한 시작 자세로 준비',
        '통제된 동작으로 운동 수행',
        '어깨 근육 참여에 집중',
        '통제하며 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '12-15회',
      beginner: '12-15회',
      intermediate: '10-12회',
      advanced: '8-10회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/deltoids/incline-leaning-dumbbell-lateral-raise.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/incline-leaning-dumbbell-lateral-raise.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/incline-leaning-dumbbell-lateral-raise.gif', // Using GIF as thumbnail,
    },
    tags: ['어깨', '고립운동', '중급', '덤벨', '인클라인벤치'],
    tips: {
      english: [
        'Maintain proper shoulder alignment',
        'Avoid using momentum',
        'Focus on controlled movement',
        'Keep core engaged throughout'
      ],
      korean: [
        '올바른 어깨 정렬 유지',
        '반동 사용 금지',
        '통제된 움직임에 집중',
        '전체 동작에서 코어 참여'
      ]
    },
    commonMistakes: {
      english: [
        'Using too much weight',
        'Poor shoulder posture',
        'Rushing through the movement',
        'Neglecting warm-up'
      ],
      korean: [
        '너무 무거운 중량 사용',
        '잘못된 어깨 자세',
        '동작을 서두르기',
        '워밍업 소홀'
      ]
    },
    alternatives: []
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
      gifUrl: './assets/exercise-gifs/deltoids/landmine-press.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/landmine-press.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/landmine-press.gif', // Using GIF as thumbnail,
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
    id: 'leaning-single-arm-dumbbell-lateral-raise',
    name: {
      english: 'Leaning Single Arm Dumbbell Lateral Raise',
      korean: '리닝 원암 덤벨 레터럴 레이즈',
      romanization: 'rining wonam deombel reteoreal reijeu'
    },
    description: {
      english: 'A isolation shoulder exercise targeting 측면삼각근, 어깨',
      korean: '측면삼각근, 어깨을 대상으로 하는 어깨 고립 운동'
    },
    targetMuscles: {
      primary: ['측면삼각근', '어깨'],
      secondary: ['코어'],
      stabilizers: ['코어']
    },
    equipment: ['덤벨'],
    category: 'isolation',
    bodyParts: ['어깨'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Set up in proper starting position',
        'Perform the movement with controlled form',
        'Focus on shoulder muscle engagement',
        'Return to starting position with control'
      ],
      korean: [
        '적절한 시작 자세로 준비',
        '통제된 동작으로 운동 수행',
        '어깨 근육 참여에 집중',
        '통제하며 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '12-15회',
      beginner: '12-15회',
      intermediate: '10-12회',
      advanced: '8-10회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/deltoids/leaning-single-arm-dumbbell-lateral-raise.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/leaning-single-arm-dumbbell-lateral-raise.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/leaning-single-arm-dumbbell-lateral-raise.gif', // Using GIF as thumbnail,
    },
    tags: ['어깨', '고립운동', '중급', '덤벨'],
    tips: {
      english: [
        'Maintain proper shoulder alignment',
        'Avoid using momentum',
        'Focus on controlled movement',
        'Keep core engaged throughout'
      ],
      korean: [
        '올바른 어깨 정렬 유지',
        '반동 사용 금지',
        '통제된 움직임에 집중',
        '전체 동작에서 코어 참여'
      ]
    },
    commonMistakes: {
      english: [
        'Using too much weight',
        'Poor shoulder posture',
        'Rushing through the movement',
        'Neglecting warm-up'
      ],
      korean: [
        '너무 무거운 중량 사용',
        '잘못된 어깨 자세',
        '동작을 서두르기',
        '워밍업 소홀'
      ]
    },
    alternatives: []
  },
{
    id: 'machine-lateral-raise-2',
    name: {
      english: 'Machine Lateral Raise (Variation 2)',
      korean: '머신 레터럴 레이즈 2',
      romanization: 'meosin reteoreal reijeu i'
    },
    description: {
      english: 'A isolation shoulder exercise targeting 측면삼각근, 어깨',
      korean: '측면삼각근, 어깨을 대상으로 하는 어깨 고립 운동'
    },
    targetMuscles: {
      primary: ['측면삼각근', '어깨'],
      secondary: [],
      stabilizers: ['코어']
    },
    equipment: ['머신'],
    category: 'isolation',
    bodyParts: ['어깨'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Set up in proper starting position',
        'Perform the movement with controlled form',
        'Focus on shoulder muscle engagement',
        'Return to starting position with control'
      ],
      korean: [
        '적절한 시작 자세로 준비',
        '통제된 동작으로 운동 수행',
        '어깨 근육 참여에 집중',
        '통제하며 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '12-15회',
      beginner: '12-15회',
      intermediate: '10-12회',
      advanced: '8-10회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/deltoids/machine-lateral-raise-2.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/machine-lateral-raise-2.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/machine-lateral-raise-2.gif', // Using GIF as thumbnail,
    },
    tags: ['어깨', '고립운동', '초급', '머신'],
    tips: {
      english: [
        'Maintain proper shoulder alignment',
        'Avoid using momentum',
        'Focus on controlled movement',
        'Keep core engaged throughout'
      ],
      korean: [
        '올바른 어깨 정렬 유지',
        '반동 사용 금지',
        '통제된 움직임에 집중',
        '전체 동작에서 코어 참여'
      ]
    },
    commonMistakes: {
      english: [
        'Using too much weight',
        'Poor shoulder posture',
        'Rushing through the movement',
        'Neglecting warm-up'
      ],
      korean: [
        '너무 무거운 중량 사용',
        '잘못된 어깨 자세',
        '동작을 서두르기',
        '워밍업 소홀'
      ]
    },
    alternatives: []
  },
{
    id: 'machine-lateral-raise',
    name: {
      english: 'Machine Lateral Raise',
      korean: '머신 레터럴 레이즈',
      romanization: 'meosin reteoreal reijeu'
    },
    description: {
      english: 'A isolation shoulder exercise targeting 측면삼각근, 어깨',
      korean: '측면삼각근, 어깨을 대상으로 하는 어깨 고립 운동'
    },
    targetMuscles: {
      primary: ['측면삼각근', '어깨'],
      secondary: [],
      stabilizers: ['코어']
    },
    equipment: ['머신'],
    category: 'isolation',
    bodyParts: ['어깨'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Set up in proper starting position',
        'Perform the movement with controlled form',
        'Focus on shoulder muscle engagement',
        'Return to starting position with control'
      ],
      korean: [
        '적절한 시작 자세로 준비',
        '통제된 동작으로 운동 수행',
        '어깨 근육 참여에 집중',
        '통제하며 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '12-15회',
      beginner: '12-15회',
      intermediate: '10-12회',
      advanced: '8-10회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/deltoids/machine-lateral-raise.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/machine-lateral-raise.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/machine-lateral-raise.gif', // Using GIF as thumbnail,
    },
    tags: ['어깨', '고립운동', '초급', '머신'],
    tips: {
      english: [
        'Maintain proper shoulder alignment',
        'Avoid using momentum',
        'Focus on controlled movement',
        'Keep core engaged throughout'
      ],
      korean: [
        '올바른 어깨 정렬 유지',
        '반동 사용 금지',
        '통제된 움직임에 집중',
        '전체 동작에서 코어 참여'
      ]
    },
    commonMistakes: {
      english: [
        'Using too much weight',
        'Poor shoulder posture',
        'Rushing through the movement',
        'Neglecting warm-up'
      ],
      korean: [
        '너무 무거운 중량 사용',
        '잘못된 어깨 자세',
        '동작을 서두르기',
        '워밍업 소홀'
      ]
    },
    alternatives: []
  },
{
    id: 'machine-rear-delt-fly',
    name: {
      english: 'Machine Rear Delt Fly',
      korean: '머신 리어 델트 플라이',
      romanization: 'meosin rieo delteu peullai'
    },
    description: {
      english: 'A isolation shoulder exercise targeting 후면삼각근',
      korean: '후면삼각근을 대상으로 하는 어깨 고립 운동'
    },
    targetMuscles: {
      primary: ['후면삼각근'],
      secondary: ['능형근', '승모근'],
      stabilizers: ['코어']
    },
    equipment: ['머신'],
    category: 'isolation',
    bodyParts: ['어깨'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Set up in proper starting position',
        'Perform the movement with controlled form',
        'Focus on shoulder muscle engagement',
        'Return to starting position with control'
      ],
      korean: [
        '적절한 시작 자세로 준비',
        '통제된 동작으로 운동 수행',
        '어깨 근육 참여에 집중',
        '통제하며 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '12-15회',
      beginner: '12-15회',
      intermediate: '10-12회',
      advanced: '8-10회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/deltoids/machine-rear-delt-fly.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/machine-rear-delt-fly.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/machine-rear-delt-fly.gif', // Using GIF as thumbnail,
    },
    tags: ['어깨', '고립운동', '초급', '머신'],
    tips: {
      english: [
        'Maintain proper shoulder alignment',
        'Avoid using momentum',
        'Focus on controlled movement',
        'Keep core engaged throughout'
      ],
      korean: [
        '올바른 어깨 정렬 유지',
        '반동 사용 금지',
        '통제된 움직임에 집중',
        '전체 동작에서 코어 참여'
      ]
    },
    commonMistakes: {
      english: [
        'Using too much weight',
        'Poor shoulder posture',
        'Rushing through the movement',
        'Neglecting warm-up'
      ],
      korean: [
        '너무 무거운 중량 사용',
        '잘못된 어깨 자세',
        '동작을 서두르기',
        '워밍업 소홀'
      ]
    },
    alternatives: []
  },
{
    id: 'machine-shoulder-press-2',
    name: {
      english: 'Machine Shoulder Press (Variation 2)',
      korean: '머신 숄더 프레스 2',
      romanization: 'meosin syoldeo peuleseu i'
    },
    description: {
      english: 'A compound shoulder exercise targeting 전면삼각근, 어깨',
      korean: '전면삼각근, 어깨을 대상으로 하는 어깨 복합 운동'
    },
    targetMuscles: {
      primary: ['전면삼각근', '어깨'],
      secondary: ['삼두근', '승모근'],
      stabilizers: ['코어']
    },
    equipment: ['머신'],
    category: 'compound',
    bodyParts: ['어깨', '팔'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Set up in proper starting position',
        'Perform the movement with controlled form',
        'Focus on shoulder muscle engagement',
        'Return to starting position with control'
      ],
      korean: [
        '적절한 시작 자세로 준비',
        '통제된 동작으로 운동 수행',
        '어깨 근육 참여에 집중',
        '통제하며 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '8-12회',
      beginner: '10-12회',
      intermediate: '8-10회',
      advanced: '6-8회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/deltoids/machine-shoulder-press-2.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/machine-shoulder-press-2.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/machine-shoulder-press-2.gif', // Using GIF as thumbnail,
    },
    tags: ['어깨', '팔', '복합운동', '초급', '머신'],
    tips: {
      english: [
        'Maintain proper shoulder alignment',
        'Avoid using momentum',
        'Focus on controlled movement',
        'Keep core engaged throughout'
      ],
      korean: [
        '올바른 어깨 정렬 유지',
        '반동 사용 금지',
        '통제된 움직임에 집중',
        '전체 동작에서 코어 참여'
      ]
    },
    commonMistakes: {
      english: [
        'Using too much weight',
        'Poor shoulder posture',
        'Rushing through the movement',
        'Neglecting warm-up'
      ],
      korean: [
        '너무 무거운 중량 사용',
        '잘못된 어깨 자세',
        '동작을 서두르기',
        '워밍업 소홀'
      ]
    },
    alternatives: []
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
      gifUrl: './assets/exercise-gifs/deltoids/machine-shoulder-press.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/machine-shoulder-press.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/machine-shoulder-press.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/deltoids/military_press.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/military_press.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/military_press.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/deltoids/military-press.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/military-press.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/military-press.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/deltoids/pike-push-up.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/pike-push-up.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/pike-push-up.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/deltoids/pike-push-up.gif'},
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
    id: 'plate-front-raise',
    name: {
      english: 'Plate Front Raise',
      korean: '플레이트 프론트 레이즈',
      romanization: 'peulleiteu peuronteu reijeu'
    },
    description: {
      english: 'A isolation shoulder exercise targeting 전면삼각근',
      korean: '전면삼각근을 대상으로 하는 어깨 고립 운동'
    },
    targetMuscles: {
      primary: ['전면삼각근'],
      secondary: ['코어'],
      stabilizers: ['코어']
    },
    equipment: ['플레이트'],
    category: 'isolation',
    bodyParts: ['어깨'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Set up in proper starting position',
        'Perform the movement with controlled form',
        'Focus on shoulder muscle engagement',
        'Return to starting position with control'
      ],
      korean: [
        '적절한 시작 자세로 준비',
        '통제된 동작으로 운동 수행',
        '어깨 근육 참여에 집중',
        '통제하며 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '12-15회',
      beginner: '12-15회',
      intermediate: '10-12회',
      advanced: '8-10회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/deltoids/plate-front-raise.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/plate-front-raise.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/plate-front-raise.gif', // Using GIF as thumbnail,
    },
    tags: ['어깨', '고립운동', '초급', '플레이트'],
    tips: {
      english: [
        'Maintain proper shoulder alignment',
        'Avoid using momentum',
        'Focus on controlled movement',
        'Keep core engaged throughout'
      ],
      korean: [
        '올바른 어깨 정렬 유지',
        '반동 사용 금지',
        '통제된 움직임에 집중',
        '전체 동작에서 코어 참여'
      ]
    },
    commonMistakes: {
      english: [
        'Using too much weight',
        'Poor shoulder posture',
        'Rushing through the movement',
        'Neglecting warm-up'
      ],
      korean: [
        '너무 무거운 중량 사용',
        '잘못된 어깨 자세',
        '동작을 서두르기',
        '워밍업 소홀'
      ]
    },
    alternatives: []
  },
{
    id: 'prone-y-raises',
    name: {
      english: 'Prone Y Raises',
      korean: '프론 레이즈',
      romanization: 'peulon Y reijeu'
    },
    description: {
      english: 'A low-impact exercise targeting upper back muscles, performed by lying face down and raising arms in a "Y" shape',
      korean: '엎드려 누워 팔을 "Y" 모양으로 들어올려 상부 등근육을 목표로 하는 저충격 운동'
    },
    targetMuscles: {
      primary: ['상부 승모근', '하부 승모근', '후면 삼각근'],
      secondary: ['견갑거근', '전거근', '중간 삼각근', '회전근개', '대원근', '능형근 대근', '극상근'],
      stabilizers: ['코어', '척추기립근']
    },
    equipment: ['맨몸', '선택적: 가벼운 덤벨'],
    category: 'isolation',
    bodyParts: ['어깨', '등'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Lie flat on stomach with legs straightened',
        'Extend arms out at 45-degree angles, forming a "Y" shape',
        'Pull shoulder blades together',
        'Raise arms off the floor while maintaining "Y" position',
        'Slowly lower arms back to starting position'
      ],
      korean: [
        '다리를 펴고 배를 대고 평평하게 누우기',
        '팔을 45도 각도로 펴서 "Y" 모양 만들기',
        '어깨뼈를 함께 당기기',
        '"Y" 자세를 유지하며 팔을 바닥에서 들어올리기',
        '천천히 팔을 시작 위치로 다시 내리기'
      ]
    },
    sets: {
      recommended: '3세트',
      beginner: '2-3세트',
      intermediate: '3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '12-15회',
      beginner: '8-12회',
      intermediate: '12-15회',
      advanced: '15-20회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/deltoids/prone-y-raises.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/prone-y-raises.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/prone-y-raises.gif', // Using GIF as thumbnail,
    },
    tags: ['어깨', '등', '맨몸', '고립운동', '초급자', '자세 교정'],
    tips: {
      english: [
        'Perform each repetition over 2-3 seconds',
        'Imagine pinching a small ball behind the back to retract shoulder blades',
        'Keep lower back and pelvis in neutral position',
        'Focus on quality over quantity'
      ],
      korean: [
        '각 반복을 2-3초에 걸쳐 수행',
        '어깨뼈 수축을 위해 등 뒤에서 작은 공을 집는다고 상상',
        '하부 허리와 골반을 중립 위치에 유지',
        '양보다 질에 집중'
      ]
    },
    commonMistakes: {
      english: [
        'Insufficient range of motion',
        'Performing exercise too quickly',
        'Arching lower back',
        'Failing to retract shoulder blades'
      ],
      korean: [
        '불충분한 가동 범위',
        '운동을 너무 빠르게 수행',
        '하부 허리 아치하기',
        '어깨뼈 수축 실패'
      ]
    },
    alternatives: ['reverse-fly', 'face-pulls', 'band-pull-aparts', 'rear-delt-fly']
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
      gifUrl: './assets/exercise-gifs/deltoids/seated-barbell-shoulder-press.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/seated-barbell-shoulder-press.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/seated-barbell-shoulder-press.gif', // Using GIF as thumbnail,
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
    id: 'seated-dumbbell-front-raise',
    name: {
      english: 'Seated Dumbbell Front Raise',
      korean: '시티드 덤벨 프론트 레이즈',
      romanization: 'sitideu deombel peuronteu reijeu'
    },
    description: {
      english: 'A isolation shoulder exercise targeting 전면삼각근',
      korean: '전면삼각근을 대상으로 하는 어깨 고립 운동'
    },
    targetMuscles: {
      primary: ['전면삼각근'],
      secondary: [],
      stabilizers: ['코어']
    },
    equipment: ['덤벨', '벤치'],
    category: 'isolation',
    bodyParts: ['어깨'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Set up in proper starting position',
        'Perform the movement with controlled form',
        'Focus on shoulder muscle engagement',
        'Return to starting position with control'
      ],
      korean: [
        '적절한 시작 자세로 준비',
        '통제된 동작으로 운동 수행',
        '어깨 근육 참여에 집중',
        '통제하며 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '12-15회',
      beginner: '12-15회',
      intermediate: '10-12회',
      advanced: '8-10회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/deltoids/seated-dumbbell-front-raise.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/seated-dumbbell-front-raise.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/seated-dumbbell-front-raise.gif', // Using GIF as thumbnail,
    },
    tags: ['어깨', '고립운동', '초급', '덤벨', '벤치'],
    tips: {
      english: [
        'Maintain proper shoulder alignment',
        'Avoid using momentum',
        'Focus on controlled movement',
        'Keep core engaged throughout'
      ],
      korean: [
        '올바른 어깨 정렬 유지',
        '반동 사용 금지',
        '통제된 움직임에 집중',
        '전체 동작에서 코어 참여'
      ]
    },
    commonMistakes: {
      english: [
        'Using too much weight',
        'Poor shoulder posture',
        'Rushing through the movement',
        'Neglecting warm-up'
      ],
      korean: [
        '너무 무거운 중량 사용',
        '잘못된 어깨 자세',
        '동작을 서두르기',
        '워밍업 소홀'
      ]
    },
    alternatives: []
  },
{
    id: 'seated-dumbbell-lateral-raise',
    name: {
      english: 'Seated Dumbbell Lateral Raise',
      korean: '시티드 덤벨 레터럴 레이즈',
      romanization: 'sitideu deombel reteoreal reijeu'
    },
    description: {
      english: 'A isolation shoulder exercise targeting 측면삼각근, 어깨',
      korean: '측면삼각근, 어깨을 대상으로 하는 어깨 고립 운동'
    },
    targetMuscles: {
      primary: ['측면삼각근', '어깨'],
      secondary: [],
      stabilizers: ['코어']
    },
    equipment: ['덤벨', '벤치'],
    category: 'isolation',
    bodyParts: ['어깨'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Set up in proper starting position',
        'Perform the movement with controlled form',
        'Focus on shoulder muscle engagement',
        'Return to starting position with control'
      ],
      korean: [
        '적절한 시작 자세로 준비',
        '통제된 동작으로 운동 수행',
        '어깨 근육 참여에 집중',
        '통제하며 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '12-15회',
      beginner: '12-15회',
      intermediate: '10-12회',
      advanced: '8-10회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/deltoids/seated-dumbbell-lateral-raise.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/seated-dumbbell-lateral-raise.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/seated-dumbbell-lateral-raise.gif', // Using GIF as thumbnail,
    },
    tags: ['어깨', '고립운동', '초급', '덤벨', '벤치'],
    tips: {
      english: [
        'Maintain proper shoulder alignment',
        'Avoid using momentum',
        'Focus on controlled movement',
        'Keep core engaged throughout'
      ],
      korean: [
        '올바른 어깨 정렬 유지',
        '반동 사용 금지',
        '통제된 움직임에 집중',
        '전체 동작에서 코어 참여'
      ]
    },
    commonMistakes: {
      english: [
        'Using too much weight',
        'Poor shoulder posture',
        'Rushing through the movement',
        'Neglecting warm-up'
      ],
      korean: [
        '너무 무거운 중량 사용',
        '잘못된 어깨 자세',
        '동작을 서두르기',
        '워밍업 소홀'
      ]
    },
    alternatives: []
  },
{
    id: 'seated-dumbbell-shoulder-press',
    name: {
      english: 'Seated Dumbbell Shoulder Press',
      korean: '시티드 덤벨 숄더 프레스',
      romanization: 'sitideu deombel syoldeo peuleseu'
    },
    description: {
      english: 'A compound shoulder exercise targeting 전면삼각근, 어깨',
      korean: '전면삼각근, 어깨을 대상으로 하는 어깨 복합 운동'
    },
    targetMuscles: {
      primary: ['전면삼각근', '어깨'],
      secondary: ['삼두근', '승모근'],
      stabilizers: ['코어']
    },
    equipment: ['덤벨', '벤치'],
    category: 'compound',
    bodyParts: ['어깨', '팔'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Set up in proper starting position',
        'Perform the movement with controlled form',
        'Focus on shoulder muscle engagement',
        'Return to starting position with control'
      ],
      korean: [
        '적절한 시작 자세로 준비',
        '통제된 동작으로 운동 수행',
        '어깨 근육 참여에 집중',
        '통제하며 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '8-12회',
      beginner: '10-12회',
      intermediate: '8-10회',
      advanced: '6-8회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/deltoids/seated-dumbbell-shoulder-press.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/seated-dumbbell-shoulder-press.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/seated-dumbbell-shoulder-press.gif', // Using GIF as thumbnail,
    },
    tags: ['어깨', '팔', '복합운동', '초급', '덤벨', '벤치'],
    tips: {
      english: [
        'Maintain proper shoulder alignment',
        'Avoid using momentum',
        'Focus on controlled movement',
        'Keep core engaged throughout'
      ],
      korean: [
        '올바른 어깨 정렬 유지',
        '반동 사용 금지',
        '통제된 움직임에 집중',
        '전체 동작에서 코어 참여'
      ]
    },
    commonMistakes: {
      english: [
        'Using too much weight',
        'Poor shoulder posture',
        'Rushing through the movement',
        'Neglecting warm-up'
      ],
      korean: [
        '너무 무거운 중량 사용',
        '잘못된 어깨 자세',
        '동작을 서두르기',
        '워밍업 소홀'
      ]
    },
    alternatives: []
  },
{
    id: 'seated-ez-bar-front-raise',
    name: {
      english: 'Seated EZ Bar Front Raise',
      korean: '시티드 이지바 프론트 레이즈',
      romanization: 'sitideu ijiba peuronteu reijeu'
    },
    description: {
      english: 'A isolation shoulder exercise targeting 전면삼각근',
      korean: '전면삼각근을 대상으로 하는 어깨 고립 운동'
    },
    targetMuscles: {
      primary: ['전면삼각근'],
      secondary: [],
      stabilizers: ['코어']
    },
    equipment: ['EZ바', '벤치'],
    category: 'isolation',
    bodyParts: ['어깨'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Set up in proper starting position',
        'Perform the movement with controlled form',
        'Focus on shoulder muscle engagement',
        'Return to starting position with control'
      ],
      korean: [
        '적절한 시작 자세로 준비',
        '통제된 동작으로 운동 수행',
        '어깨 근육 참여에 집중',
        '통제하며 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '12-15회',
      beginner: '12-15회',
      intermediate: '10-12회',
      advanced: '8-10회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/deltoids/seated-ez-bar-front-raise.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/seated-ez-bar-front-raise.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/seated-ez-bar-front-raise.gif', // Using GIF as thumbnail,
    },
    tags: ['어깨', '고립운동', '중급', 'EZ바', '벤치'],
    tips: {
      english: [
        'Maintain proper shoulder alignment',
        'Avoid using momentum',
        'Focus on controlled movement',
        'Keep core engaged throughout'
      ],
      korean: [
        '올바른 어깨 정렬 유지',
        '반동 사용 금지',
        '통제된 움직임에 집중',
        '전체 동작에서 코어 참여'
      ]
    },
    commonMistakes: {
      english: [
        'Using too much weight',
        'Poor shoulder posture',
        'Rushing through the movement',
        'Neglecting warm-up'
      ],
      korean: [
        '너무 무거운 중량 사용',
        '잘못된 어깨 자세',
        '동작을 서두르기',
        '워밍업 소홀'
      ]
    },
    alternatives: []
  },
{
    id: 'seated-smith-shoulder-press',
    name: {
      english: 'Seated Smith Shoulder Press',
      korean: '시티드 스미스 숄더 프레스',
      romanization: 'sitideu seumssi syoldeo peuleseu'
    },
    description: {
      english: 'A compound shoulder exercise targeting 전면삼각근, 어깨',
      korean: '전면삼각근, 어깨을 대상으로 하는 어깨 복합 운동'
    },
    targetMuscles: {
      primary: ['전면삼각근', '어깨'],
      secondary: ['삼두근', '승모근'],
      stabilizers: ['코어']
    },
    equipment: ['스미스머신', '벤치'],
    category: 'compound',
    bodyParts: ['어깨', '팔'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Set up in proper starting position',
        'Perform the movement with controlled form',
        'Focus on shoulder muscle engagement',
        'Return to starting position with control'
      ],
      korean: [
        '적절한 시작 자세로 준비',
        '통제된 동작으로 운동 수행',
        '어깨 근육 참여에 집중',
        '통제하며 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '8-12회',
      beginner: '10-12회',
      intermediate: '8-10회',
      advanced: '6-8회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/deltoids/seated-smith-shoulder-press.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/seated-smith-shoulder-press.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/seated-smith-shoulder-press.gif', // Using GIF as thumbnail,
    },
    tags: ['어깨', '팔', '복합운동', '초급', '스미스머신', '벤치'],
    tips: {
      english: [
        'Maintain proper shoulder alignment',
        'Avoid using momentum',
        'Focus on controlled movement',
        'Keep core engaged throughout'
      ],
      korean: [
        '올바른 어깨 정렬 유지',
        '반동 사용 금지',
        '통제된 움직임에 집중',
        '전체 동작에서 코어 참여'
      ]
    },
    commonMistakes: {
      english: [
        'Using too much weight',
        'Poor shoulder posture',
        'Rushing through the movement',
        'Neglecting warm-up'
      ],
      korean: [
        '너무 무거운 중량 사용',
        '잘못된 어깨 자세',
        '동작을 서두르기',
        '워밍업 소홀'
      ]
    },
    alternatives: []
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
      gifUrl: './assets/exercise-gifs/deltoids/shoulder-push-up.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/shoulder-push-up.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/shoulder-push-up.gif', // Using GIF as thumbnail,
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
    id: 'single-arm-cable-lateral-raise',
    name: {
      english: 'Single Arm Cable Lateral Raise',
      korean: '원암 케이블 레터럴 레이즈',
      romanization: 'wonam keibeul reteoreal reijeu'
    },
    description: {
      english: 'A isolation shoulder exercise targeting 측면삼각근, 어깨',
      korean: '측면삼각근, 어깨을 대상으로 하는 어깨 고립 운동'
    },
    targetMuscles: {
      primary: ['측면삼각근', '어깨'],
      secondary: ['코어'],
      stabilizers: ['코어']
    },
    equipment: ['케이블'],
    category: 'isolation',
    bodyParts: ['어깨'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Set up in proper starting position',
        'Perform the movement with controlled form',
        'Focus on shoulder muscle engagement',
        'Return to starting position with control'
      ],
      korean: [
        '적절한 시작 자세로 준비',
        '통제된 동작으로 운동 수행',
        '어깨 근육 참여에 집중',
        '통제하며 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '12-15회',
      beginner: '12-15회',
      intermediate: '10-12회',
      advanced: '8-10회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/deltoids/single-arm-cable-lateral-raise.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/single-arm-cable-lateral-raise.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/single-arm-cable-lateral-raise.gif', // Using GIF as thumbnail,
    },
    tags: ['어깨', '고립운동', '중급', '케이블'],
    tips: {
      english: [
        'Maintain proper shoulder alignment',
        'Avoid using momentum',
        'Focus on controlled movement',
        'Keep core engaged throughout'
      ],
      korean: [
        '올바른 어깨 정렬 유지',
        '반동 사용 금지',
        '통제된 움직임에 집중',
        '전체 동작에서 코어 참여'
      ]
    },
    commonMistakes: {
      english: [
        'Using too much weight',
        'Poor shoulder posture',
        'Rushing through the movement',
        'Neglecting warm-up'
      ],
      korean: [
        '너무 무거운 중량 사용',
        '잘못된 어깨 자세',
        '동작을 서두르기',
        '워밍업 소홀'
      ]
    },
    alternatives: []
  },
{
    id: 'single-arm-cable-lateral-raises',
    name: {
      english: 'Single Arm Cable Lateral Raises',
      korean: '케이블 원암 레터럴 레이즈',
      romanization: 'keibeul wonam reteorel reijeu'
    },
    description: {
      english: 'An isolation exercise targeting the medial deltoid muscles, performed using a cable machine to provide constant tension throughout the movement',
      korean: '중간 삼각근을 목표로 하는 고립 운동으로 케이블 머신을 사용하여 운동 전반에 걸쳐 지속적인 장력을 제공함'
    },
    targetMuscles: {
      primary: ['중간 삼각근'],
      secondary: ['전면 삼각근'],
      stabilizers: ['코어', '어깨 안정근']
    },
    equipment: ['케이블 머신', 'D-핸들 또는 손목 랩 어태치먼트'],
    category: 'isolation',
    bodyParts: ['어깨'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Adjust pulley to lowest setting',
        'Attach single-grip handle',
        'Stand sideways to cable machine',
        'Grip handle at front of hip/quad',
        'Raise arm straight out to side',
        'Lift until arm is just shy of shoulder height',
        'Slowly lower back to starting position'
      ],
      korean: [
        '풀리를 가장 낮은 설정으로 조정',
        '단일 그립 핸들 부착',
        '케이블 머신 옆으로 서기',
        '엉덩이/대퇴부 앞에서 핸들 잡기',
        '팔을 옆으로 곧게 들어올리기',
        '팔이 어깨 높이에 거의 닿을 때까지 들기',
        '천천히 시작 위치로 다시 내리기'
      ]
    },
    sets: {
      recommended: '3세트',
      beginner: '2-3세트',
      intermediate: '3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '12-15회',
      beginner: '10-12회',
      intermediate: '12-15회',
      advanced: '15-20회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/deltoids/single-arm-cable-lateral-raises.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/single-arm-cable-lateral-raises.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/single-arm-cable-lateral-raises.gif', // Using GIF as thumbnail,
    },
    tags: ['어깨', '케이블', '고립운동', '초급자', '삼각근'],
    tips: {
      english: [
        'Perform with slow, controlled movement',
        'Keep elbow slightly bent',
        'Maintain upright torso',
        'Face forward throughout exercise',
        'Use mirror to check form'
      ],
      korean: [
        '천천히 제어된 움직임으로 수행',
        '팔꿈치를 약간 굽힌 상태 유지',
        '똑바른 상체 유지',
        '운동 전반에 걸쳐 앞을 향하기',
        '폼 확인을 위해 거울 사용'
      ]
    },
    commonMistakes: {
      english: [
        'Insufficient range of motion',
        'Raising arm too high',
        'Jutting head forward',
        'Fully locking out elbows',
        'Moving too quickly',
        'Bending torso'
      ],
      korean: [
        '불충분한 가동 범위',
        '팔을 너무 높이 들기',
        '머리를 앞으로 내밀기',
        '팔꿈치를 완전히 잠그기',
        '너무 빠르게 움직이기',
        '상체 굽히기'
      ]
    },
    alternatives: ['dumbbell-lateral-raises', 'cable-lateral-raises', 'machine-lateral-raises', 'resistance-band-lateral-raises']
  },
{
    id: 'dumbbell-close-grip-press',
    name: {
      english: 'Dumbbell Close Grip Press',
      korean: '덤벨 클로즈 그립 프레스',
      romanization: 'deombeol keullojeu geurib peuleseu'
    },
    description: {
      english: 'A compound resistance exercise that provides a more focused activation of the triceps brachii muscle with an emphasis on inner chest muscles',
      korean: '상완삼두근의 더 집중적인 활성화를 제공하고 내측 흉근에 중점을 두는 복합 저항 운동'
    },
    targetMuscles: {
      primary: ['흉근 (내측)', '상완삼두근'],
      secondary: ['전면 삼각근', '회전근개'],
      stabilizers: ['코어', '어깨 안정근']
    },
    equipment: ['덤벨', '평 벤치'],
    category: 'compound',
    bodyParts: ['가슴', '팔'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Lie on a flat bench with dumbbells',
        'Hold dumbbells close together near chest',
        'Press dumbbells upward until elbows are fully extended',
        'Hold briefly at top of movement',
        'Slowly lower dumbbells back to chest',
        'Keep dumbbells in contact throughout movement'
      ],
      korean: [
        '덤벨을 들고 평 벤치에 누우기',
        '가슴 근처에서 덤벨을 가깝게 잡기',
        '팔꿈치가 완전히 펴질 때까지 덤벨을 위로 밀기',
        '운동의 정점에서 잠시 유지',
        '천천히 덤벨을 가슴으로 다시 내리기',
        '운동 전반에 걸쳐 덤벨 접촉 유지'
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
      intermediate: '10-12회',
      advanced: '12-15회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/deltoids/single-arm-dumbbell-shoulder-press.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/single-arm-dumbbell-shoulder-press.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/single-arm-dumbbell-shoulder-press.gif', // Using GIF as thumbnail,
    },
    tags: ['가슴', '덤벨', '복합운동', '중급자', '상완삼두근'],
    tips: {
      english: [
        'Squeeze the weights together',
        'Maintain dumbbells in contact during entire exercise',
        'Focus on chest muscle contraction',
        'Can use lighter weights due to increased muscle activation'
      ],
      korean: [
        '웨이트들을 함께 압착하기',
        '전체 운동 동안 덤벨 접촉 유지',
        '흉근 수축에 집중',
        '증가된 근육 활성화로 인해 더 가벼운 무게 사용 가능'
      ]
    },
    commonMistakes: {
      english: [
        'Losing dumbbell contact',
        'Using too heavy weights',
        'Poor elbow control',
        'Excessive arch in back'
      ],
      korean: [
        '덤벨 접촉 잃기',
        '너무 무거운 무게 사용',
        '잘못된 팔꿈치 제어',
        '등의 과도한 아치'
      ]
    },
    alternatives: ['diamond-push-ups', 'close-grip-bench-press', 'tricep-dips', 'overhead-tricep-extension']
  },
{
    id: 'smith-behind-neck-shoulder-press',
    name: {
      english: 'Smith Behind Neck Shoulder Press',
      korean: '스미스 비하인드 넥 숄더 프레스',
      romanization: 'seumssi bihaindeu nek syoldeo peuleseu'
    },
    description: {
      english: 'A compound shoulder exercise targeting 전면삼각근, 어깨',
      korean: '전면삼각근, 어깨을 대상으로 하는 어깨 복합 운동'
    },
    targetMuscles: {
      primary: ['전면삼각근', '어깨'],
      secondary: ['삼두근', '승모근'],
      stabilizers: ['코어']
    },
    equipment: ['스미스머신'],
    category: 'compound',
    bodyParts: ['어깨', '팔'],
    difficulty: 'advanced',
    instructions: {
      english: [
        'Set up in proper starting position',
        'Perform the movement with controlled form',
        'Focus on shoulder muscle engagement',
        'Return to starting position with control'
      ],
      korean: [
        '적절한 시작 자세로 준비',
        '통제된 동작으로 운동 수행',
        '어깨 근육 참여에 집중',
        '통제하며 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '4세트',
      beginner: '2-3세트',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '8-12회',
      beginner: '10-12회',
      intermediate: '8-10회',
      advanced: '6-8회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/deltoids/smith-behind-neck-shoulder-press.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/smith-behind-neck-shoulder-press.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/smith-behind-neck-shoulder-press.gif', // Using GIF as thumbnail,
    },
    tags: ['어깨', '팔', '복합운동', '고급', '스미스머신'],
    tips: {
      english: [
        'Maintain proper shoulder alignment',
        'Avoid using momentum',
        'Focus on controlled movement',
        'Keep core engaged throughout'
      ],
      korean: [
        '올바른 어깨 정렬 유지',
        '반동 사용 금지',
        '통제된 움직임에 집중',
        '전체 동작에서 코어 참여'
      ]
    },
    commonMistakes: {
      english: [
        'Using too much weight',
        'Poor shoulder posture',
        'Rushing through the movement',
        'Neglecting warm-up'
      ],
      korean: [
        '너무 무거운 중량 사용',
        '잘못된 어깨 자세',
        '동작을 서두르기',
        '워밍업 소홀'
      ]
    },
    alternatives: []
  },
{
    id: 'standing-smith-shoulder-press',
    name: {
      english: 'Standing Smith Shoulder Press',
      korean: '스탠딩 스미스 숄더 프레스',
      romanization: 'seutaending seumssi syoldeo peuleseu'
    },
    description: {
      english: 'A compound shoulder exercise targeting 전면삼각근, 어깨',
      korean: '전면삼각근, 어깨을 대상으로 하는 어깨 복합 운동'
    },
    targetMuscles: {
      primary: ['전면삼각근', '어깨'],
      secondary: ['삼두근', '승모근', '코어'],
      stabilizers: ['코어']
    },
    equipment: ['스미스머신'],
    category: 'compound',
    bodyParts: ['어깨', '팔'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Set up in proper starting position',
        'Perform the movement with controlled form',
        'Focus on shoulder muscle engagement',
        'Return to starting position with control'
      ],
      korean: [
        '적절한 시작 자세로 준비',
        '통제된 동작으로 운동 수행',
        '어깨 근육 참여에 집중',
        '통제하며 시작 자세로 돌아가기'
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
      beginner: '10-12회',
      intermediate: '8-10회',
      advanced: '6-8회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/deltoids/standing-smith-shoulder-press.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/standing-smith-shoulder-press.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/standing-smith-shoulder-press.gif', // Using GIF as thumbnail,
    },
    tags: ['어깨', '팔', '복합운동', '중급', '스미스머신'],
    tips: {
      english: [
        'Maintain proper shoulder alignment',
        'Avoid using momentum',
        'Focus on controlled movement',
        'Keep core engaged throughout'
      ],
      korean: [
        '올바른 어깨 정렬 유지',
        '반동 사용 금지',
        '통제된 움직임에 집중',
        '전체 동작에서 코어 참여'
      ]
    },
    commonMistakes: {
      english: [
        'Using too much weight',
        'Poor shoulder posture',
        'Rushing through the movement',
        'Neglecting warm-up'
      ],
      korean: [
        '너무 무거운 중량 사용',
        '잘못된 어깨 자세',
        '동작을 서두르기',
        '워밍업 소홀'
      ]
    },
    alternatives: []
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
      gifUrl: './assets/exercise-gifs/forearms/barbell-reverse-wrist-curl.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/forearms/barbell-reverse-wrist-curl.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/forearms/barbell-reverse-wrist-curl.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/forearms/barbell-wrist-curl.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/forearms/barbell-wrist-curl.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/forearms/barbell-wrist-curl.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/forearms/wrist-push-up.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/forearms/wrist-push-up.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/forearms/wrist-push-up.gif', // Using GIF as thumbnail,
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
    id: 'banded-hip-thrust',
    name: {
      english: 'Banded Hip Thrust',
      korean: '밴드 힙 쓰러스트',
      romanization: 'baendeu hip sseuleoseteu'
    },
    description: {
      english: 'A glute-focused compound movement involving hip extension while in a semi-lying position, primarily targeting the gluteal muscles',
      korean: '반누운 자세에서 고관절 신전을 포함하는 둔근 중심의 복합 운동으로 주로 둔근을 목표로 함'
    },
    targetMuscles: {
      primary: ['대둔근'],
      secondary: ['햄스트링'],
      stabilizers: ['코어', '중둔근', '소둔근']
    },
    equipment: ['저항 밴드', '벤치 또는 높은 표면'],
    category: 'compound',
    bodyParts: ['둔부', '다리'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Place one end of resistance band beneath heels',
        'Lie with upper back on a bench',
        'Bend knees, keeping hips flexed',
        'Loop band around hip crease',
        'Contract core and glutes',
        'Push hips upward until parallel to stomach',
        'Hold position briefly',
        'Slowly lower hips back down'
      ],
      korean: [
        '저항 밴드의 한쪽 끝을 발꿈치 아래에 두기',
        '상부 등을 벤치에 대고 누우기',
        '무릎을 굽히고 엉덩이를 굽힌 상태 유지',
        '엉덩이 주름 주위에 밴드 루프',
        '코어와 둔근에 힘주기',
        '배와 평행할 때까지 엉덩이를 위로 밀기',
        '자세를 잠시 유지',
        '천천히 엉덩이를 다시 내리기'
      ]
    },
    sets: {
      recommended: '3세트',
      beginner: '2-3세트',
      intermediate: '3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '8-20회',
      beginner: '8-12회',
      intermediate: '12-16회',
      advanced: '16-20회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/glutes/banded-hip-thrust.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/banded-hip-thrust.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/banded-hip-thrust.gif', // Using GIF as thumbnail,
    },
    tags: ['둔부', '저항 밴드', '복합운동', '초급자', '고볼륨'],
    tips: {
      english: [
        'Maintain full range of motion',
        'Perform at a controlled tempo',
        'Engage core throughout movement',
        'Avoid driving through heels'
      ],
      korean: [
        '전체 가동 범위 유지',
        '제어된 속도로 수행',
        '운동 전반에 걸쳐 코어 활용',
        '발꿈치로 밀어내기 피하기'
      ]
    },
    commonMistakes: {
      english: [
        'Incomplete range of motion',
        'Excessively fast tempo',
        'Anterior pelvic tilt',
        'Arching lower back',
        'Hyperextending hips'
      ],
      korean: [
        '불완전한 가동 범위',
        '과도하게 빠른 속도',
        '전방 골반 기울임',
        '하부 허리 아치',
        '엉덩이 과신전'
      ]
    },
    alternatives: ['bodyweight-hip-thrust', 'barbell-hip-thrust', 'single-leg-hip-thrust', 'glute-bridge']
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
      gifUrl: './assets/exercise-gifs/glutes/cable-pull-through.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/cable-pull-through.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/cable-pull-through.gif', // Using GIF as thumbnail,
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
    id: 'dumbbell-glute-bridge',
    name: {
      english: 'Dumbbell Glute Bridge',
      korean: '덤벨 글루트 브릿지',
      romanization: 'deombeol geulluteu beurijeu'
    },
    description: {
      english: 'A weighted variation of the glute bridge that strengthens the gluteal muscles with low impact and can be performed almost anywhere',
      korean: '둔근을 강화하는 글루트 브릿지의 가중 변형으로 저충격이며 거의 모든 곳에서 수행할 수 있음'
    },
    targetMuscles: {
      primary: ['대둔근'],
      secondary: ['중둔근', '소둔근'],
      stabilizers: ['코어', '햄스트링', '대퇴사두근']
    },
    equipment: ['덤벨'],
    category: 'isolation',
    bodyParts: ['둔부', '코어'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Lie on back with knees bent, feet hip-width apart',
        'Place dumbbell on hip joints',
        'Hold dumbbell end plates with hands',
        'Engage the glutes and core, and push the heels into the ground to lift the hips',
        'Lift hips until knees, hips, and chest are in a straight line',
        'Pause briefly at the top',
        'Slowly lower hips back to ground'
      ],
      korean: [
        '무릎을 굽히고 등을 대고 누워 발을 엉덩이 너비로 벌리기',
        '엉덩이 관절에 덤벨 위치시키기',
        '손으로 덤벨 끝판 잡기',
        '둔근과 코어에 힘주고 발꿈치를 바닥에 밀어 엉덩이 들어올리기',
        '무릎, 엉덩이, 가슴이 일직선이 될 때까지 엉덩이 들기',
        '정점에서 잠시 멈추기',
        '천천히 엉덩이를 바닥으로 다시 내리기'
      ]
    },
    sets: {
      recommended: '3세트',
      beginner: '2-3세트',
      intermediate: '3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '8-15회',
      beginner: '8-12회',
      intermediate: '12-15회',
      advanced: '15-20회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/glutes/dumbbell-glute-bridge.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/dumbbell-glute-bridge.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/dumbbell-glute-bridge.gif', // Using GIF as thumbnail,
    },
    tags: ['둔부', '덤벨', '고립운동', '초급자', '저충격'],
    tips: {
      english: [
        'Resist the urge to arch the lower back',
        'Maintain neutral spine throughout movement',
        'Focus on controlled, deliberate movements',
        'Squeeze glutes at the top'
      ],
      korean: [
        '하부 허리를 아치하려는 충동 억제',
        '운동 전반에 걸쳐 중립 척추 유지',
        '제어되고 의도적인 움직임에 집중',
        '정점에서 둔근 조이기'
      ]
    },
    commonMistakes: {
      english: [
        'Using too heavy weight',
        'Arching lower back excessively',
        'Not engaging core properly',
        'Rushing through the movement'
      ],
      korean: [
        '너무 무거운 무게 사용',
        '하부 허리를 과도하게 아치',
        '코어를 제대로 활용하지 않음',
        '움직임을 서두르기'
      ]
    },
    alternatives: ['bodyweight-glute-bridge', 'single-leg-glute-bridge', 'hip-thrust', 'clamshells']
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
      gifUrl: './assets/exercise-gifs/glutes/elevated-glute-bridge.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/elevated-glute-bridge.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/elevated-glute-bridge.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/glutes/frog-hip-thrust.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/frog-hip-thrust.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/frog-hip-thrust.gif', // Using GIF as thumbnail,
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
    id: 'resistance-band-glute-bridge',
    name: {
      english: 'Resistance Band Glute Bridge',
      korean: '밴드 글루트 브리지',
      romanization: 'baendeu geulluteu beurijeu'
    },
    description: {
      english: 'A simple yet effective way to increase core stability, build glute strength, and help with form and function in the execution of other exercises',
      korean: '코어 안정성을 높이고 둔근 강화를 구축하며 다른 운동 수행의 폼과 기능에 도움이 되는 간단하지만 효과적인 방법'
    },
    targetMuscles: {
      primary: ['둔근', '햄스트링'],
      secondary: ['허리', '코어', '둔근 중'],
      stabilizers: ['복횡근', '골반저근']
    },
    equipment: ['저항밴드', '운동 매트'],
    category: 'isolation',
    bodyParts: ['둔부', '다리'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Lie on back with knees bent',
        'Place resistance band just above knees',
        'Position feet hip-width apart',
        'Engage core, pressing lower back to floor',
        'Push through heels, lift hips until nearly aligned with knees',
        'Squeeze glutes at movements peak',
        'Slowly lower hips back to starting position'
      ],
      korean: [
        '무릎을 굽히고 등을 대고 누워서',
        '무릎 바로 위에 저항밴드 놓기',
        '발을 엉덩이 너비로 위치',
        '코어 긴장하여 허리를 바닥에 누르기',
        '발뒤꿈치로 밀어 엉덩이를 무릎과 거의 정렬될 때까지 들어올리기',
        '동작 정점에서 둔근 수축',
        '천천히 엉덩이를 시작 자세로 내리기'
      ]
    },
    sets: {
      recommended: '3세트',
      beginner: '2-3세트',
      intermediate: '3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '12-15회',
      beginner: '10-12회',
      intermediate: '12-15회',
      advanced: '15-20회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/glutes/resistance-band-glute-bridge.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/resistance-band-glute-bridge.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/resistance-band-glute-bridge.gif', // Using GIF as thumbnail,
    },
    tags: ['둔부', '밴드', '브리지', '중급', '안정성'],
    tips: {
      english: [
        'Push through heels, not toes',
        'Maintain controlled movement',
        'Engage core throughout exercise',
        'Keep feet approximately one foot from glutes'
      ],
      korean: [
        '발가락이 아닌 발뒤꿈치로 밀기',
        '통제된 움직임 유지',
        '운동 전체에서 코어 긴장',
        '발을 둔근에서 약 한 발 떨어진 거리에 유지'
      ]
    },
    commonMistakes: {
      english: [
        'Pushing through toes',
        'Moving too quickly',
        'Hyperextending lumbar spine',
        'Not engaging core',
        'Mispositioned feet'
      ],
      korean: [
        '발가락으로 밀기',
        '너무 빠르게 움직이기',
        '요추 과신전',
        '코어 긴장하지 않음',
        '잘못된 발 위치'
      ]
    },
    alternatives: ['glute-bridge', 'hip-thrust', 'single-leg-glute-bridge', 'clamshells']
  },

  // Page 44 exercises
  {
    id: 'cable-drag-curl',
    name: {
      english: 'Cable Drag Curl',
      korean: '케이블 드래그 컬',
      romanization: 'keibeul deuraegeu keol'
    },
    description: {
      english: 'An isolation exercise for the biceps brachii commonly used by bodybuilders and athletes to develop biceps strength and size',
      korean: '이두근 힘과 크기 발달을 위해 보디빌더와 운동선수들이 일반적으로 사용하는 상완이두근 고립 운동'
    },
    targetMuscles: {
      primary: ['상완이두근'],
      secondary: ['상완근', '상완요골근', '손목 굴근'],
      stabilizers: ['코어', '어깨 안정근']
    },
    equipment: ['케이블 머신', '스트레이트 바', 'EZ바'],
    category: 'isolation',
    bodyParts: ['팔'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Attach straight/EZ bar to cable pulley',
        'Stand facing machine, feet shoulder-width apart',
        'Grab bar, starting at belly button level',
        'Lift by bending elbows and pushing bar against abdomen',
        'Pull handles to sternum',
        'Slowly lower back to starting position'
      ],
      korean: [
        '케이블 풀리에 스트레이트/EZ바 부착',
        '머신을 향해 서고 발을 어깨 너비로 벌리기',
        '배꼽 높이에서 시작하여 바 잡기',
        '팔꿈치를 굽히고 바를 복부에 밀어붙이며 들어올리기',
        '핸들을 흉골까지 당기기',
        '천천히 시작 자세로 내리기'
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
      beginner: '10-15회',
      intermediate: '8-12회',
      advanced: '6-10회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/glutes/resistance-band-glute-bridge.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/resistance-band-glute-bridge.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/resistance-band-glute-bridge.gif', // Using GIF as thumbnail,
    },
    tags: ['팔', '이두근', '케이블', '중급', '고립'],
    tips: {
      english: [
        'Focus on biceps contraction',
        'Use lighter weights initially',
        'Maintain full range of motion',
        'Keep elbows close to body'
      ],
      korean: [
        '이두근 수축에 집중',
        '처음에는 가벼운 중량 사용',
        '전체 가동 범위 유지',
        '팔꿈치를 몸 가까이 유지'
      ]
    },
    commonMistakes: {
      english: [
        'Standing too far from machine',
        'Using weights too heavy',
        'Flaring elbows',
        'Using momentum',
        'Partial range of motion'
      ],
      korean: [
        '머신에서 너무 멀리 서기',
        '너무 무거운 중량 사용',
        '팔꿈치 벌리기',
        '반동 사용',
        '부분적인 가동 범위'
      ]
    },
    alternatives: ['bicep-curls', 'hammer-curls', 'cable-curls', 'preacher-curls']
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
      gifUrl: './assets/exercise-gifs/glutes/single-leg-hip-thrust.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/single-leg-hip-thrust.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/single-leg-hip-thrust.gif', // Using GIF as thumbnail,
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
    id: 'barbell_deadlift',
    name: {
      english: 'Barbell Deadlift',
      korean: '바벨 데드리프트',
      romanization: 'babeol dedeuripeuteu'
    },
    description: {
      english: 'A closed kinetic chain compound movement that is a fundamental resistance exercise involving lifting a barbell from the ground to a standing position',
      korean: '바벨을 바닥에서 서 있는 자세로 들어올리는 기본적인 저항 운동으로, 폐쇄 운동사슬 복합 동작'
    },
    targetMuscles: {
      primary: ['둔근', '햄스트링', '대퇴사두근', '광배근', '고관절굴곡근', '승모근'],
      secondary: ['코어', '척추기립근', '전완근', '삼각근', '능형근'],
      stabilizers: []
    },
    equipment: ['바벨'],
    category: 'compound',
    bodyParts: ['등', '다리', '둔근'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Stand with feet hip-width apart',
        'Grip barbell with hands just outside legs',
        'Keep back straight and chest up',
        'Drive through heels while extending hips and knees',
        'Lift bar close to body until fully standing',
        'Lower bar with controlled movement back to ground'
      ],
      korean: [
        '발을 엉덩이 너비로 서기',
        '다리 바깥쪽으로 손을 놓고 바벨 잡기',
        '등을 곧게 하고 가슴을 위로',
        '발뒤꿈치로 밀며 고관절과 무릎 펴기',
        '바를 몸에 가깝게 유지하며 완전히 설 때까지 들어올리기',
        '통제된 움직임으로 바를 바닥으로 다시 낮추기'
      ]
    },
    sets: {
      recommended: '3-5세트',
      beginner: '3세트',
      intermediate: '4세트',
      advanced: '3-5세트'
    },
    reps: {
      recommended: '3-10회',
      beginner: '6-10회',
      intermediate: '4-8회',
      advanced: '3-6회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/hamstrings/barbell_deadlift.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/barbell_deadlift.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/barbell_deadlift.gif', // Using GIF as thumbnail,
    },
    tags: ['등', '다리', '복합운동', '중급', '데드리프트', '기본운동'],
    tips: {
      english: [
        'Functional kinetics reinforcement',
        'Athletic capacity improvement',
        'Hormonal benefits (growth hormone, testosterone spike)',
        'Full-body muscle activation',
        'Use 60-90% of one-rep max for hypertrophy'
      ],
      korean: [
        '기능적 운동학 강화',
        '운동 능력 향상',
        '호르몬 혜택 (성장호르몬, 테스토스테론 증가)',
        '전신 근육 활성화',
        '근비대를 위해 1RM의 60-90% 사용'
      ]
    },
    commonMistakes: {
      english: [
        'Rounding the back',
        'Bar drifting away from body',
        'Hyperextending at the top',
        'Not engaging core properly'
      ],
      korean: [
        '등을 둥글게 굽히기',
        '바가 몸에서 멀어지는 것',
        '정점에서 과도한 신전',
        '코어를 제대로 사용하지 않음'
      ]
    },
    alternatives: [
      'Sumo Deadlift',
      'Hex Bar Deadlift',
      'Romanian Deadlift',
      'Stiff-Legged Deadlift'
    ]
  },
{
    id: 'block_pull_deadlift',
    name: {
      english: 'Block Pull Deadlift',
      korean: '블록 풀 데드리프트',
      romanization: 'beullok pul dedeuripeuteu'
    },
    description: {
      english: 'A compound exercise performed with barbell raised on blocks to approximately knee height, creating a partial range of motion deadlift variation',
      korean: '바벨을 블록 위에 올려 약 무릎 높이로 만들어 부분적인 운동 범위의 데드리프트 변형을 만드는 복합 운동'
    },
    targetMuscles: {
      primary: ['둔근', '대퇴사두근'],
      secondary: ['승모근', '척추기립근', '하부및중간등근'],
      stabilizers: ['코어', '전완근']
    },
    equipment: ['바벨', '웨이트 플레이트', '리프팅 블록'],
    category: 'compound',
    bodyParts: ['등', '다리'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        "Set up barbell on blocks at approximately knee height",
        "Position feet hip-width apart",
        "Grip barbell with overhand or mixed grip",
        "Maintain straight back and engaged core",
        "Drive through heels and extend hips and knees",
        "Pull bar in straight vertical line",
        "Complete extension at top of movement",
        "Lower with control back to blocks"
      ],
      korean: [
        "바벨을 약 무릎 높이의 블록 위에 설정하기",
        "발을 골반 너비로 위치시키기",
        "오버핸드 또는 믹스드 그립으로 바벨 잡기",
        "곧은 등과 활성화된 코어 유지하기",
        "뒤꿈치로 밀고 엉덩이와 무릎 신전하기",
        "바를 곧은 수직선으로 당기기",
        "동작 상단에서 완전한 신전 완료하기",
        "통제하며 블록으로 다시 내리기"
      ]
    },
    sets: {
      recommended: '3-5세트',
      beginner: '3세트',
      intermediate: '4세트',
      advanced: '5세트'
    },
    reps: {
      recommended: '5-8회',
      beginner: '6-8회',
      intermediate: '5-6회',
      advanced: '5회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/hamstrings/block_pull_deadlift.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/block_pull_deadlift.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/block_pull_deadlift.gif', // Using GIF as thumbnail,
    },
    tags: ['등', '다리', '바벨', '복합운동', '중급자', '부분범위'],
    tips: {
      english: [
        "Supramaximal loading potential",
        "High specificity of training stimulus",
        "Lower joint stress compared to conventional deadlift",
        "Shorter range of motion allows heavier weight"
      ],
      korean: [
        "초최대 로딩 잠재력",
        "높은 특이성 훈련 자극",
        "전통적인 데드리프트에 비해 낮은 관절 스트레스",
        "짧은 운동 범위로 더 무거운 무게 허용"
      ]
    },
    commonMistakes: {
      english: [
        "Incorrect block height setup",
        "Unnecessary supramaximal loading",
        "Poor biomechanical positioning"
      ],
      korean: [
        "잘못된 블록 높이 설정",
        "불필요한 초최대 로딩",
        "잘못된 생체역학적 위치"
      ]
    },
    alternatives: ['rack-pull', 'conventional-deadlift', 'deficit-deadlift']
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
      gifUrl: './assets/exercise-gifs/hamstrings/deficit-deadlift.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/deficit-deadlift.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/deficit-deadlift.gif', // Using GIF as thumbnail,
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
    id: 'kettlebell_deadlift',
    name: {
      english: 'Kettlebell Deadlift',
      korean: '케틀벨 데드리프트',
      romanization: 'keteubeol dedeuripeuteu'
    },
    description: {
      english: 'A compound resistance exercise focusing on the posterior chain, primarily performed for athletic training and physical rehabilitation using kettlebells',
      korean: '주로 운동 훈련과 물리 재활을 위해 케틀벨을 사용하여 수행하는 후방 연쇄에 집중한 복합 저항 운동'
    },
    targetMuscles: {
      primary: ['둔근 (최대근, 최소근, 중간근)', '햄스트링'],
      secondary: ['삼각근', '전완근', '척추기립근', '복사근'],
      stabilizers: ['복부 안정근']
    },
    equipment: ['케틀벨', '높은 플랫폼/박스 (하향 변형용, 선택사항)'],
    category: 'compound',
    bodyParts: ['등', '다리', '둔근'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Place feet comfortably apart',
        'Position kettlebell between legs on floor',
        'Bend at hips, keeping back straight',
        'Grip kettlebell handle',
        'Drive heels into ground',
        'Lift torso upward, straightening body',
        'Kettlebell should rest near thighs/hips at top'
      ],
      korean: [
        '발을 편안하게 벌리고 서기',
        '바닥에 다리 사이에 케틀벨 위치',
        '등을 곧게 유지하며 고관절에서 굽히기',
        '케틀벨 핸들 잡기',
        '발뒤꿈치를 바닥으로 밀기',
        '몸을 곧게 펴며 상체를 위로 들어올리기',
        '정점에서 케틀벨이 허벅지/엉덩이 근처에 위치'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '3세트',
      intermediate: '4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '8-15회',
      beginner: '10-15회',
      intermediate: '8-12회',
      advanced: '8-10회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/hamstrings/kettlebell_deadlift.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/kettlebell_deadlift.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/kettlebell_deadlift.gif', // Using GIF as thumbnail,
    },
    tags: ['등', '다리', '복합운동', '초급', '케틀벨', '데드리프트'],
    tips: {
      english: [
        'Improves posture significantly',
        'Excellent supplemental training exercise',
        'Stimulates anabolic hormone release',
        'Develops posterior chain strength',
        'Proper form and appropriate weight crucial'
      ],
      korean: [
        '자세를 현저히 개선',
        '훌륭한 보조 훈련 운동',
        '단백동화 호르몬 분비 자극',
        '후방 연쇄 근력 발달',
        '적절한 폼과 적정 중량이 중요'
      ]
    },
    commonMistakes: {
      english: [
        'Rounding the back',
        'Using too heavy weight initially',
        'Not driving through heels',
        'Poor hip hinge pattern'
      ],
      korean: [
        '등을 둥글게 굽히기',
        '처음에 너무 무거운 중량 사용',
        '발뒤꿈치로 밀지 않음',
        '잘못된 고관절 힌지 패턴'
      ]
    },
    alternatives: [
      'Barbell Deadlift',
      'Dumbbell Deadlift',
      'Sumo Deadlift'
    ]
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
      gifUrl: './assets/exercise-gifs/hamstrings/kettlebell-sumo-deadlift.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/kettlebell-sumo-deadlift.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/kettlebell-sumo-deadlift.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/hamstrings/landmine-deadlift.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/landmine-deadlift.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/landmine-deadlift.gif', // Using GIF as thumbnail,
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
    id: 'mixed_grip_deadlift',
    name: {
      english: 'Mixed Grip Deadlift',
      korean: '믹스드 그립 데드리프트',
      romanization: 'mikseudeu geurip dedeuripeuteu'
    },
    description: {
      english: 'A variation of conventional deadlift where one hand uses overhand grip and one uses underhand grip to improve grip strength and lifting capacity',
      korean: '그립 힘과 리프팅 능력을 향상시키기 위해 한 손은 오버핸드 그립, 한 손은 언더핸드 그립을 사용하는 전통적인 데드리프트의 변형'
    },
    targetMuscles: {
      primary: ['둔근', '광배근'],
      secondary: ['승모근', '중간등근'],
      stabilizers: ['전완근', '코어']
    },
    equipment: ['바벨'],
    category: 'compound',
    bodyParts: ['등', '다리'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        "Approach barbell with feet hip-width apart",
        "Grip bar with one hand overhand, one hand underhand",
        "Maintain straight back, chest up",
        "Lift bar by driving through heels, extending hips and knees",
        "Keep bar close to body throughout movement",
        "Fully extend at top of movement",
        "Lower bar with controlled descent"
      ],
      korean: [
        "발을 골반 너비로 벌리고 바벨에 접근하기",
        "한 손은 오버핸드, 한 손은 언더핸드로 바 잡기",
        "등을 곧게 하고 가슴을 위로 유지하기",
        "뒤꿈치로 밀어 엉덩이와 무릎을 신전하여 바 들어올리기",
        "운동 전체에 걸쳐 바를 몸에 가깝게 유지하기",
        "동작 상단에서 완전히 신전하기",
        "통제된 하강으로 바 내리기"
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
      intermediate: '3-5회',
      advanced: '4-6회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/hamstrings/mixed_grip_deadlift.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/mixed_grip_deadlift.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/mixed_grip_deadlift.gif', // Using GIF as thumbnail,
    },
    tags: ['등', '다리', '바벨', '복합운동', '중급자', '그립'],
    tips: {
      english: [
        "Keep the underhand arm straight, with elbow fully extended",
        "Switch grip sides between sets to prevent muscular imbalances",
        "Use with caution due to potential injury risks",
        "Recommended for intermediate to advanced lifters"
      ],
      korean: [
        "언더핸드 팔을 곧게 하고 팔꿈치를 완전히 신전하기",
        "근육 불균형을 방지하기 위해 세트 간 그립 방향 바꾸기",
        "잠재적 부상 위험으로 인해 주의하여 사용",
        "중급자에서 고급자에게 권장"
      ]
    },
    commonMistakes: {
      english: [
        "Allowing bicep to contract in underhand arm",
        "Not maintaining proper spinal alignment",
        "Inconsistent grip switching"
      ],
      korean: [
        "언더핸드 팔의 이두근 수축 허용",
        "적절한 척추 정렬 유지하지 않기",
        "일관성 없는 그립 전환"
      ]
    },
    alternatives: ['hook-grip-deadlift', 'lifting-straps-deadlift', 'conventional-deadlift']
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
      gifUrl: './assets/exercise-gifs/hamstrings/nordic-curl.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/nordic-curl.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/nordic-curl.gif', // Using GIF as thumbnail,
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
    id: 'pause-deadlift',
    name: {
      english: 'Pause Deadlift',
      korean: '일자정지 데드리프트',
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
      gifUrl: './assets/exercise-gifs/hamstrings/pause-deadlift.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/pause-deadlift.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/pause-deadlift.gif', // Using GIF as thumbnail,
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
    id: 'reverse_nordic_curl',
    name: {
      english: 'Reverse Nordic Curl',
      korean: '리버스 노르딕 컬',
      romanization: 'ribeoseu noleudik keol'
    },
    description: {
      english: 'A bodyweight exercise that utilizes knee extension, hip movement, and quadriceps contraction with core stabilization',
      korean: '무릎 신전, 엉덩이 움직임, 대퇴사두근 수축과 코어 안정화를 활용하는 맨몸 운동'
    },
    targetMuscles: {
      primary: ['대퇴사두근 (특히 대퇴직근)'],
      secondary: ['복부안정근', '고관절굴곡근'],
      stabilizers: ['둔근', '코어']
    },
    equipment: ['맨몸'],
    category: 'isolation',
    bodyParts: ['다리'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        "Kneel on the ground with hips pushed forward",
        "Contract core muscles and tilt pelvis backwards",
        "Squeeze glute muscles",
        "Slowly descend backwards towards heels by hinging at the knees",
        "Descend to comfortable depth without compromising form",
        "Use quadriceps to pull torso forward and return to starting position"
      ],
      korean: [
        "엉덩이를 앞으로 밀고 무릎 꿇고 앉기",
        "코어 근육을 수축하고 골반을 뒤로 기울이기",
        "둔근 조이기",
        "무릎에서 굽혀 발뒤꿈치 쪽으로 천천히 뒤로 하강하기",
        "자세를 해치지 않고 편안한 깊이까지 하강하기",
        "대퇴사두근을 사용하여 상체를 앞으로 당겨 시작 자세로 돌아가기"
      ]
    },
    sets: {
      recommended: '2-3세트',
      beginner: '2세트',
      intermediate: '3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '5-10회',
      beginner: '5-6회',
      intermediate: '6-8회',
      advanced: '8-10회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/hamstrings/reverse_nordic_curl.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/reverse_nordic_curl.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/reverse_nordic_curl.gif', // Using GIF as thumbnail,
    },
    tags: ['다리', '맨몸', '고립운동', '중급자', '대퇴사두근'],
    tips: {
      english: [
        "Start with a comfortable range of motion",
        "Gradually increase depth as mobility improves",
        "Focus on controlled movement",
        "Stop if experiencing knee pain"
      ],
      korean: [
        "편안한 운동 범위로 시작하기",
        "가동성이 향상됨에 따라 점진적으로 깊이 증가",
        "통제된 움직임에 집중하기",
        "무릎 통증이 있으면 중단하기"
      ]
    },
    commonMistakes: {
      english: [
        "Descending too far beyond comfortable mobility",
        "Engaging lower back muscles inappropriately",
        "Moving too quickly"
      ],
      korean: [
        "편안한 가동성을 넘어 너무 멀리 하강",
        "하부등근을 부적절하게 활성화",
        "너무 빠르게 움직이기"
      ]
    },
    alternatives: ['leg-extension', 'sissy-squat', 'wall-sit']
  },
{
    id: 'romanian_deadlift',
    name: {
      english: 'Romanian Deadlift (RDL)',
      korean: '루마니안 데드리프트 (RDL)',
      romanization: 'lumania dedeuripeuteu'
    },
    description: {
      english: 'A closed kinetic chain compound exercise emphasizing posterior chain muscle activation with reduced lower back strain',
      korean: '하부등 부담을 줄이면서 후방연쇄 근육 활성화를 강조하는 폐쇄 운동사슬 복합 운동'
    },
    targetMuscles: {
      primary: ['대퇴사두근', '둔근', '햄스트링', '척추기립근'],
      secondary: ['승모근', '능형근', '고관절굴곡근'],
      stabilizers: ['코어', '전완근', '삼각근']
    },
    equipment: ['바벨', '또는 덤벨/케틀벨'],
    category: 'compound',
    bodyParts: ['등', '다리'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        "Stand with feet hip-width apart holding barbell",
        "Maintain slight knee bend throughout movement",
        "Hinge at hips while keeping back straight",
        "Lower barbell while pushing hips back",
        "Feel stretch in hamstrings",
        "Drive hips forward to return to starting position",
        "Squeeze glutes at top of movement"
      ],
      korean: [
        "바벨을 들고 발을 골반 너비로 벌리고 서기",
        "운동 전체에 걸쳐 무릎을 약간 굽힌 상태 유지",
        "등을 곧게 하면서 엉덩이에서 굽히기",
        "엉덩이를 뒤로 밀면서 바벨 내리기",
        "햄스트링에서 늘어남 느끼기",
        "엉덩이를 앞으로 밀어 시작 자세로 돌아가기",
        "동작 상단에서 둔근 조이기"
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '3세트',
      intermediate: '4세트',
      advanced: '4세트'
    },
    reps: {
      recommended: '8-12회',
      beginner: '8-10회',
      intermediate: '10-12회',
      advanced: '12-15회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/hamstrings/romanian_deadlift.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/romanian_deadlift.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/romanian_deadlift.gif', // Using GIF as thumbnail,
    },
    tags: ['등', '다리', '바벨', '복합운동', '중급자', '후방연쇄'],
    tips: {
      english: [
        "Reduced lower back strain compared to conventional deadlift",
        "Improved sports-specific athletic capacity",
        "Enhanced hip mobility",
        "Keep latissimus dorsi engaged"
      ],
      korean: [
        "전통적인 데드리프트에 비해 낮은 하부등 부담",
        "스포츠 특화 운동 능력 향상",
        "고관절 가동성 증진",
        "광배근을 활성화 상태로 유지"
      ]
    },
    commonMistakes: {
      english: [
        "Excessive knee bend",
        "Internal shoulder rounding",
        "Insufficient knee bend"
      ],
      korean: [
        "과도한 무릎 굽힘",
        "어깨를 안쪽으로 둥글게 하기",
        "부족한 무릎 굽힘"
      ]
    },
    alternatives: ['conventional-deadlift', 'stiff-leg-deadlift', 'good-morning']
  },
{
    id: 'romanian_deadlift',
    name: {
      english: 'Romanian Deadlift (RDL)',
      korean: '루마니안 데드리프트 (RDL)',
      romanization: 'lumania dedeuripeuteu'
    },
    description: {
      english: 'A closed kinetic chain compound exercise emphasizing posterior chain muscle activation with reduced lower back strain',
      korean: '하부등 부담을 줄이면서 후방연쇄 근육 활성화를 강조하는 폐쇄 운동사슬 복합 운동'
    },
    targetMuscles: {
      primary: ['대퇴사두근', '둔근', '햄스트링', '척추기립근'],
      secondary: ['승모근', '능형근', '고관절굴곡근'],
      stabilizers: ['코어', '전완근', '삼각근']
    },
    equipment: ['바벨', '또는 덤벨/케틀벨'],
    category: 'compound',
    bodyParts: ['등', '다리'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        "Stand with feet hip-width apart holding barbell",
        "Maintain slight knee bend throughout movement",
        "Hinge at hips while keeping back straight",
        "Lower barbell while pushing hips back",
        "Feel stretch in hamstrings",
        "Drive hips forward to return to starting position",
        "Squeeze glutes at top of movement"
      ],
      korean: [
        "바벨을 들고 발을 골반 너비로 벌리고 서기",
        "운동 전체에 걸쳐 무릎을 약간 굽힌 상태 유지",
        "등을 곧게 하면서 엉덩이에서 굽히기",
        "엉덩이를 뒤로 밀면서 바벨 내리기",
        "햄스트링에서 늘어남 느끼기",
        "엉덩이를 앞으로 밀어 시작 자세로 돌아가기",
        "동작 상단에서 둔근 조이기"
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '3세트',
      intermediate: '4세트',
      advanced: '4세트'
    },
    reps: {
      recommended: '8-12회',
      beginner: '8-10회',
      intermediate: '10-12회',
      advanced: '12-15회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/hamstrings/romanian-deadlift.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/romanian-deadlift.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/romanian-deadlift.gif', // Using GIF as thumbnail,
    },
    tags: ['등', '다리', '바벨', '복합운동', '중급자', '후방연쇄'],
    tips: {
      english: [
        "Reduced lower back strain compared to conventional deadlift",
        "Improved sports-specific athletic capacity",
        "Enhanced hip mobility",
        "Keep latissimus dorsi engaged"
      ],
      korean: [
        "전통적인 데드리프트에 비해 낮은 하부등 부담",
        "스포츠 특화 운동 능력 향상",
        "고관절 가동성 증진",
        "광배근을 활성화 상태로 유지"
      ]
    },
    commonMistakes: {
      english: [
        "Excessive knee bend",
        "Internal shoulder rounding",
        "Insufficient knee bend"
      ],
      korean: [
        "과도한 무릎 굽힘",
        "어깨를 안쪽으로 둥글게 하기",
        "부족한 무릎 굽힘"
      ]
    },
    alternatives: ['conventional-deadlift', 'stiff-leg-deadlift', 'good-morning']
  },
{
    id: 'straight-leg-deadlift',
    name: {
      english: 'Straight Leg Deadlift',
      korean: '스트레이트 레그 데드리프트',
      romanization: 'seuteuleiteu regeu dedeuripeuteu'
    },
    description: {
      english: 'A deadlift variation that focuses on keeping the knees in a fixed position throughout the movement with an emphasis on hamstring engagement and hip hinge mechanics',
      korean: '운동 전반에 걸쳐 무릎을 고정된 위치에 유지하는 데 중점을 두고 햄스트링 참여와 고관절 힌지 메커니즘을 강조하는 데드리프트 변형'
    },
    targetMuscles: {
      primary: ['햄스트링 (대퇴이두근, 반건양근, 반막양근)'],
      secondary: ['척추기립근', '둔근', '코어', '내전근 대근'],
      stabilizers: ['승모근', '능형근', '광배근', '그립 근육']
    },
    equipment: ['바벨'],
    category: 'compound',
    bodyParts: ['다리', '등', '코어'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Stand with feet hip-width apart',
        'Position bar across tops of shoes',
        'Hinge forward, pushing hips back',
        'Grab bar with overhand grip, shoulder-width apart',
        'Maintain neutral spine position',
        'Keep shins vertical, hips at shoulder height',
        'Lift by driving through legs and pushing floor',
        'Maintain straight bar path while extending hips',
        'Return to starting position by pushing hips back'
      ],
      korean: [
        '엉덩이 너비로 발을 벌리고 서기',
        '신발 윗부분에 바를 위치시키기',
        '앞으로 힌지하며 엉덩이를 뒤로 밀기',
        '어깨너비로 오버핸드 그립으로 바 잡기',
        '중립 척추 위치 유지',
        '정강이를 수직으로 유지하고 엉덩이를 어깨 높이에',
        '다리로 밀어내고 바닥을 밀며 들어올리기',
        '엉덩이를 펴면서 직선 바 경로 유지',
        '엉덩이를 뒤로 밀어 시작 위치로 돌아가기'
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
      beginner: '6-8회',
      intermediate: '8-10회',
      advanced: '10-12회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/hamstrings/straight-leg-deadlift.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/straight-leg-deadlift.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/straight-leg-deadlift.gif', // Using GIF as thumbnail,
    },
    tags: ['다리', '바벨', '복합운동', '중급자', '햄스트링'],
    tips: {
      english: [
        'Maintain a neutral spine',
        'Keep knees mostly straight with minimal bend',
        'Focus on hip hinge movement',
        'Feel stretch in hamstrings'
      ],
      korean: [
        '중립 척추 유지',
        '무릎을 최소한의 굽힘으로 대부분 곧게 유지',
        '고관절 힌지 움직임에 집중',
        '햄스트링의 스트레칭 느끼기'
      ]
    },
    commonMistakes: {
      english: [
        'Rounding the back',
        'Bending knees too much',
        'Not engaging hamstrings',
        'Incorrect bar path'
      ],
      korean: [
        '등을 둥글게 하기',
        '무릎을 너무 많이 굽히기',
        '햄스트링을 활용하지 않기',
        '잘못된 바 경로'
      ]
    },
    alternatives: ['romanian-deadlift', 'good-mornings', 'hip-hinge', 'single-leg-rdl']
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
      gifUrl: './assets/exercise-gifs/hamstrings/suitcase-deadlift.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/suitcase-deadlift.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/suitcase-deadlift.gif', // Using GIF as thumbnail,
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
    id: 'sumo_deadlift',
    name: {
      english: 'Sumo Deadlift',
      korean: '스모 데드리프트',
      romanization: 'seumo dedeuripeuteu'
    },
    description: {
      english: 'An open kinetic chain free weight resistance exercise of the compound type, with an intermediate level of difficulty and usage of nearly every joint in the lower body',
      korean: '중간 수준의 난이도를 가진 복합형 개방 운동사슬 프리웨이트 저항 운동으로, 하체의 거의 모든 관절을 사용'
    },
    targetMuscles: {
      primary: ['햄스트링', '하부 및 중부 등', '둔근', '대퇴사두근'],
      secondary: ['승모근', '척추기립근', '고관절굴곡근'],
      stabilizers: ['복근', '복사근', '전완근', '삼각근']
    },
    equipment: ['바벨'],
    category: 'compound',
    bodyParts: ['등', '다리', '둔근'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Stand with wide stance, toes pointed outward',
        'Grip barbell with hands inside legs',
        'Maintain neutral spine',
        'Bend knees and hips simultaneously',
        'Drive through heels to lift barbell',
        'Extend hips and knees together',
        'Avoid overextending back at lockout'
      ],
      korean: [
        '넓은 스탠스로 서서 발가락을 바깥쪽으로',
        '다리 안쪽으로 손을 놓고 바벨 잡기',
        '중립적인 척추 유지',
        '무릎과 고관절을 동시에 굽히기',
        '발뒤꿈치로 밀어 바벨 들어올리기',
        '고관절과 무릎을 함께 펴기',
        '락아웃에서 등을 과도하게 펴지 않기'
      ]
    },
    sets: {
      recommended: '3-5세트',
      beginner: '3세트',
      intermediate: '4세트',
      advanced: '3-5세트'
    },
    reps: {
      recommended: '3-8회',
      beginner: '6-8회',
      intermediate: '4-6회',
      advanced: '3-5회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/hamstrings/sumo_deadlift.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/sumo_deadlift.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/sumo_deadlift.gif', // Using GIF as thumbnail,
    },
    tags: ['등', '다리', '복합운동', '중급', '데드리프트', '넓은스탠스'],
    tips: {
      english: [
        'Functional strength building exercise',
        'Highly efficient muscle group activation',
        'Injury prevention for lower back, knee, and hip joints',
        'Greater quadriceps activation compared to conventional deadlift',
        'Place first in workout session'
      ],
      korean: [
        '기능적 근력 향상 운동',
        '고효율 근육군 활성화',
        '허리, 무릎, 고관절 부상 예방',
        '기존 데드리프트에 비해 대퇴사두근 활성화 증가',
        '운동 세션에서 첫 번째로 배치'
      ]
    },
    commonMistakes: {
      english: [
        'Hips and knees bending at different times',
        'Improper spinal positioning',
        'Overextending the back at lockout',
        'Incorrect foot positioning'
      ],
      korean: [
        '고관절과 무릎이 다른 시점에 굽어짐',
        '부적절한 척추 위치',
        '락아웃에서 등을 과도하게 펴기',
        '잘못된 발 위치'
      ]
    },
    alternatives: [
      'Conventional Deadlift',
      'Trap Bar Deadlift',
      'Romanian Deadlift'
    ]
  },

  // Additional exercises from pages 73-78
  {
    id: 'trap_bar_deadlift',
    name: {
      english: 'Trap Bar Deadlift',
      korean: '트랩 바 데드리프트',
      romanization: 'teuraep ba dedeuripeuteu'
    },
    description: {
      english: 'A closed kinetic chain exercise performed using a hexagonal barbell, focusing on full-body strength and power development with reduced spinal loading',
      korean: '육각형 바벨을 사용하여 수행하는 폐쇄 운동사슬 운동으로, 척추 부하를 줄이면서 전신 근력과 파워 발달에 집중'
    },
    targetMuscles: {
      primary: ['광배근', '승모근', '둔근', '대퇴사두근'],
      secondary: ['이두근', '삼각근', '척추기립근', '고관절 외전근/내전근', '전완근'],
      stabilizers: ['종아리', '코어', '허리']
    },
    equipment: ['트랩/헥스 바벨', '중량판'],
    category: 'compound',
    bodyParts: ['등', '다리', '둔근'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Position feet hip-width apart inside hex bar',
        'Grip neutral handles',
        'Brace core, maintain neutral spine',
        'Push through legs to lift torso',
        'Straighten hips, pull barbell upward',
        'At near lockout, shift shoulders back',
        'Lower weight in controlled manner'
      ],
      korean: [
        '헥스 바 안에서 발을 엉덩이 너비로 위치',
        '중립 핸들 잡기',
        '코어를 고정하고 중립 척추 유지',
        '다리로 밀어 상체 들어올리기',
        '고관절을 펴고 바벨을 위로 당기기',
        '거의 락아웃에서 어깨를 뒤로 이동',
        '통제된 방식으로 중량 낮추기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '3세트',
      intermediate: '4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '3-8회',
      beginner: '6-8회',
      intermediate: '4-6회',
      advanced: '3-5회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/hamstrings/sumo_deadlift.gif'
    },
    tags: ['등', '다리', '복합운동', '중급', '데드리프트', '헥스바'],
    tips: {
      english: [
        'Improved injury prevention over conventional deadlifts',
        'Enhanced trapezius activation',
        'Reduced spinal loading',
        'Easier mechanical execution',
        'Suitable for novice to intermediate lifters'
      ],
      korean: [
        '기존 데드리프트보다 부상 예방 향상',
        '승모근 활성화 증가',
        '척추 부하 감소',
        '더 쉬운 기계적 실행',
        '초급자부터 중급자까지 적합'
      ]
    },
    commonMistakes: {
      english: [
        'Poor grip positioning',
        'Not maintaining neutral spine',
        'Rushing the movement',
        'Improper foot placement'
      ],
      korean: [
        '잘못된 그립 위치',
        '중립 척추를 유지하지 않음',
        '동작을 급하게 진행',
        '부적절한 발 위치'
      ]
    },
    alternatives: [
      'Conventional Deadlift',
      'Sumo Deadlift',
      'Romanian Deadlift'
    ]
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
      gifUrl: './assets/exercise-gifs/hamstrings/sumo-deadlift.gif'},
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
    id: 'wide-grip-lat-pulldown',
    name: {
      english: 'Wide-Grip Lat Pulldown',
      korean: '와이드 그립 풀다운',
      romanization: 'waideu geurip puldaun'
    },
    description: {
      english: 'A back exercise performed on a cable machine with a wide grip to target the latissimus dorsi.',
      korean: '케이블 머신에서 넓은 그립으로 광배근을 타겟으로 하는 등 운동입니다.'
    },
    targetMuscles: {
      primary: ['latissimus dorsi'],
      secondary: ['middle back', 'biceps', 'rear deltoids']
    },
    equipment: ['cable machine', 'lat pulldown bar'],
    category: 'compound',
    bodyParts: ['등'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Sit at a lat pulldown machine and grasp the bar with a wide overhand grip',
        'Keep your chest up and lean back slightly',
        'Pull the bar down to your upper chest',
        'Squeeze your shoulder blades together at the bottom',
        'Slowly return to the starting position'
      ],
      korean: [
        '랫 풀다운 머신에 앉아 바를 넓은 오버핸드 그립으로 잡습니다',
        '가슴을 펴고 약간 뒤로 기대세요',
        '바를 가슴 위쪽으로 당겨내립니다',
        '하단에서 견갑골을 함께 조입니다',
        '천천히 시작 위치로 돌아갑니다'
      ]
    },
    sets: {
      recommended: '3-4 sets',
      beginner: '2-3 sets',
      intermediate: '3-4 sets',
      advanced: '4-5 sets'
    },
    reps: {
      recommended: '8-12 reps',
      beginner: '10-12 reps',
      intermediate: '8-12 reps',
      advanced: '6-10 reps'
    },
    media: {
      gifUrl: './assets/exercise-gifs/pectorals/barbell_bench_press.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/barbell_bench_press.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/barbell_bench_press.gif', // Using GIF as thumbnail,
    },
    tags: ['back', 'cable', 'pull', 'compound'],
    tips: {
      english: [
        'Focus on pulling with your elbows, not your hands',
        'Keep your core engaged throughout the movement',
        'Avoid using momentum or swinging'
      ],
      korean: [
        '손이 아닌 팔꿈치로 당기는 것에 집중하세요',
        '운동 내내 코어를 단단히 유지하세요',
        '반동이나 스윙을 사용하지 마세요'
      ]
    },
    variations: ['close-grip lat pulldown', 'reverse-grip lat pulldown', 'v-bar pulldown'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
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
      gifUrl: './assets/exercise-gifs/pectorals/barbell-bench-press.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/barbell-bench-press.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/barbell-bench-press.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/pectorals/barbell-decline-bench-press.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/barbell-decline-bench-press.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/barbell-decline-bench-press.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/pectorals/board-bench-press.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/board-bench-press.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/board-bench-press.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/pectorals/cable-chest-fly.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/cable-chest-fly.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/cable-chest-fly.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/pectorals/cable-crossover.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/cable-crossover.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/cable-crossover.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/pectorals/chest-press-machine.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/chest-press-machine.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/chest-press-machine.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/pectorals/clapping-push-up.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/clapping-push-up.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/clapping-push-up.gif', // Using GIF as thumbnail,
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
    id: 'deck_of_cards_pushups',
    name: {
      english: 'Deck of Cards Push Ups',
      korean: '카드덱 푸시업',
      romanization: 'kadeudek pusieoep'
    },
    description: {
      english: 'A bodyweight exercise program where the number of push-ups performed corresponds to the value of cards drawn from a shuffled deck, typically totaling around 244 push-ups',
      korean: '섞인 카드 덱에서 뽑은 카드의 값에 따라 수행하는 푸시업 수가 정해지는 맨몸 운동 프로그램으로, 일반적으로 총 244개의 푸시업'
    },
    targetMuscles: {
      primary: ['가슴근', '삼각근', '삼두근'],
      secondary: [],
      stabilizers: ['전거근', '복직근']
    },
    equipment: ['카드 덱', '운동 매트 (선택사항)'],
    category: 'isolation',
    bodyParts: ['가슴', '팔', '어깨'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Shuffle a standard deck of playing cards',
        'Draw cards one at a time',
        'Perform push-ups based on card value:',
        'Ace/Jack = 1 push-up',
        'Queen = 2 push-ups',
        'King = 3 push-ups',
        'Number cards = Face value (2-10)',
        'Jokers = Rest period'
      ],
      korean: [
        '표준 플레잉 카드 덱을 섞기',
        '카드를 하나씩 뽑기',
        '카드 값에 따라 푸시업 수행:',
        '에이스/잭 = 1개',
        '퀸 = 2개',
        '킹 = 3개',
        '숫자 카드 = 액면가 (2-10개)',
        '조커 = 휴식 시간'
      ]
    },
    sets: {
      recommended: '1덱 완료',
      beginner: '하프덱 또는 카드당 절반',
      intermediate: '1덱 완료',
      advanced: '2덱 또는 카드당 2배'
    },
    reps: {
      recommended: '~244개 (전체 덱)',
      beginner: '~122개 (절반)',
      intermediate: '~244개',
      advanced: '~488개 (2배)'
    },
    media: {
      gifUrl: './assets/exercise-gifs/pectorals/deck_of_cards_pushups.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/deck_of_cards_pushups.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/deck_of_cards_pushups.gif', // Using GIF as thumbnail,
    },
    tags: ['가슴', '팔', '맨몸', '중급', '지구력', '카드게임'],
    tips: {
      english: [
        'Not recommended as standalone long-term training program',
        'Best for improving push-up endurance',
        'Useful when equipment is unavailable',
        'Can assign different push-up types to card suits',
        'Adjust repetition volume based on fitness level'
      ],
      korean: [
        '독립적인 장기 훈련 프로그램으로는 권장하지 않음',
        '푸시업 지구력 향상에 최적',
        '장비가 없을 때 유용',
        '카드 무늬에 따라 다른 푸시업 유형 할당 가능',
        '체력 수준에 따라 반복 횟수 조정'
      ]
    },
    commonMistakes: {
      english: [
        'Using as primary training method',
        'Not adjusting difficulty for fitness level',
        'Poor push-up form due to fatigue',
        'Not taking adequate rest with jokers'
      ],
      korean: [
        '주요 훈련 방법으로 사용',
        '체력 수준에 맞게 난이도 조정하지 않음',
        '피로로 인한 잘못된 푸시업 폼',
        '조커로 충분한 휴식 취하지 않음'
      ]
    },
    alternatives: [
      'Regular Push-Ups',
      'Pyramid Push-Ups',
      'Timed Push-Up Sets'
    ]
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
      gifUrl: './assets/exercise-gifs/pectorals/decline-barbell-bench-press.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/decline-barbell-bench-press.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/decline-barbell-bench-press.gif', // Using GIF as thumbnail,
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
    id: 'decline_cable_fly',
    name: {
      english: 'Decline Cable Fly',
      korean: '디클라인 케이블 플라이',
      romanization: 'deikllain keibeul peullai'
    },
    description: {
      english: 'A lower chest isolation exercise using cables that provides constant tension throughout the range of motion with uniform resistance',
      korean: '운동 범위 전체에 걸쳐 일정한 긴장과 균일한 저항을 제공하는 케이블을 이용한 하부 가슴 고립 운동'
    },
    targetMuscles: {
      primary: ['대흉근 하부'],
      secondary: ['광배근', '능형근', '전면삼각근'],
      stabilizers: ['이두근', '복근', '하부등근']
    },
    equipment: ['케이블 머신', '디클라인 벤치', 'D자 핸들'],
    category: 'isolation',
    bodyParts: ['가슴'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        "Attach handles to lowest cable pulleys",
        "Position decline bench between cable towers",
        "Lie on bench with handles near chest",
        "Use neutral grip, arms spread to sides",
        "Keep slight elbow bend and core tight",
        "Pull handles together above lower sternum",
        "Slowly return to starting position"
      ],
      korean: [
        "가장 낮은 케이블 도르래에 핸들 연결하기",
        "케이블 타워 사이에 디클라인 벤치 위치시키기",
        "벤치에 누워 핸들을 가슴 근처에 두기",
        "중립 그립 사용, 팔을 양쪽으로 벌리기",
        "팔꿈치를 약간 굽히고 코어를 단단히 하기",
        "핸들을 하부 흉골 위로 모으기",
        "천천히 시작 자세로 돌아가기"
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '3세트',
      intermediate: '4세트',
      advanced: '4세트'
    },
    reps: {
      recommended: '10-20회',
      beginner: '10-12회',
      intermediate: '12-15회',
      advanced: '15-20회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/pectorals/decline-cable-fly.gif'},
    tags: ['가슴', '케이블', '고립운동', '중급자', '하부가슴'],
    tips: {
      english: [
        "Maintain moderate abdominal tightness",
        "Avoid gripping handles too tightly",
        "Don't smash hands together at contraction",
        "Maintain scapular retraction",
        "Keep slight elbow bend throughout movement"
      ],
      korean: [
        "적당한 복부 긴장 유지하기",
        "핸들을 너무 세게 잡지 않기",
        "수축 시 손을 강하게 부딪치지 않기",
        "견갑골 수축 유지하기",
        "운동 전체에 걸쳐 팔꿈치를 약간 굽히기"
      ]
    },
    commonMistakes: {
      english: [
        "Gripping handles too tightly",
        "Lack of scapular stability",
        "Too fast movement speed"
      ],
      korean: [
        "핸들을 너무 세게 잡기",
        "견갑골 안정성 부족",
        "너무 빠른 동작 속도"
      ]
    },
    alternatives: ['standing-decline-cable-fly', 'seated-single-arm-decline-cable-fly', 'dumbbell-decline-fly']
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
      gifUrl: './assets/exercise-gifs/pectorals/deficit-push-ups.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/deficit-push-ups.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/deficit-push-ups.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/pectorals/dips.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/dips.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/dips.gif', // Using GIF as thumbnail,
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
    id: 'dumbbell-close-grip-press',
    name: {
      english: 'Dumbbell Close Grip Press',
      korean: '덤벨 클로즈 그립 프레스',
      romanization: 'deombeol keullojeu geurib peuleseu'
    },
    description: {
      english: 'A compound resistance exercise that provides a more focused activation of the triceps brachii muscle with an emphasis on inner chest muscles',
      korean: '상완삼두근의 더 집중적인 활성화를 제공하고 내측 흉근에 중점을 두는 복합 저항 운동'
    },
    targetMuscles: {
      primary: ['흉근 (내측)', '상완삼두근'],
      secondary: ['전면 삼각근', '회전근개'],
      stabilizers: ['코어', '어깨 안정근']
    },
    equipment: ['덤벨', '평 벤치'],
    category: 'compound',
    bodyParts: ['가슴', '팔'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Lie on a flat bench with dumbbells',
        'Hold dumbbells close together near chest',
        'Press dumbbells upward until elbows are fully extended',
        'Hold briefly at top of movement',
        'Slowly lower dumbbells back to chest',
        'Keep dumbbells in contact throughout movement'
      ],
      korean: [
        '덤벨을 들고 평 벤치에 누우기',
        '가슴 근처에서 덤벨을 가깝게 잡기',
        '팔꿈치가 완전히 펴질 때까지 덤벨을 위로 밀기',
        '운동의 정점에서 잠시 유지',
        '천천히 덤벨을 가슴으로 다시 내리기',
        '운동 전반에 걸쳐 덤벨 접촉 유지'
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
      intermediate: '10-12회',
      advanced: '12-15회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/pectorals/dumbbell-close-grip-press.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/dumbbell-close-grip-press.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/dumbbell-close-grip-press.gif', // Using GIF as thumbnail,
    },
    tags: ['가슴', '덤벨', '복합운동', '중급자', '상완삼두근'],
    tips: {
      english: [
        'Squeeze the weights together',
        'Maintain dumbbells in contact during entire exercise',
        'Focus on chest muscle contraction',
        'Can use lighter weights due to increased muscle activation'
      ],
      korean: [
        '웨이트들을 함께 압착하기',
        '전체 운동 동안 덤벨 접촉 유지',
        '흉근 수축에 집중',
        '증가된 근육 활성화로 인해 더 가벼운 무게 사용 가능'
      ]
    },
    commonMistakes: {
      english: [
        'Losing dumbbell contact',
        'Using too heavy weights',
        'Poor elbow control',
        'Excessive arch in back'
      ],
      korean: [
        '덤벨 접촉 잃기',
        '너무 무거운 무게 사용',
        '잘못된 팔꿈치 제어',
        '등의 과도한 아치'
      ]
    },
    alternatives: ['diamond-push-ups', 'close-grip-bench-press', 'tricep-dips', 'overhead-tricep-extension']
  },
{
    id: 'finger_pushups',
    name: {
      english: 'Finger Push-Ups',
      korean: '손가락 푸시업',
      romanization: 'songarak pusieoep'
    },
    description: {
      english: 'An advanced progression of conventional push-ups performed on fingertips only, requiring exceptional stability and conditioning',
      korean: '손가락 끝으로만 수행하는 일반 푸시업의 고급 진행 운동으로, 뛰어난 안정성과 컨디셔닝이 필요'
    },
    targetMuscles: {
      primary: ['가슴근', '삼두근', '전면삼각근'],
      secondary: ['코어', '둔근', '전체삼각근'],
      stabilizers: ['전완근', '손가락굴곡근']
    },
    equipment: ['맨몸'],
    category: 'compound',
    bodyParts: ['가슴', '팔', '어깨'],
    difficulty: 'advanced',
    instructions: {
      english: [
        "Assume a plank position with only fingertips and toes touching the ground",
        "Bend elbows and lower body until several inches from the floor",
        "Push through fingertips to return to starting plank position"
      ],
      korean: [
        "손가락 끝과 발가락만 바닥에 닿는 플랭크 자세 취하기",
        "팔꿈치를 굽혀 바닥에서 몇 인치 떨어질 때까지 몸 내리기",
        "손가락 끝으로 밀어 시작 플랭크 자세로 돌아가기"
      ]
    },
    sets: {
      recommended: '1-3세트',
      beginner: '추천하지 않음',
      intermediate: '1-2세트',
      advanced: '2-3세트'
    },
    reps: {
      recommended: '1-8회',
      beginner: '추천하지 않음',
      intermediate: '1-3회',
      advanced: '3-8회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/pectorals/finger_pushups.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/finger_pushups.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/finger_pushups.gif', // Using GIF as thumbnail,
    },
    tags: ['가슴', '팔', '어깨', '맨몸', '복합운동', '전문가', '푸시업'],
    tips: {
      english: [
        "Work your way up to fingertip push-ups by conditioning your hands and muscles over time",
        "Perform mobility routine beforehand",
        "Use extreme caution due to high injury potential",
        "Only attempt after mastering regular push-ups"
      ],
      korean: [
        "시간을 두고 손과 근육을 단련하여 손가락 푸시업에 도달하기",
        "사전에 가동성 루틴 수행하기",
        "높은 부상 위험으로 인해 극도의 주의 사용",
        "일반 푸시업을 완전히 익힌 후에만 시도하기"
      ]
    },
    commonMistakes: {
      english: [
        "Performing without proper hand/muscle conditioning",
        "Incorrect form leading to finger/hand injuries",
        "Attempting without gradual progression"
      ],
      korean: [
        "적절한 손/근육 컨디셔닝 없이 수행",
        "잘못된 자세로 인한 손가락/손 부상",
        "점진적 진행 없이 바로 시도"
      ]
    },
    alternatives: ['regular-pushup', 'knuckle-pushup', 'incline-pushup']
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
      gifUrl: './assets/exercise-gifs/pectorals/floor-press.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/floor-press.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/floor-press.gif', // Using GIF as thumbnail,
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
    id: 'hex_press',
    name: {
      english: 'Hex Press',
      korean: '헥스 프레스',
      romanization: 'hekseu peuleseu'
    },
    description: {
      english: 'A variation of dumbbell bench press where both dumbbells remain in contact throughout the lift, targeting inner chest muscles',
      korean: '리프트 전체에 걸쳐 두 덤벨이 접촉을 유지하여 내측 가슴 근육을 타겟하는 덤벨 벤치 프레스의 변형'
    },
    targetMuscles: {
      primary: ['대흉근', '내측가슴근'],
      secondary: ['전면삼각근', '측면삼각근', '삼두근'],
      stabilizers: ['전거근', '코어']
    },
    equipment: ['덤벨 (육각형 선호)', '플랫 또는 인클라인 벤치'],
    category: 'isolation',
    bodyParts: ['가슴'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        "Lie flat on bench with back pressed down",
        "Grab dumbbells with neutral grip",
        "Place dumbbells together on chest",
        "Lift weights horizontally to shoulder level, keeping dumbbells in contact",
        "Press dumbbells back down to chest",
        "Repeat for desired repetitions"
      ],
      korean: [
        "등을 눌러 벤치에 평평하게 누우기",
        "중립 그립으로 덤벨 잡기",
        "덤벨을 가슴에 함께 놓기",
        "덤벨을 접촉 상태로 유지하며 어깨 높이까지 수평으로 들어올리기",
        "덤벨을 가슴으로 다시 눌러 내리기",
        "원하는 반복 횟수만큼 반복하기"
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '3세트',
      intermediate: '4세트',
      advanced: '4세트'
    },
    reps: {
      recommended: '8-15회',
      beginner: '8-10회',
      intermediate: '10-12회',
      advanced: '12-15회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/pectorals/hex_press.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/hex_press.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/hex_press.gif', // Using GIF as thumbnail,
    },
    tags: ['가슴', '덤벨', '고립운동', '중급자', '내측가슴'],
    tips: {
      english: [
        "Perform after other chest exercises",
        "Maintain constant contact between dumbbells",
        "Use controlled, deliberate movements",
        "Lower injury risk compared to traditional bench press"
      ],
      korean: [
        "다른 가슴 운동 후에 수행",
        "덤벨 간 지속적인 접촉 유지",
        "통제되고 신중한 움직임 사용",
        "전통적인 벤치 프레스에 비해 낮은 부상 위험"
      ]
    },
    commonMistakes: {
      english: [
        "Losing contact between dumbbells",
        "Using too much weight",
        "Rushing the movement"
      ],
      korean: [
        "덤벨 간 접촉 잃기",
        "너무 많은 무게 사용",
        "동작을 서두르기"
      ]
    },
    alternatives: ['dumbbell-bench-press', 'incline-hex-press', 'cable-fly']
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
      gifUrl: './assets/exercise-gifs/pectorals/incline-barbell-bench-press.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/incline-barbell-bench-press.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/incline-barbell-bench-press.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/pectorals/incline-dumbbell-fly.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/incline-dumbbell-fly.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/incline-dumbbell-fly.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/pectorals/incline-push-up.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/incline-push-up.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/incline-push-up.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/pectorals/knee-push-up.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/knee-push-up.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/knee-push-up.gif', // Using GIF as thumbnail,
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
    id: 'knuckle_pushups',
    name: {
      english: 'Knuckle Push-Ups',
      korean: '너클 푸시업',
      romanization: 'neokeul pusieoep'
    },
    description: {
      english: 'A compound bodyweight exercise similar to traditional push-ups, but performed on knuckles instead of palms for increased range of motion and hand conditioning',
      korean: '일반적인 푸시업과 비슷하지만 손바닥 대신 주먹으로 수행하여 운동 범위를 늘리고 손을 단련하는 복합 맨몸 운동'
    },
    targetMuscles: {
      primary: ['가슴근', '삼두근', '전면삼각근'],
      secondary: ['전거근', '코어'],
      stabilizers: ['중간삼각근', '손목근육']
    },
    equipment: ['맨몸'],
    category: 'compound',
    bodyParts: ['가슴', '팔', '어깨'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        "Form hands into tight fists",
        "Position fists on ground, thumbs pointing towards ribcage",
        "Maintain standard push-up body alignment",
        "Lower body until chest nearly touches ground",
        "Push back up to starting position"
      ],
      korean: [
        "손을 단단히 주먹 쥐기",
        "주먹을 바닥에 대고, 엄지손가락이 갈비뼈 쪽을 향하게 하기",
        "표준 푸시업 몸 정렬 유지하기",
        "가슴이 거의 바닥에 닿을 때까지 몸 내리기",
        "시작 자세로 밀어 올리기"
      ]
    },
    sets: {
      recommended: '2-4세트',
      beginner: '2세트',
      intermediate: '3세트',
      advanced: '4세트'
    },
    reps: {
      recommended: '8-25회',
      beginner: '5-8회',
      intermediate: '8-15회',
      advanced: '15-25회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/pectorals/knuckle_pushups.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/knuckle_pushups.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/knuckle_pushups.gif', // Using GIF as thumbnail,
    },
    tags: ['가슴', '팔', '어깨', '맨몸', '복합운동', '중급자', '푸시업'],
    tips: {
      english: [
        "Provides larger range of motion compared to standard push-ups",
        "Beneficial for martial artists and contact sport athletes",
        "Can help condition hand tissues and reinforce wrist joints",
        "Start on softer surfaces if needed"
      ],
      korean: [
        "일반 푸시업보다 더 큰 운동 범위 제공",
        "무술가와 접촉 스포츠 선수에게 유익",
        "손 조직을 단련하고 손목 관절을 강화하는 데 도움",
        "필요하면 부드러운 표면에서 시작하기"
      ]
    },
    commonMistakes: {
      english: [
        "Losing balance on knuckles",
        "Applying too much pressure causing hand pain",
        "Improper wrist alignment"
      ],
      korean: [
        "주먹 위에서 균형 잃기",
        "과도한 압력을 가해 손 통증 유발",
        "부적절한 손목 정렬"
      ]
    },
    alternatives: ['regular-pushup', 'block-pushup', 'chair-dips']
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
      gifUrl: './assets/exercise-gifs/pectorals/parallel-dips.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/parallel-dips.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/parallel-dips.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/pectorals/pec-deck.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/pec-deck.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/pec-deck.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/pectorals/pin-press.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/pin-press.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/pin-press.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/pectorals/plyometric-push-up.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/plyometric-push-up.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/plyometric-push-up.gif', // Using GIF as thumbnail,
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
    id: 'push-ups-with-rotation',
    name: {
      english: 'Push-ups with Rotation',
      korean: '로테이션 푸시업',
      romanization: 'roteisyeon pusieop'
    },
    description: {
      english: 'A compound exercise that combines a traditional push-up with a rotational movement, adding complexity to the standard push-up by incorporating a side rotation during the movement',
      korean: '전통적인 푸시업에 회전 동작을 결합한 복합 운동으로, 동작 중 옆으로 회전을 포함하여 표준 푸시업에 복잡성을 추가'
    },
    targetMuscles: {
      primary: ['흉근', '상완삼두근', '삼각근', '회전근개'],
      secondary: ['코어', '대퇴사두근', '둔근', '햄스트링'],
      stabilizers: ['복직근', '복사근', '복횡근']
    },
    equipment: ['맨몸'],
    category: 'compound',
    bodyParts: ['가슴', '팔', '어깨', '코어'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Start in a plank position with hands slightly wider than shoulder-width apart',
        'Perform a standard push-up',
        'At the top of the push-up, rotate the body to one side',
        'Lift one hand towards the sky',
        'Lower hand back to ground',
        'Repeat on opposite side, alternating with each repetition'
      ],
      korean: [
        '손을 어깨 너비보다 약간 넓게 하여 플랭크 자세로 시작',
        '표준 푸시업 수행',
        '푸시업 최고점에서 몸을 한쪽으로 회전',
        '한 손을 하늘로 들어올리기',
        '손을 다시 바닥으로 내리기',
        '각 반복마다 반대쪽으로 번갈아 반복'
      ]
    },
    sets: {
      recommended: '3세트',
      beginner: '2세트',
      intermediate: '3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '8-12회 (각 방향)',
      beginner: '6-8회 (각 방향)',
      intermediate: '8-12회 (각 방향)',
      advanced: '12-15회 (각 방향)'
    },
    media: {
      gifUrl: './assets/exercise-gifs/pectorals/push-ups-with-rotation.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/push-ups-with-rotation.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/push-ups-with-rotation.gif', // Using GIF as thumbnail,
    },
    tags: ['가슴', '푸시업', '로테이션', '중급', '코어'],
    tips: {
      english: [
        'Maintain a stable plank position',
        'Engage core muscles',
        'Rotate fully to each side',
        'Control the movement'
      ],
      korean: [
        '안정적인 플랭크 자세 유지',
        '코어 근육 긴장',
        '각 방향으로 완전히 회전',
        '움직임 통제'
      ]
    },
    commonMistakes: {
      english: [
        'Not maintaining a stable plank position',
        'Rushing through the exercise',
        'Insufficient rotation',
        'Placing hands too close together'
      ],
      korean: [
        '안정적인 플랭크 자세 유지하지 않음',
        '운동을 급하게 수행',
        '불충분한 회전',
        '손을 너무 가깝게 놓기'
      ]
    },
    alternatives: ['t-push-up', 'standard-push-up', 'side-plank', 'mountain-climbers']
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
      gifUrl: './assets/exercise-gifs/pectorals/resistance-band-push-up.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/resistance-band-push-up.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/resistance-band-push-up.gif', // Using GIF as thumbnail,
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
    id: 'single-arm-dumbbell-press',
    name: {
      english: 'Single Arm Dumbbell Press',
      korean: '원암 덤벨 프레스',
      romanization: 'wonam deombel peuleseu'
    },
    description: {
      english: 'A compound shoulder exercise targeting 전면삼각근, 어깨',
      korean: '전면삼각근, 어깨을 대상으로 하는 어깨 복합 운동'
    },
    targetMuscles: {
      primary: ['전면삼각근', '어깨'],
      secondary: ['삼두근', '코어'],
      stabilizers: ['코어']
    },
    equipment: ['덤벨'],
    category: 'compound',
    bodyParts: ['어깨', '팔'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Set up in proper starting position',
        'Perform the movement with controlled form',
        'Focus on shoulder muscle engagement',
        'Return to starting position with control'
      ],
      korean: [
        '적절한 시작 자세로 준비',
        '통제된 동작으로 운동 수행',
        '어깨 근육 참여에 집중',
        '통제하며 시작 자세로 돌아가기'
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
      beginner: '10-12회',
      intermediate: '8-10회',
      advanced: '6-8회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/pectorals/single-arm-dumbbell-press.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/single-arm-dumbbell-press.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/single-arm-dumbbell-press.gif', // Using GIF as thumbnail,
    },
    tags: ['어깨', '팔', '복합운동', '중급', '덤벨'],
    tips: {
      english: [
        'Maintain proper shoulder alignment',
        'Avoid using momentum',
        'Focus on controlled movement',
        'Keep core engaged throughout'
      ],
      korean: [
        '올바른 어깨 정렬 유지',
        '반동 사용 금지',
        '통제된 움직임에 집중',
        '전체 동작에서 코어 참여'
      ]
    },
    commonMistakes: {
      english: [
        'Using too much weight',
        'Poor shoulder posture',
        'Rushing through the movement',
        'Neglecting warm-up'
      ],
      korean: [
        '너무 무거운 중량 사용',
        '잘못된 어깨 자세',
        '동작을 서두르기',
        '워밍업 소홀'
      ]
    },
    alternatives: []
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
      gifUrl: './assets/exercise-gifs/pectorals/smith-bench-press.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/smith-bench-press.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/smith-bench-press.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/pectorals/sphinx-push-up.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/sphinx-push-up.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/sphinx-push-up.gif', // Using GIF as thumbnail,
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
    id: 'suicide_grip_bench_press',
    name: {
      english: 'Suicide Grip Bench Press',
      korean: '수사이드 그립 벤치 프레스',
      romanization: 'susaideu geurip benchi peuleseu'
    },
    description: {
      english: 'A variation of the standard bench press where the thumb is not wrapped around the barbell, creating a "thumb-less" or "false" grip with increased injury risk',
      korean: '엄지손가락을 바벨에 감지 않아 "엄지 없는" 또는 "거짓" 그립을 만드는 표준 벤치 프레스 변형으로, 부상 위험이 증가'
    },
    targetMuscles: {
      primary: ['가슴근'],
      secondary: ['삼두근', '전삼각근'],
      stabilizers: ['전완근 (감소된 개입)']
    },
    equipment: ['바벨', '벤치', '손목 랩 (선택사항)'],
    category: 'compound',
    bodyParts: ['가슴', '팔', '어깨'],
    difficulty: 'advanced',
    instructions: {
      english: [
        'Position thumb perpendicular to other fingers',
        'Rest bar more forward in the palm',
        'Keep elbows tucked closer to body',
        'Lower bar to chest with extreme caution',
        'Press up while maintaining secure grip',
        'Use spotter for safety'
      ],
      korean: [
        '엄지손가락을 다른 손가락에 수직으로 위치',
        '바를 손바닥에서 더 앞쪽에 위치',
        '팔꿈치를 몸에 더 가깝게 유지',
        '극도로 조심하며 바를 가슴으로 낮추기',
        '안전한 그립을 유지하며 위로 밀기',
        '안전을 위해 보조자 사용'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '권장하지 않음',
      intermediate: '3세트 (주의)',
      advanced: '3-4세트 (극도의 주의)'
    },
    reps: {
      recommended: '6-10회',
      beginner: '권장하지 않음',
      intermediate: '8-10회',
      advanced: '6-8회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/pectorals/suicide_grip_bench_press.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/suicide_grip_bench_press.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/suicide_grip_bench_press.gif', // Using GIF as thumbnail,
    },
    tags: ['가슴', '팔', '복합운동', '고급', '위험', '특수그립'],
    tips: {
      english: [
        'Greater comfort for some lifters',
        'Reduced elbow flaring',
        'More neutral wrist positioning',
        'USE WITH EXTREME CAUTION',
        'Always use a spotter'
      ],
      korean: [
        '일부 리프터에게 더 편안함',
        '팔꿈치 벌어짐 감소',
        '더 중립적인 손목 위치',
        '극도의 주의로 사용',
        '항상 보조자 사용'
      ]
    },
    commonMistakes: {
      english: [
        'Risk of dropping the barbell',
        'Reduced forearm muscle engagement',
        'Excessive elbow tucking',
        'Using without proper experience'
      ],
      korean: [
        '바벨을 떨어뜨릴 위험',
        '전완근 참여 감소',
        '과도한 팔꿈치 끌어당김',
        '적절한 경험 없이 사용'
      ]
    },
    alternatives: [
      'Regular Bench Press',
      'Close Grip Bench Press',
      'Dumbbell Bench Press'
    ]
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
      gifUrl: './assets/exercise-gifs/pectorals/svend-press.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/svend-press.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/svend-press.gif', // Using GIF as thumbnail,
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
    id: 'tempo_bench_press',
    name: {
      english: 'Tempo Bench Press',
      korean: '템포 벤치 프레스',
      romanization: 'tempo benchi peuleseu'
    },
    description: {
      english: 'A bench press variation that alters the timing of eccentric and concentric movements, typically using a 3010 tempo (3 seconds lowering, 1 second lifting) to enhance muscle activation and time under tension',
      korean: '편심성과 동심성 움직임의 타이밍을 변화시킨 벤치 프레스 변형으로, 일반적으로 3010 템포(3초 낮추기, 1초 올리기)를 사용하여 근육 활성화와 긴장 시간을 향상'
    },
    targetMuscles: {
      primary: ['가슴근', '삼두근', '삼각근'],
      secondary: ['팔 근육', '몸통 근육'],
      stabilizers: ['코어']
    },
    equipment: ['바벨', '벤치'],
    category: 'compound',
    bodyParts: ['가슴', '팔', '어깨'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Lie on a bench with barbell',
        'Lower bar to chest over 3 seconds (eccentric phase)',
        'Pause briefly at bottom',
        'Press bar up quickly in 1 second (concentric phase)',
        'Repeat without pausing between reps'
      ],
      korean: [
        '벤치에 누워 바벨 잡기',
        '3초에 걸쳐 바를 가슴으로 낮추기 (편심성 단계)',
        '바닥에서 잠깐 정지',
        '1초에 빠르게 바를 위로 밀어 올리기 (동심성 단계)',
        '반복 사이에 정지하지 않고 반복'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '3세트',
      intermediate: '4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '4-12회',
      beginner: '8-12회',
      intermediate: '6-10회',
      advanced: '4-8회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/pectorals/tempo_bench_press.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/tempo_bench_press.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/tempo_bench_press.gif', // Using GIF as thumbnail,
    },
    tags: ['가슴', '팔', '복합운동', '중급', '템포', '시간압박'],
    tips: {
      english: [
        'Enhances muscle activation through controlled movement',
        'Increases time under tension for muscle growth',
        'Improves bar control and stability',
        'Tempo appears as four consecutive numbers: eccentric, rest, concentric, pause'
      ],
      korean: [
        '통제된 움직임을 통해 근육 활성화 향상',
        '근육 성장을 위한 긴장 시간 증가',
        '바 컨트롤과 안정성 향상',
        '템포는 네 개의 연속 숫자로 표시: 편심성, 휴식, 동심성, 정지'
      ]
    },
    commonMistakes: {
      english: [
        'Inconsistent tempo timing',
        'Bouncing bar off chest',
        'Poor bar path control',
        'Rushing through eccentric phase'
      ],
      korean: [
        '일관성 없는 템포 타이밍',
        '가슴에서 바를 튕기기',
        '바 경로 컨트롤 부족',
        '편심성 단계를 급하게 진행'
      ]
    },
    alternatives: [
      'Regular Bench Press',
      'Dumbbell Bench Press',
      'Incline Bench Press'
    ]
  },

  // Exercises from pages 60-69 (systematic extraction continuation)
  {
    id: 'tempo_squats',
    name: {
      english: 'Tempo Squats',
      korean: '템포 스쿼트',
      romanization: 'tempo seukwoteu'
    },
    description: {
      english: 'Conventional barbell back squats performed with the eccentric or descending portion of the movement slowed down to a predetermined length of time, typically 4 seconds',
      korean: '편심성 또는 하강 부분을 미리 정해진 시간(일반적으로 4초)으로 천천히 수행하는 기존 바벨 백 스쿼트'
    },
    targetMuscles: {
      primary: ['대퇴사두근', '햄스트링', '둔근'],
      secondary: ['코어'],
      stabilizers: ['척추기립근']
    },
    equipment: ['바벨', '스쿼트 랙'],
    category: 'compound',
    bodyParts: ['다리', '둔근'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Set up like a conventional back squat',
        'Descend slowly over a predetermined time (typically 4 seconds)',
        'Move hips and knees simultaneously',
        'Avoid pausing in the middle of the movement',
        'Maintain even, controlled descent',
        'Return to starting position'
      ],
      korean: [
        '기존 백 스쿼트처럼 설정',
        '미리 정해진 시간(일반적으로 4초)에 걸쳐 천천히 하강',
        '고관절과 무릎을 동시에 움직이기',
        '동작 중간에 정지하지 않기',
        '균등하고 통제된 하강 유지',
        '시작 자세로 복귀'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '3세트',
      intermediate: '4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '6-10회',
      beginner: '8-10회',
      intermediate: '6-8회',
      advanced: '5-8회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/pectorals/tempo_bench_press.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/tempo_bench_press.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/tempo_bench_press.gif', // Using GIF as thumbnail,
    },
    tags: ['다리', '둔근', '복합운동', '중급', '템포', '시간압박'],
    tips: {
      english: [
        'Increased time under tension for muscle development',
        'Improved exercise mechanics and biomechanical awareness',
        'Diagnostic tool for biomechanical issues',
        'Tempo notation: 4010 means 4 seconds eccentric, 0 pause, 1 second concentric, 0 between reps'
      ],
      korean: [
        '근육 발달을 위한 긴장 시간 증가',
        '운동 역학과 생체역학적 인식 향상',
        '생체역학적 문제에 대한 진단 도구',
        '템포 표기법: 4010은 편심성 4초, 정지 0초, 동심성 1초, 반복 간 0초 의미'
      ]
    },
    commonMistakes: {
      english: [
        'Braking at the knee',
        'Moving hips and knees independently',
        'Failing to maintain consistent tempo',
        'Inconsistent timing throughout set'
      ],
      korean: [
        '무릎에서 제동',
        '고관절과 무릎을 독립적으로 움직임',
        '일정한 템포 유지 실패',
        '세트 전반에 걸친 일관성 없는 타이밍'
      ]
    },
    alternatives: [
      'Regular Squat',
      'Pause Squats',
      'Box Squats'
    ]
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
      gifUrl: './assets/exercise-gifs/pectorals/weighted-push-up.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/weighted-push-up.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/weighted-push-up.gif', // Using GIF as thumbnail,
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
    id: 'wide_grip_bench_press',
    name: {
      english: 'Wide Grip Bench Press',
      korean: '와이드 그립 벤치 프레스',
      romanization: 'waideu geurip benchi peuleseu'
    },
    description: {
      english: 'A variation of traditional bench press with hands placed wider than shoulder width, focusing on enhanced pectoral muscle activation',
      korean: '어깨보다 넓게 손을 위치시킨 전통적인 벤치 프레스의 변형으로, 강화된 가슴근 활성화에 집중하는 운동'
    },
    targetMuscles: {
      primary: ['대흉근', '소흉근'],
      secondary: ['삼두근', '전거근', '전면삼각근'],
      stabilizers: ['중간및후면삼각근', '이두근', '복근', '둔근']
    },
    equipment: ['바벨', '플랫 벤치'],
    category: 'compound',
    bodyParts: ['가슴'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        "Lie flat on bench with shoulder blades retracted",
        "Arch back slightly while maintaining contact with bench",
        "Place hands 1.5-2x shoulder width apart",
        "Unrack barbell",
        "Lower bar to mid-chest/sternum",
        "Press bar upward until arms are nearly fully extended",
        "Repeat for desired repetitions"
      ],
      korean: [
        "견갑골을 수축하고 벤치에 평평하게 누우기",
        "벤치와 접촉을 유지하면서 등을 약간 아치하기",
        "어깨 너비의 1.5-2배로 손 위치시키기",
        "바벨 언랙하기",
        "바를 가슴 중간/흉골까지 내리기",
        "팔이 거의 완전히 신전될 때까지 바 위로 누르기",
        "원하는 반복 횟수만큼 반복하기"
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '3세트',
      intermediate: '4세트',
      advanced: '4세트'
    },
    reps: {
      recommended: '6-10회',
      beginner: '6-8회',
      intermediate: '8-10회',
      advanced: '10-12회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/pectorals/wide_grip_bench_press.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/wide_grip_bench_press.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/wide_grip_bench_press.gif', // Using GIF as thumbnail,
    },
    tags: ['가슴', '바벨', '복합운동', '중급자', '와이드그립'],
    tips: {
      english: [
        "Wider grip provides more stable base",
        "Reduces range of motion compared to standard bench",
        "Allows lifting slightly heavier weights",
        "Focus on proper hand placement for optimal muscle engagement"
      ],
      korean: [
        "와이드 그립이 더 안정적인 기반 제공",
        "표준 벤치에 비해 운동 범위 감소",
        "약간 더 무거운 무게 들기 허용",
        "최적의 근육 활성화를 위한 적절한 손 위치에 집중"
      ]
    },
    commonMistakes: {
      english: [
        "Excessively wide grip (beyond twice shoulder width)",
        "Using suicide grip (thumbless grip)",
        "Poor form compromising safety"
      ],
      korean: [
        "과도하게 넓은 그립 (어깨 너비의 2배 이상)",
        "수어사이드 그립 (엄지 없는 그립) 사용",
        "안전을 해치는 잘못된 자세"
      ]
    },
    alternatives: ['standard-bench-press', 'dumbbell-bench-press', 'incline-bench-press']
  },
{
    id: 'anderson_squat',
    name: {
      english: 'Anderson Squat (Bottom Up Squat)',
      korean: '앤더슨 스쿼트 (바텀업 스쿼트)',
      romanization: 'aendeoseun seukwoteul (bateomeoep seukwoteul)'
    },
    description: {
      english: 'A squat variation where the lifter begins from the bottom position with the barbell resting on low rack pins, emphasizing the concentric phase',
      korean: '바벨이 낮은 랙 핀에 놓인 바닥 위치에서 시작하여 동심성 단계를 강조하는 스쿼트 변형'
    },
    targetMuscles: {
      primary: ['후방연쇄근육', '대퇴사두근'],
      secondary: ['코어'],
      stabilizers: ['고관절', '다리안정근']
    },
    equipment: ['바벨', '웨이트 플레이트', '파워 랙 또는 스쿼트 랙'],
    category: 'compound',
    bodyParts: ['다리'],
    difficulty: 'advanced',
    instructions: {
      english: [
        "Set safety bars at lowest squat depth",
        "Position barbell on lowest rack pins",
        "Squat under the bar in starting position",
        "Explosively drive upward to full leg extension",
        "Slowly lower barbell back to rack pins"
      ],
      korean: [
        "안전바를 가장 낮은 스쿼트 깊이로 설정하기",
        "바벨을 가장 낮은 랙 핀에 위치시키기",
        "시작 자세에서 바 아래로 스쿼트하기",
        "완전한 다리 신전까지 폭발적으로 밀어올리기",
        "천천히 바벨을 랙 핀으로 다시 내리기"
      ]
    },
    sets: {
      recommended: '3-5세트',
      beginner: '추천하지 않음',
      intermediate: '3세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '3-6회',
      beginner: '추천하지 않음',
      intermediate: '3-4회',
      advanced: '4-6회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/quadriceps/anderson_squat.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/anderson_squat.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/anderson_squat.gif', // Using GIF as thumbnail,
    },
    tags: ['다리', '바벨', '복합운동', '고급자', '폭발력'],
    tips: {
      english: [
        "Maintain proper squat form",
        "Focus on explosive concentric phase",
        "Take a pause between repetitions",
        "Start with lighter weights (around half of traditional back squat)"
      ],
      korean: [
        "적절한 스쿼트 자세 유지",
        "폭발적인 동심성 단계에 집중",
        "반복 사이에 멈춤 취하기",
        "가벼운 무게로 시작 (전통적인 백 스쿼트의 약 절반)"
      ]
    },
    commonMistakes: {
      english: [
        "Insufficient squat depth",
        "Using excessive weight",
        "Bouncing between repetitions"
      ],
      korean: [
        "부족한 스쿼트 깊이",
        "과도한 무게 사용",
        "반복 간 바운싱"
      ]
    },
    alternatives: ['bottom-up-front-squat', 'traditional-back-squat', 'pause-squat']
  },
{
    id: 'barbell_squat',
    name: {
      english: 'Barbell Squat',
      korean: '바벨 스쿼트',
      romanization: 'babeol seukwoteu'
    },
    description: {
      english: 'The cornerstone of many strength building or bodybuilding training programs, referred to as the "king of lifts"',
      korean: '많은 근력 향상이나 보디빌딩 훈련 프로그램의 초석으로, "운동의 왕"이라고 불림'
    },
    targetMuscles: {
      primary: ['대퇴사두근', '햄스트링', '둔근'],
      secondary: ['고관절굴곡근', '종아리', '허리'],
      stabilizers: ['척추기립근', '복근', '복사근']
    },
    equipment: ['바벨', '중량판', '스쿼트 랙'],
    category: 'compound',
    bodyParts: ['다리', '둔근', '코어'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Position barbell on upper back/shoulders',
        'Maintain neutral spine throughout movement',
        'Ensure knees track outward (avoid knee valgus)',
        'Lower hips and knees simultaneously',
        'Keep heels grounded',
        'Controlled, slow descent',
        'Drive through heels to return to starting position'
      ],
      korean: [
        '바벨을 어깨 위쪽/등에 위치',
        '동작 전반에 걸쳐 중립적인 척추 유지',
        '무릎이 바깥쪽으로 향하도록 (무릎 내반 피하기)',
        '고관절과 무릎을 동시에 낮추기',
        '발뒤꿈치를 바닥에 유지',
        '통제되고 천천히 하강',
        '발뒤꿈치로 밀어 시작 자세로 복귀'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '3세트',
      intermediate: '4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '3-20회',
      beginner: '8-12회',
      intermediate: '6-10회',
      advanced: '3-8회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/quadriceps/barbell_squat.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/barbell_squat.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/barbell_squat.gif', // Using GIF as thumbnail,
    },
    tags: ['다리', '둔근', '복합운동', '중급', '스쿼트', '기본운동'],
    tips: {
      english: [
        'Highly effective lower body exercise',
        'Significant caloric expenditure',
        'Improves athletic abilities',
        'Develops muscle strength and stability',
        'Conservative weight selection recommended'
      ],
      korean: [
        '매우 효과적인 하체 운동',
        '상당한 칼로리 소모',
        '운동 능력 향상',
        '근력과 안정성 발달',
        '보수적인 중량 선택 권장'
      ]
    },
    commonMistakes: {
      english: [
        'Using excessive weight',
        'Lifting heels during squat',
        'Dive-bombing (descending too rapidly)',
        'Poor knee tracking'
      ],
      korean: [
        '과도한 중량 사용',
        '스쿼트 중 발뒤꿈치 들기',
        '다이브-밤빙 (너무 빠른 하강)',
        '잘못된 무릎 추적'
      ]
    },
    alternatives: [
      'Front Squat',
      'Goblet Squat',
      'Leg Press'
    ]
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
      gifUrl: './assets/exercise-gifs/quadriceps/barbell-sumo-squat.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/barbell-sumo-squat.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/barbell-sumo-squat.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/quadriceps/bulgarian-split-squat.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/bulgarian-split-squat.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/bulgarian-split-squat.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/quadriceps/deficit-reverse-lunge.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/deficit-reverse-lunge.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/deficit-reverse-lunge.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/quadriceps/dumbbell-front-squat.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/dumbbell-front-squat.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/dumbbell-front-squat.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/quadriceps/dumbbell-hack-squat.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/dumbbell-hack-squat.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/dumbbell-hack-squat.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/quadriceps/dumbbell-squat.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/dumbbell-squat.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/dumbbell-squat.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/quadriceps/dumbbell-sumo-squat.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/dumbbell-sumo-squat.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/dumbbell-sumo-squat.gif', // Using GIF as thumbnail,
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
    id: 'frog-squat',
    name: {
      english: 'Frog Squat',
      korean: '프로그 스쿼트',
      romanization: 'peulogeu seukwoteu'
    },
    description: {
      english: 'A functional bodyweight squat variation that helps improve squat depth, knee and ankle mobility, and lower body strength with reduced lower back injury risk',
      korean: '스쿼트 깊이, 무릎과 발목 가동성, 하체 근력을 향상시키고 하부 허리 부상 위험을 줄이는 기능적 자중 스쿼트 변형'
    },
    targetMuscles: {
      primary: ['대퇴사두근', '둔근'],
      secondary: ['햄스트링', '종아리', '고관절 내전근', '고관절 굴근'],
      stabilizers: ['복근', '등근육', '코어']
    },
    equipment: ['맨몸'],
    category: 'compound',
    bodyParts: ['다리', '둔부'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Stand with feet wider than shoulder-width apart',
        'Rotate feet outward 10-30 degrees',
        'Slowly lower into a full squat position',
        'Extend arms forward, bringing elbows inside knees',
        'Bring hands together in a praying pose',
        'Push through heels, raise hips until body is parallel to floor',
        'Maintain slight knee bend throughout movement',
        'Return to starting position'
      ],
      korean: [
        '발을 어깨너비보다 넓게 벌리고 서기',
        '발을 10-30도 바깥쪽으로 회전',
        '천천히 완전한 스쿼트 자세로 내려가기',
        '팔을 앞으로 펴고 팔꿈치를 무릎 안쪽에',
        '기도하는 자세로 손을 모으기',
        '발꿈치로 밀어 몸이 바닥과 평행할 때까지 엉덩이 올리기',
        '운동 전반에 걸쳐 약간의 무릎 굽힘 유지',
        '시작 위치로 돌아가기'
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
      intermediate: '12-15회',
      advanced: '15-20회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/quadriceps/frog-squat.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/frog-squat.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/frog-squat.gif', // Using GIF as thumbnail,
    },
    tags: ['다리', '맨몸', '복합운동', '초급자', '가동성', '기능성'],
    tips: {
      english: [
        'Only go down as low as your ankles permit without pain',
        'Use a mirror to check form',
        'Progressively train to increase squat depth',
        'Keep heels on ground'
      ],
      korean: [
        '통증 없이 발목이 허용하는 범위까지만 내려가기',
        '폼 확인을 위해 거울 사용',
        '스쿼트 깊이 증가를 위해 점진적 훈련',
        '발꿈치를 바닥에 유지'
      ]
    },
    commonMistakes: {
      english: [
        'Lifting heels',
        'Inward buckling of knees',
        'Arching back',
        'Fully extending knees at top of movement'
      ],
      korean: [
        '발꿈치 들어올리기',
        '무릎이 안쪽으로 굽히기',
        '등 아치하기',
        '움직임 정점에서 무릎을 완전히 펴기'
      ]
    },
    alternatives: ['goblet-squat', 'sumo-squat', 'deep-squat', 'plie-squat']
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
      gifUrl: './assets/exercise-gifs/quadriceps/front-squat.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/front-squat.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/front-squat.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/quadriceps/goblet-squat.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/goblet-squat.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/goblet-squat.gif', // Using GIF as thumbnail,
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
    id: 'hack_squat',
    name: {
      english: 'Hack Squat',
      korean: '핵 스쿼트',
      romanization: 'haek seukwoteul'
    },
    description: {
      english: 'A lower body compound movement performed on a machine with highly effective focus on quadriceps and patellar joint extension',
      korean: '대퇴사두근과 슬개골 관절 신전에 매우 효과적으로 집중하는 머신에서 수행하는 하체 복합 운동'
    },
    targetMuscles: {
      primary: ['대퇴사두근', '둔근', '햄스트링'],
      secondary: ['종아리', '고관절굴곡근'],
      stabilizers: ['복근', '척추기립근']
    },
    equipment: ['핵 스쿼트 머신'],
    category: 'compound',
    bodyParts: ['다리'],
    difficulty: 'beginner',
    instructions: {
      english: [
        "Position feet slightly narrower than shoulder-width",
        "Place feet angled outward on machine's footrest",
        "Position back against padded shoulder support",
        "Bend hips and knees simultaneously",
        "Descend until hips are parallel or below parallel to knees",
        "Drive feet into footrest, extending knees and hips",
        "Return to starting position"
      ],
      korean: [
        "발을 어깨보다 약간 좁게 위치시키기",
        "발을 머신의 발받침에 바깥쪽으로 각도를 두어 놓기",
        "등을 패드가 있는 어깨 지지대에 대기",
        "엉덩이와 무릎을 동시에 굽히기",
        "엉덩이가 무릎과 평행하거나 아래까지 하강하기",
        "발을 발받침으로 밀어 무릎과 엉덩이 신전하기",
        "시작 자세로 돌아가기"
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '3세트',
      intermediate: '4세트',
      advanced: '4세트'
    },
    reps: {
      recommended: '8-12회',
      beginner: '8-10회',
      intermediate: '10-12회',
      advanced: '12-15회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/quadriceps/hack_squat.gif'},
    tags: ['다리', '머신', '복합운동', '초급자', '대퇴사두근'],
    tips: {
      english: [
        "Maintain neutral spine",
        "Squeeze glutes throughout movement",
        "Perform in slow, controlled manner",
        "Novice-friendly with low injury risk"
      ],
      korean: [
        "중립적인 척추 유지",
        "운동 전체에 걸쳐 둔근 조이기",
        "천천히 통제된 방식으로 수행",
        "초보자 친화적이며 낮은 부상 위험"
      ]
    },
    commonMistakes: {
      english: [
        "Internally rotating knees and feet",
        "Bouncing at bottom of repetition",
        "Not maintaining proper foot position"
      ],
      korean: [
        "무릎과 발을 안쪽으로 회전",
        "반복 바닥에서 바운싱",
        "적절한 발 위치 유지하지 않기"
      ]
    },
    alternatives: ['leg-press', 'goblet-squat', 'front-squat']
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
      gifUrl: './assets/exercise-gifs/quadriceps/hack-squat.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/hack-squat.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/hack-squat.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/quadriceps/half-knee-bends.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/half-knee-bends.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/half-knee-bends.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/quadriceps/kettlebell-squat-clean.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/kettlebell-squat-clean.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/kettlebell-squat-clean.gif', // Using GIF as thumbnail,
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
    id: 'kneeling_squat',
    name: {
      english: 'Kneeling Squat',
      korean: '니링 스쿼트',
      romanization: 'niling seukwoteu'
    },
    description: {
      english: 'A specialized leg exercise that isolates upper leg muscle groups with reduced range of motion, performed while kneeling to reduce joint stress',
      korean: '관절 스트레스를 줄이기 위해 무릎을 꿇고 수행하는 감소된 가동범위로 상체 다리 근육군을 분리하는 특수한 다리 운동'
    },
    targetMuscles: {
      primary: ['대퇴사두근', '둔근 (최대근, 중간근, 최소근)', '햄스트링'],
      secondary: [],
      stabilizers: ['고관절 안정근', '복근', '척추기립근']
    },
    equipment: ['바벨/케틀벨/덤벨 (선택사항)', '매트/폼 패딩'],
    category: 'compound',
    bodyParts: ['다리', '둔근'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Choose comfortable floor area with padding',
        'Kneel with legs slightly wider than shoulder-width',
        'Extend feet behind you',
        'Keep torso erect with neutral spine',
        'Grip resistance equipment (chest, sides, or shoulders)',
        'Lower hips controlled until gluteus touches heels',
        'Thrust pelvis upward by squeezing glutes',
        'Return to starting position'
      ],
      korean: [
        '패딩이 있는 편안한 바닥 공간 선택',
        '다리를 어깨 너비보다 약간 넓게 하고 무릎 꿇기',
        '발을 뒤로 펼치기',
        '중립적인 척추로 상체를 곧게 유지',
        '저항 장비를 잡기 (가슴, 옆, 또는 어깨)',
        '둔근이 발뒤꿈치에 닿을 때까지 통제하며 고관절 낮추기',
        '둔근을 조이며 골반을 위로 밀어 올리기',
        '시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '3세트',
      intermediate: '4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '8-15회',
      beginner: '8-12회',
      intermediate: '10-15회',
      advanced: '12-20회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/quadriceps/kneeling_squat.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/kneeling_squat.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/kneeling_squat.gif', // Using GIF as thumbnail,
    },
    tags: ['다리', '둔근', '복합운동', '중급', '무릎꿇기', '관절친화적'],
    tips: {
      english: [
        'Increased explosive lower body strength',
        'Reduced joint stress compared to standing squats',
        'Improved mind-body coordination',
        'Targeted muscle activation with minimal connective tissue strain',
        'Great for athletes and rehabilitation'
      ],
      korean: [
        '하체 폭발력 증가',
        '서서 하는 스쿼트에 비해 관절 스트레스 감소',
        '심신 협응력 향상',
        '최소한의 결합조직 부담으로 표적 근육 활성화',
        '운동선수와 재활에 훌륭'
      ]
    },
    commonMistakes: {
      english: [
        'Poor torso posture',
        'Not using adequate padding',
        'Rushing through the movement',
        'Improper resistance equipment positioning'
      ],
      korean: [
        '잘못된 상체 자세',
        '충분한 패딩을 사용하지 않음',
        '동작을 급하게 진행',
        '부적절한 저항 장비 위치'
      ]
    },
    alternatives: [
      'Regular Squat',
      'Goblet Squat',
      'Wall Squat'
    ]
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
      gifUrl: './assets/exercise-gifs/quadriceps/landmine-squat.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/landmine-squat.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/landmine-squat.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/quadriceps/leg-extension.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/leg-extension.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/leg-extension.gif', // Using GIF as thumbnail,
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
    id: 'low-bar-squat',
    name: {
      english: 'Low Bar Squat',
      korean: '로우바 스쿼트',
      romanization: 'rouba seukwoteu'
    },
    description: {
      english: 'A variation of the barbell back squat where the barbell is positioned low on the upper back, specifically on the rear deltoids or shoulder blades',
      korean: '바벨을 상체 뒤쪽, 특히 후방 삼각근이나 견갑골에 낮게 위치시키는 바벨 백 스쿼트의 변형'
    },
    targetMuscles: {
      primary: ['둔근', '햄스트링', '척추기립근'],
      secondary: ['대퇴사두근', '코어', '척추 신전근'],
      stabilizers: ['종아리', '어깨 안정근', '발목 안정근']
    },
    equipment: ['바벨', '스쿼트 랙'],
    category: 'compound',
    bodyParts: ['다리', '둔부', '등'],
    difficulty: 'advanced',
    instructions: {
      english: [
        'Place barbell on rack below shoulder level',
        'Grip bar wider than shoulder-width',
        'Position bar just under posterior deltoids',
        'Unrack bar by extending hips',
        'Stand with feet slightly outside shoulder-width',
        'Brace core',
        'Squat down, moving hips backward',
        'Lower until thighs are nearly parallel to ground',
        'Drive back up by extending hips'
      ],
      korean: [
        '바벨을 어깨 높이 아래 랙에 놓기',
        '어깨 너비보다 넓게 바 잡기',
        '후방 삼각근 바로 아래에 바 위치시키기',
        '엉덩이를 펴서 바를 랙에서 빼기',
        '발을 어깨 너비보다 약간 넓게 서기',
        '코어 긴장',
        '엉덩이를 뒤로 빼며 스쿼트 자세로 내려가기',
        '허벅지가 바닥과 거의 평행할 때까지 내리기',
        '엉덩이를 펴며 다시 올라가기'
      ]
    },
    sets: {
      recommended: '3-5세트',
      beginner: '3세트',
      intermediate: '4세트',
      advanced: '5세트'
    },
    reps: {
      recommended: '3-8회',
      beginner: '5-8회',
      intermediate: '4-6회',
      advanced: '3-5회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/quadriceps/low-bar-squat.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/low-bar-squat.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/low-bar-squat.gif', // Using GIF as thumbnail,
    },
    tags: ['다리', '스쿼트', '로우바', '고급', '복합'],
    tips: {
      english: [
        'Maintain neutral spine',
        'Keep head in neutral position',
        'Brace core for stability',
        'Drive through heels'
      ],
      korean: [
        '중립적인 척추 유지',
        '머리를 중립 위치에 유지',
        '안정성을 위해 코어 긴장',
        '발뒤꿈치로 밀어올리기'
      ]
    },
    commonMistakes: {
      english: [
        'Incorrect bar placement',
        'Poor knee alignment',
        'Excessive forward lean',
        'Limited mobility in ankles, hips, or thoracic spine'
      ],
      korean: [
        '잘못된 바 위치',
        '무릎 정렬 불량',
        '과도한 앞쪽 기울임',
        '발목, 엉덩이, 또는 흉추의 제한된 가동성'
      ]
    },
    alternatives: ['back-squat', 'front-squat', 'goblet-squat', 'bulgarian-split-squat']
  },
{
    id: 'lunges',
    name: {
      english: 'Lunges',
      korean: '런지',
      romanization: 'reonjeu'
    },
    description: {
      english: 'A dynamic, unilateral lower body compound exercise involving an exaggerated forward step and leg movement',
      korean: '과장된 앞 발걸음과 다리 움직임을 포함하는 역동적이고 일측성의 하체 복합 운동'
    },
    targetMuscles: {
      primary: ['대퇴사두근'],
      secondary: ['둔근', '햄스트링'],
      stabilizers: ['종아리', '코어']
    },
    equipment: ['맨몸', '선택적: 덤벨, 케틀벨, 또는 원판'],
    category: 'compound',
    bodyParts: ['다리'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Stand upright with feet hip-width apart',
        'Take an exaggerated step forward',
        'Bend front knee until thigh is parallel to ground',
        'Back knee should nearly touch floor (without resting)',
        'Drive through front heel to return to starting position',
        'Alternate legs'
      ],
      korean: [
        '엉덩이 너비로 발을 벌리고 똑바로 서기',
        '과장된 앞 발걸음 하기',
        '허벅지가 바닥과 평행할 때까지 앞 무릎 굽히기',
        '뒷무릎은 거의 바닥에 닿아야 (쉬지 않고)',
        '앞 발꿈치로 밀어 시작 위치로 돌아가기',
        '다리 교대'
      ]
    },
    sets: {
      recommended: '3세트',
      beginner: '2-3세트',
      intermediate: '3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '6-20회 (각 다리)',
      beginner: '6-10회 (각 다리)',
      intermediate: '10-15회 (각 다리)',
      advanced: '15-20회 (각 다리)'
    },
    media: {
      gifUrl: './assets/exercise-gifs/quadriceps/lunges.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/lunges.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/lunges.gif', // Using GIF as thumbnail,
    },
    tags: ['다리', '맨몸', '복합운동', '초급자', '단측운동'],
    tips: {
      english: [
        'Keep torso upright',
        'Maintain core engagement',
        'Align knee with toe direction',
        'Distribute weight through front heel'
      ],
      korean: [
        '상체를 똑바로 유지',
        '코어 참여 유지',
        '무릎을 발가락 방향과 정렬',
        '앞 발꿈치를 통해 무게 분배'
      ]
    },
    commonMistakes: {
      english: [
        'Poor knee tracking',
        'Overextending/underextending leg',
        'Dropping back knee to floor',
        'Hunching upper back',
        'Improper stance width'
      ],
      korean: [
        '잘못된 무릎 추적',
        '다리 과신전/부족신전',
        '뒷무릎을 바닥에 떨어뜨리기',
        '상부 등 구부리기',
        '부적절한 자세 너비'
      ]
    },
    alternatives: ['reverse-lunge', 'walking-lunge', 'lateral-lunge', 'bulgarian-split-squat']
  },
{
    id: 'negative_squat',
    name: {
      english: 'Negative (Eccentric) Squat',
      korean: '네거티브 (에센트릭) 스쿼트',
      romanization: 'negativeeu (esenteullik) seukwoteul'
    },
    description: {
      english: 'A variation of the traditional back squat where the descending portion is performed slowly and deliberately, taking 4-8 seconds to lower',
      korean: '내려가는 부분을 4-8초에 걸쳐 천천히 신중하게 수행하는 전통적인 백 스쿼트의 변형'
    },
    targetMuscles: {
      primary: ['대퇴사두근', '햄스트링', '둔근'],
      secondary: ['하부등근', '종아리'],
      stabilizers: ['코어', '척추기립근']
    },
    equipment: ['바벨', '스쿼트 랙'],
    category: 'compound',
    bodyParts: ['다리'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        "Load barbell to approximately 70% of normal back squat weight",
        "Unrack bar, positioning it on traps/neck",
        "Stand with feet wider than shoulder-width",
        "Slowly lower body over 4-8 seconds, maintaining neutral back",
        "Descend by bending hips and knees simultaneously",
        "Reach full squat depth",
        "Explosively drive back up to standing position"
      ],
      korean: [
        "평소 백 스쿼트 무게의 약 70%로 바벨 로드하기",
        "바를 언랙하여 승모근/목에 위치시키기",
        "발을 어깨보다 넓게 벌리고 서기",
        "중립적인 등을 유지하며 4-8초에 걸쳐 천천히 몸 내리기",
        "엉덩이와 무릎을 동시에 굽혀 하강하기",
        "완전한 스쿼트 깊이에 도달하기",
        "폭발적으로 밀어 서있는 자세로 돌아가기"
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '3세트',
      intermediate: '4세트',
      advanced: '4세트'
    },
    reps: {
      recommended: '5-8회',
      beginner: '5-6회',
      intermediate: '6-8회',
      advanced: '8-10회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/quadriceps/negative_squat.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/negative_squat.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/negative_squat.gif', // Using GIF as thumbnail,
    },
    tags: ['다리', '바벨', '복합운동', '중급자', '에센트릭'],
    tips: {
      english: [
        "Improves squat-specific strength",
        "Helps perfect squat form",
        "Increases muscular endurance",
        "Start with lighter weights to master technique"
      ],
      korean: [
        "스쿼트 특화 근력 향상",
        "스쿼트 자세 완벽화에 도움",
        "근지구력 증가",
        "기술 익히기 위해 가벼운 무게로 시작"
      ]
    },
    commonMistakes: {
      english: [
        "Improper counting of eccentric phase",
        "Using too much weight",
        "Allowing knees to collapse inward"
      ],
      korean: [
        "에센트릭 단계의 부적절한 카운팅",
        "너무 많은 무게 사용",
        "무릎이 안쪽으로 무너지도록 허용"
      ]
    },
    alternatives: ['regular-squat', 'pause-squat', 'front-squat']
  },
{
    id: 'overhead-squat',
    name: {
      english: 'Overhead Squat',
      korean: '오버헤드 스쿼트',
      romanization: 'obeohedeu seukwoteu'
    },
    description: {
      english: 'An advanced resistance exercise that requires work from almost all muscles of the body and needs ankle and hip mobility to perform correctly',
      korean: '거의 모든 신체 근육의 작업이 필요하고 발목과 고관절 가동성이 올바른 수행을 위해 필요한 고급 저항 운동'
    },
    targetMuscles: {
      primary: ['대퇴사두근', '둔근', '햄스트링', '고관절 굴근', '코어'],
      secondary: ['승모근', '능형근', '광배근', '상완삼두근', '삼각근'],
      stabilizers: ['척추기립근', '어깨 안정근', '발목 안정근']
    },
    equipment: ['바벨'],
    category: 'compound',
    bodyParts: ['다리', '코어', '어깨'],
    difficulty: 'advanced',
    instructions: {
      english: [
        'Stand with feet shoulder-width apart',
        'Grip barbell wide outside shoulder-width',
        'Lift barbell overhead with explosive push',
        'Position barbell on palms with slight wrist extension',
        'Keep hands above head, chin tucked',
        'Lower hips back and down below knee level',
        'Maintain knee alignment (not tracking over toes)',
        'Extend hips and knees to return to starting position'
      ],
      korean: [
        '어깨너비로 발을 벌리고 서기',
        '어깨너비 밖으로 넓게 바벨 잡기',
        '폭발적인 밀기로 바벨을 머리 위로 들어올리기',
        '손목을 약간 신전하여 손바닥에 바벨 위치시키기',
        '손을 머리 위에 유지하고 턱 당기기',
        '엉덩이를 뒤와 아래로 무릎 아래 수준까지 내리기',
        '무릎 정렬 유지 (발가락 위로 추적하지 않기)',
        '엉덩이와 무릎을 펴서 시작 자세로 돌아가기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '2-3세트 (빈 바벨로 시작)',
      intermediate: '3-4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '5-8회',
      beginner: '3-5회',
      intermediate: '5-8회',
      advanced: '8-12회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/quadriceps/overhead-squat.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/overhead-squat.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/overhead-squat.gif', // Using GIF as thumbnail,
    },
    tags: ['다리', '바벨', '복합운동', '고급자', '올림픽 리프팅'],
    tips: {
      english: [
        'Engage core throughout movement',
        'Keep upper back firm',
        'Maintain balance and stability',
        'Stay within mobility limits'
      ],
      korean: [
        '운동 전반에 걸쳐 코어에 힘주기',
        '상체 등을 단단히 유지',
        '균형과 안정성 유지',
        '가동성 한계 내에서 유지'
      ]
    },
    commonMistakes: {
      english: [
        'Excessive forward lean',
        'Arching lower back',
        'Inward knee caving',
        'Poor overhead mobility'
      ],
      korean: [
        '과도한 앞쪽 기울임',
        '하부 허리 아치',
        '안쪽 무릎 굴복',
        '오버헤드 가동성 부족'
      ]
    },
    alternatives: ['front-squat', 'goblet-squat', 'back-squat', 'overhead-press']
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
      gifUrl: './assets/exercise-gifs/quadriceps/pistol-squat.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/pistol-squat.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/pistol-squat.gif', // Using GIF as thumbnail,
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
    id: 'resistance-band-lunge',
    name: {
      english: 'Resistance Band Lunge',
      korean: '저항 밴드 런지',
      romanization: 'jeohang baendeu reonjeu'
    },
    description: {
      english: 'A lower body exercise that resembles many of the movements and muscle-activation patterns of daily activities, such as walking, running, and ascending or descending stairs',
      korean: '걷기, 뛰기, 계단 오르내리기와 같은 일상 활동의 많은 움직임과 근육 활성화 패턴을 닮은 하체 운동'
    },
    targetMuscles: {
      primary: ['대퇴사두근', '둔근', '햄스트링', '고관절 내전근'],
      secondary: ['종아리근', '코어'],
      stabilizers: ['발목 안정근', '척추기립근']
    },
    equipment: ['저항 밴드'],
    category: 'compound',
    bodyParts: ['다리', '둔부'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Step on center of band with one foot',
        'Feet at hip-width distance',
        'Retract shoulders, engage core',
        'Step back foot behind torso',
        'Lower body by bending posterior knee',
        'Hover back knee just above ground',
        'Drive through front heel to return to start'
      ],
      korean: [
        '한 발로 밴드 중앙을 밟기',
        '발을 엉덩이 너비로 벌리기',
        '어깨를 뒤로 당기고 코어에 힘주기',
        '뒷발을 몸통 뒤로 스텝하기',
        '뒷무릎을 굽혀 몸을 낮추기',
        '뒷무릎을 바닥 바로 위에 유지',
        '앞 발꿈치로 밀어 시작점으로 돌아가기'
      ]
    },
    sets: {
      recommended: '3세트',
      beginner: '2-3세트',
      intermediate: '3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '10-15회 (각 다리)',
      beginner: '8-12회 (각 다리)',
      intermediate: '12-15회 (각 다리)',
      advanced: '15-20회 (각 다리)'
    },
    media: {
      gifUrl: './assets/exercise-gifs/quadriceps/resistance-band-lunge.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/resistance-band-lunge.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/resistance-band-lunge.gif', // Using GIF as thumbnail,
    },
    tags: ['다리', '저항 밴드', '복합운동', '초급자', '기능성'],
    tips: {
      english: [
        'Move slowly and with control',
        'Hold lunge position 1-2 seconds',
        'Distribute weight evenly',
        'Focus on proper form'
      ],
      korean: [
        '천천히 제어된 움직임',
        '런지 자세를 1-2초간 유지',
        '무게를 고르게 분배',
        '적절한 폼에 집중'
      ]
    },
    commonMistakes: {
      english: [
        'Leaning forward excessively',
        'Knee going over toes',
        'Not engaging core',
        'Using too much band tension'
      ],
      korean: [
        '과도하게 앞으로 기울이기',
        '무릎이 발가락 위로 나가기',
        '코어를 활용하지 않기',
        '너무 많은 밴드 장력 사용'
      ]
    },
    alternatives: ['bodyweight-lunge', 'dumbbell-lunge', 'walking-lunge', 'reverse-lunge']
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
      gifUrl: './assets/exercise-gifs/quadriceps/reverse-squat.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/reverse-squat.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/reverse-squat.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/quadriceps/seated-knee-extension.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/seated-knee-extension.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/seated-knee-extension.gif', // Using GIF as thumbnail,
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
    id: 'shrimp-squat',
    name: {
      english: 'Shrimp Squat',
      korean: '쉬림프 스쿼트',
      romanization: 'swilimpeu seukwoteu'
    },
    description: {
      english: 'A challenging single-leg bodyweight squat that requires significant balance, strength, and mobility, intensely working the leg muscles while improving stability',
      korean: '상당한 균형, 힘, 가동성이 필요한 도전적인 단일 다리 자중 스쿼트로 안정성을 향상시키면서 다리 근육을 집중적으로 운동함'
    },
    targetMuscles: {
      primary: ['대퇴사두근', '둔근', '햄스트링', '종아리'],
      secondary: ['복근', '등근육', '고관절 외전근', '고관절 내전근'],
      stabilizers: ['코어', '발목 안정근', '어깨 안정근']
    },
    equipment: ['요가 매트 (무릎 보호용 권장)', '선택적: 서스펜션 트레이너 또는 평행봉'],
    category: 'compound',
    bodyParts: ['다리', '코어'],
    difficulty: 'advanced',
    instructions: {
      english: [
        'Stand with feet together, knees slightly bent',
        'Shift weight to one foot',
        'Flex opposite leg, grabbing top of foot with both hands',
        'Keep back straight, core tight, shoulders retracted',
        'Slowly lower body by bending supporting legs hip, knee, and ankle',
        'Lower until suspended legs knee touches mat behind heel',
        'Push back up to starting position',
        'Repeat, then switch legs'
      ],
      korean: [
        '발을 모으고 서서 무릎을 약간 굽히기',
        '한 발로 무게 이동',
        '반대 다리를 굽혀 양손으로 발등 잡기',
        '등을 곧게 유지하고 코어에 힘주며 어깨를 뒤로 당기기',
        '지지하는 다리의 엉덩이, 무릎, 발목을 굽혀 천천히 몸을 낮추기',
        '매달린 다리의 무릎이 발꿈치 뒤 매트에 닿을 때까지 내리기',
        '시작 위치로 다시 밀어올리기',
        '반복 후 다리 교체'
      ]
    },
    sets: {
      recommended: '3세트',
      beginner: '2세트 (보조 사용)',
      intermediate: '3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '3-8회 (각 다리)',
      beginner: '3-5회 (각 다리)',
      intermediate: '5-8회 (각 다리)',
      advanced: '8-12회 (각 다리)'
    },
    media: {
      gifUrl: './assets/exercise-gifs/quadriceps/shrimp-squat.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/shrimp-squat.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/shrimp-squat.gif', // Using GIF as thumbnail,
    },
    tags: ['다리', '맨몸', '복합운동', '고급자', '단측운동', '균형'],
    tips: {
      english: [
        'Start with easier variations',
        'Use knee pads/cushioned mat',
        'Stop if experiencing pain',
        'Progress gradually through stages'
      ],
      korean: [
        '쉬운 변형으로 시작',
        '무릎 패드/쿠션 매트 사용',
        '통증 시 중단',
        '단계적으로 점진적 진행'
      ]
    },
    commonMistakes: {
      english: [
        'Rushing the movement',
        'Poor balance control',
        'Insufficient mobility',
        'Not using proper progression'
      ],
      korean: [
        '움직임을 서두르기',
        '잘못된 균형 제어',
        '불충분한 가동성',
        '적절한 진행 단계 사용하지 않음'
      ]
    },
    alternatives: ['pistol-squat', 'single-leg-squat', 'bulgarian-split-squat', 'assisted-pistol-squat']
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
      gifUrl: './assets/exercise-gifs/quadriceps/smith-machine-squat.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/smith-machine-squat.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/smith-machine-squat.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/quadriceps/step-ups.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/step-ups.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/step-ups.gif', // Using GIF as thumbnail,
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
    id: 'tempo_squat',
    name: {
      english: 'Tempo Squat',
      korean: '템포 스쿼트',
      romanization: 'tempo seukwoteul'
    },
    description: {
      english: 'Conventional barbell back squats performed with the eccentric portion slowed down to a predetermined length of time for increased time under tension',
      korean: '미리 정해진 시간 동안 에센트릭 부분을 늦추어 수행하여 긴장 시간을 늘린 전통적인 바벨 백 스쿼트'
    },
    targetMuscles: {
      primary: ['대퇴사두근', '햄스트링', '둔근'],
      secondary: ['종아리', '하부등근'],
      stabilizers: ['코어', '척추기립근']
    },
    equipment: ['바벨', '스쿼트 랙'],
    category: 'compound',
    bodyParts: ['다리'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        "Set up like a conventional back squat",
        "Perform squat with a controlled, slow descent",
        "Maintain even movement of hips and knees simultaneously", 
        "Follow specific tempo timing (e.g., 4010 tempo)",
        "Avoid pausing mid-movement",
        "Use explosive concentric phase"
      ],
      korean: [
        "전통적인 백 스쿼트처럼 설정하기",
        "통제되고 천천히 하강하는 스쿼트 수행하기",
        "엉덩이와 무릎의 균등한 동시 움직임 유지하기",
        "특정 템포 타이밍 따르기 (예: 4010 템포)",
        "동작 중간에 멈추지 않기",
        "폭발적인 동심성 단계 사용하기"
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '3세트',
      intermediate: '4세트',
      advanced: '4세트'
    },
    reps: {
      recommended: '5-8회',
      beginner: '5-6회',
      intermediate: '6-8회',
      advanced: '8-10회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/quadriceps/tempo_squat.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/tempo_squat.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/tempo_squat.gif', // Using GIF as thumbnail,
    },
    tags: ['다리', '바벨', '복합운동', '중급자', '템포'],
    tips: {
      english: [
        "Increased time under tension",
        "Improved exercise mechanics",
        "Diagnostic tool for biomechanical issues",
        "Use timer or partner to track tempo accurately"
      ],
      korean: [
        "긴장 시간 증가",
        "운동 메커니즘 개선",
        "생체역학적 문제 진단 도구",
        "템포를 정확히 추적하기 위해 타이머나 파트너 사용"
      ]
    },
    commonMistakes: {
      english: [
        "Braking at the knee",
        "Moving hips and knees independently",
        "Failing to maintain consistent tempo"
      ],
      korean: [
        "무릎에서 브레이킹",
        "엉덩이와 무릎을 독립적으로 움직이기",
        "일정한 템포 유지 실패"
      ]
    },
    alternatives: ['pause-squat', 'regular-squat', 'front-squat']
  },
{
    id: 'tempo_squats',
    name: {
      english: 'Tempo Squats',
      korean: '템포 스쿼트',
      romanization: 'tempo seukwoteu'
    },
    description: {
      english: 'Conventional barbell back squats performed with the eccentric or descending portion of the movement slowed down to a predetermined length of time, typically 4 seconds',
      korean: '편심성 또는 하강 부분을 미리 정해진 시간(일반적으로 4초)으로 천천히 수행하는 기존 바벨 백 스쿼트'
    },
    targetMuscles: {
      primary: ['대퇴사두근', '햄스트링', '둔근'],
      secondary: ['코어'],
      stabilizers: ['척추기립근']
    },
    equipment: ['바벨', '스쿼트 랙'],
    category: 'compound',
    bodyParts: ['다리', '둔근'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Set up like a conventional back squat',
        'Descend slowly over a predetermined time (typically 4 seconds)',
        'Move hips and knees simultaneously',
        'Avoid pausing in the middle of the movement',
        'Maintain even, controlled descent',
        'Return to starting position'
      ],
      korean: [
        '기존 백 스쿼트처럼 설정',
        '미리 정해진 시간(일반적으로 4초)에 걸쳐 천천히 하강',
        '고관절과 무릎을 동시에 움직이기',
        '동작 중간에 정지하지 않기',
        '균등하고 통제된 하강 유지',
        '시작 자세로 복귀'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '3세트',
      intermediate: '4세트',
      advanced: '4-5세트'
    },
    reps: {
      recommended: '6-10회',
      beginner: '8-10회',
      intermediate: '6-8회',
      advanced: '5-8회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/quadriceps/tempo_squats.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/tempo_squats.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/tempo_squats.gif', // Using GIF as thumbnail,
    },
    tags: ['다리', '둔근', '복합운동', '중급', '템포', '시간압박'],
    tips: {
      english: [
        'Increased time under tension for muscle development',
        'Improved exercise mechanics and biomechanical awareness',
        'Diagnostic tool for biomechanical issues',
        'Tempo notation: 4010 means 4 seconds eccentric, 0 pause, 1 second concentric, 0 between reps'
      ],
      korean: [
        '근육 발달을 위한 긴장 시간 증가',
        '운동 역학과 생체역학적 인식 향상',
        '생체역학적 문제에 대한 진단 도구',
        '템포 표기법: 4010은 편심성 4초, 정지 0초, 동심성 1초, 반복 간 0초 의미'
      ]
    },
    commonMistakes: {
      english: [
        'Braking at the knee',
        'Moving hips and knees independently',
        'Failing to maintain consistent tempo',
        'Inconsistent timing throughout set'
      ],
      korean: [
        '무릎에서 제동',
        '고관절과 무릎을 독립적으로 움직임',
        '일정한 템포 유지 실패',
        '세트 전반에 걸친 일관성 없는 타이밍'
      ]
    },
    alternatives: [
      'Regular Squat',
      'Pause Squats',
      'Box Squats'
    ]
  },
{
    id: 'trap_bar_deadlift',
    name: {
      english: 'Trap Bar Deadlift',
      korean: '트랩 바 데드리프트',
      romanization: 'teulaep ba dedeuripeuteu'
    },
    description: {
      english: 'A closed kinetic chain exercise performed using a hexagonal barbell, focusing on full-body strength and power development with reduced spinal loading',
      korean: '육각형 바벨을 사용하여 수행하는 폐쇄 운동사슬 운동으로, 척추 부하를 줄이면서 전신 근력과 파워 개발에 집중하는 운동'
    },
    targetMuscles: {
      primary: ['광배근', '승모근', '둔근', '대퇴사두근'],
      secondary: ['이두근', '삼각근', '척추기립근', '고관절내/외전근'],
      stabilizers: ['종아리', '코어', '하부등근']
    },
    equipment: ['트랩/헥스 바벨', '웨이트 플레이트'],
    category: 'compound',
    bodyParts: ['등', '다리'],
    difficulty: 'beginner',
    instructions: {
      english: [
        "Position feet hip-width apart inside hex barbell",
        "Grip handles in neutral position",
        "Brace core and maintain neutral spine",
        "Push through legs to lift torso and barbell",
        "Extend hips near lockout",
        "Allow shoulders to fall back naturally",
        "Lower weight back to starting position"
      ],
      korean: [
        "헥스 바벨 안쪽에 발을 골반 너비로 위치시키기",
        "중립 위치로 손잡이 잡기",
        "코어에 힘주고 중립적인 척추 유지하기",
        "다리로 밀어 상체와 바벨 들어올리기",
        "락아웃 근처에서 엉덩이 신전하기",
        "어깨가 자연스럽게 뒤로 떨어지도록 하기",
        "시작 자세로 무게 다시 내리기"
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '3세트',
      intermediate: '4세트',
      advanced: '4세트'
    },
    reps: {
      recommended: '3-8회',
      beginner: '5-8회',
      intermediate: '4-6회',
      advanced: '3-5회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/quadriceps/trap_bar_deadlift.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/trap_bar_deadlift.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/trap_bar_deadlift.gif', // Using GIF as thumbnail,
    },
    tags: ['등', '다리', '트랩바', '복합운동', '초급자', '전신'],
    tips: {
      english: [
        "Improved injury prevention compared to conventional deadlift",
        "Enhanced trapezius activation",
        "Reduced spinal loading",
        "Easier mechanical execution for beginners"
      ],
      korean: [
        "전통적인 데드리프트에 비해 향상된 부상 예방",
        "강화된 승모근 활성화",
        "감소된 척추 부하",
        "초보자를 위한 더 쉬운 메커니즘 실행"
      ]
    },
    commonMistakes: {
      english: [
        "Not maintaining neutral spine",
        "Rushing the movement",
        "Improper grip on handles"
      ],
      korean: [
        "중립적인 척추 유지하지 않기",
        "동작을 서두르기",
        "손잡이를 부적절하게 잡기"
      ]
    },
    alternatives: ['conventional-deadlift', 'sumo-deadlift', 'romanian-deadlift']
  },
{
    id: 'trap_bar_deadlift',
    name: {
      english: 'Trap Bar Deadlift',
      korean: '트랩 바 데드리프트',
      romanization: 'teulaep ba dedeuripeuteu'
    },
    description: {
      english: 'A closed kinetic chain exercise performed using a hexagonal barbell, focusing on full-body strength and power development with reduced spinal loading',
      korean: '육각형 바벨을 사용하여 수행하는 폐쇄 운동사슬 운동으로, 척추 부하를 줄이면서 전신 근력과 파워 개발에 집중하는 운동'
    },
    targetMuscles: {
      primary: ['광배근', '승모근', '둔근', '대퇴사두근'],
      secondary: ['이두근', '삼각근', '척추기립근', '고관절내/외전근'],
      stabilizers: ['종아리', '코어', '하부등근']
    },
    equipment: ['트랩/헥스 바벨', '웨이트 플레이트'],
    category: 'compound',
    bodyParts: ['등', '다리'],
    difficulty: 'beginner',
    instructions: {
      english: [
        "Position feet hip-width apart inside hex barbell",
        "Grip handles in neutral position",
        "Brace core and maintain neutral spine",
        "Push through legs to lift torso and barbell",
        "Extend hips near lockout",
        "Allow shoulders to fall back naturally",
        "Lower weight back to starting position"
      ],
      korean: [
        "헥스 바벨 안쪽에 발을 골반 너비로 위치시키기",
        "중립 위치로 손잡이 잡기",
        "코어에 힘주고 중립적인 척추 유지하기",
        "다리로 밀어 상체와 바벨 들어올리기",
        "락아웃 근처에서 엉덩이 신전하기",
        "어깨가 자연스럽게 뒤로 떨어지도록 하기",
        "시작 자세로 무게 다시 내리기"
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '3세트',
      intermediate: '4세트',
      advanced: '4세트'
    },
    reps: {
      recommended: '3-8회',
      beginner: '5-8회',
      intermediate: '4-6회',
      advanced: '3-5회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/quadriceps/trap-bar-deadlift.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/trap-bar-deadlift.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/trap-bar-deadlift.gif', // Using GIF as thumbnail,
    },
    tags: ['등', '다리', '트랩바', '복합운동', '초급자', '전신'],
    tips: {
      english: [
        "Improved injury prevention compared to conventional deadlift",
        "Enhanced trapezius activation",
        "Reduced spinal loading",
        "Easier mechanical execution for beginners"
      ],
      korean: [
        "전통적인 데드리프트에 비해 향상된 부상 예방",
        "강화된 승모근 활성화",
        "감소된 척추 부하",
        "초보자를 위한 더 쉬운 메커니즘 실행"
      ]
    },
    commonMistakes: {
      english: [
        "Not maintaining neutral spine",
        "Rushing the movement",
        "Improper grip on handles"
      ],
      korean: [
        "중립적인 척추 유지하지 않기",
        "동작을 서두르기",
        "손잡이를 부적절하게 잡기"
      ]
    },
    alternatives: ['conventional-deadlift', 'sumo-deadlift', 'romanian-deadlift']
  },
{
    id: 'wide_stance_squat',
    name: {
      english: 'Wide Stance Squat',
      korean: '와이드 스탠스 스쿼트',
      romanization: 'waideu seutaenseu seukwoteu'
    },
    description: {
      english: 'A squat variation performed with feet placed 1.5 to 2 times hip width, with toes pointed slightly outward, targeting glutes and adductors more effectively',
      korean: '발을 엉덩이 너비의 1.5-2배로 벌리고 발가락을 약간 바깥쪽으로 향하게 하여 수행하는 스쿼트 변형으로, 둔근과 내전근을 더 효과적으로 타겟'
    },
    targetMuscles: {
      primary: ['둔근', '대내전근'],
      secondary: ['대퇴사두근', '햄스트링'],
      stabilizers: ['고관절 내전근']
    },
    equipment: ['맨몸', '바벨 (선택사항)'],
    category: 'compound',
    bodyParts: ['다리', '둔근'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Position feet wider than shoulder-width',
        'Point toes slightly outward',
        'Maintain vertical spine',
        'Lower body by bending knees and hips',
        'Descend until thighs are parallel or below parallel',
        'Drive through heels to return to starting position'
      ],
      korean: [
        '발을 어깨 너비보다 넓게 위치',
        '발가락을 약간 바깥쪽으로 향하게',
        '척추를 수직으로 유지',
        '무릎과 고관절을 굽혀 몸을 낮추기',
        '허벅지가 평행하거나 그보다 낮을 때까지 내려가기',
        '발뒤꿈치로 밀어 시작 자세로 돌아오기'
      ]
    },
    sets: {
      recommended: '3-4세트',
      beginner: '3세트',
      intermediate: '4세트',
      advanced: '5세트'
    },
    reps: {
      recommended: '8-12회',
      beginner: '8-10회',
      intermediate: '10-12회',
      advanced: '12-15회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/quadriceps/wide_stance_squat.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/wide_stance_squat.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/wide_stance_squat.gif', // Using GIF as thumbnail,
    },
    tags: ['다리', '둔근', '복합운동', '중급', '넓은스탠스'],
    tips: {
      english: [
        'The ideal squat stance provides greatest range of motion without compromising form',
        'Focus on maintaining proper form',
        'Adjust stance based on individual biomechanics',
        'Increased glute muscle activation compared to narrow stance'
      ],
      korean: [
        '이상적인 스쿼트 자세는 폼을 손상시키지 않으면서 최대 가동범위를 제공',
        '적절한 폼 유지에 집중',
        '개인의 생체역학에 따라 스탠스 조정',
        '좁은 스탠스에 비해 둔근 활성화 증가'
      ]
    },
    commonMistakes: {
      english: [
        'Knee buckling inward',
        'Insufficient hip mobility',
        'Poor ankle flexibility',
        'Losing spine neutrality'
      ],
      korean: [
        '무릎이 안쪽으로 굽어짐',
        '고관절 가동성 부족',
        '발목 유연성 부족',
        '척추 중립성 상실'
      ]
    },
    alternatives: [
      'Goblet Squat',
      'Sumo Squat',
      'Regular Squat'
    ]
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
      gifUrl: './assets/exercise-gifs/quadriceps/zercher-squat.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/zercher-squat.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/zercher-squat.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/traps/barbell-shrug.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/traps/barbell-shrug.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/traps/barbell-shrug.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/traps/upright-row.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/traps/upright-row.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/traps/upright-row.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/triceps/cable-pushdown.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/cable-pushdown.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/cable-pushdown.gif', // Using GIF as thumbnail,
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
    id: 'cobra-push-up',
    name: {
      english: 'Cobra Push-Up',
      korean: '코브라 푸시업',
      romanization: 'kobeula pusieopeu'
    },
    description: {
      english: 'A challenging bodyweight exercise that combines stretching and strengthening, targeting multiple muscle groups with a focus on spinal extension and flexibility',
      korean: '스트레칭과 강화를 결합한 도전적인 자중 운동으로 척추 신전과 유연성에 중점을 두어 여러 근육군을 목표로 함'
    },
    targetMuscles: {
      primary: ['상완삼두근', '하부 등근육 (척추 신근)', '둔근', '코어'],
      secondary: ['흉근', '대퇴사두근', '복근', '발목 배굴근', '고관절 굴근'],
      stabilizers: ['어깨 안정근', '척추기립근']
    },
    equipment: ['맨몸'],
    category: 'compound',
    bodyParts: ['가슴', '팔', '코어', '등'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Lie prone on the ground with torso and thighs flat',
        'Place palms on the ground beneath shoulders',
        'Push torso upwards while keeping hips close to the ground',
        'Raise head and shoulders, push chest out',
        'Extend elbows fully',
        'Pause at the top for 5 seconds',
        'Lower back to starting position',
        'Repeat for desired number of repetitions'
      ],
      korean: [
        '몸통과 허벅지를 평평하게 하고 엎드려 누우기',
        '어깨 아래 바닥에 손바닥 놓기',
        '엉덩이를 바닥에 가깝게 유지하며 상체를 위로 밀기',
        '머리와 어깨를 들고 가슴을 내밀기',
        '팔꿈치를 완전히 펴기',
        '정점에서 5초간 멈추기',
        '시작 위치로 다시 내리기',
        '원하는 횟수만큼 반복'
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
      beginner: '5-8회',
      intermediate: '8-12회',
      advanced: '12-15회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/triceps/cobra-push-up.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/cobra-push-up.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/cobra-push-up.gif', // Using GIF as thumbnail,
    },
    tags: ['가슴', '맨몸', '복합운동', '중급자', '유연성', '척추'],
    tips: {
      english: [
        'Keep hips close to ground',
        'Focus on spinal extension',
        'Control the movement',
        'Hold position for 5 seconds'
      ],
      korean: [
        '엉덩이를 바닥에 가깝게 유지',
        '척추 신전에 집중',
        '움직임 제어',
        '자세를 5초간 유지'
      ]
    },
    commonMistakes: {
      english: [
        'Incorrect hand placement',
        'Lifting hips off the ground',
        'Locking elbows',
        'Incorrect leg width',
        'Overextending neck'
      ],
      korean: [
        '잘못된 손 위치',
        '엉덩이를 바닥에서 들어올리기',
        '팔꿈치 잠그기',
        '잘못된 다리 너비',
        '목 과신전'
      ]
    },
    alternatives: ['upward-dog', 'seal-stretch', 'back-extension', 'superman']
  },
{
    id: 'dive-bomber-push-ups',
    name: {
      english: 'Dive Bomber Push-Ups',
      korean: '다이브 바머 푸시업',
      romanization: 'daibeu bameo pusieopeu'
    },
    description: {
      english: 'A dynamic bodyweight exercise combining elements of yoga and calisthenics, involving a fluid movement between downward dog and upward dog positions',
      korean: '요가와 체조의 요소를 결합한 역동적인 자중 운동으로 다운워드 독과 업워드 독 자세 사이의 유동적인 움직임을 포함'
    },
    targetMuscles: {
      primary: ['흉근', '상완삼두근', '전면 삼각근'],
      secondary: ['중간 삼각근', '둔근', '척추기립근', '전거근', '복근'],
      stabilizers: ['코어', '전완근', '후면 삼각근']
    },
    equipment: ['맨몸', '선택적: 요가 매트'],
    category: 'compound',
    bodyParts: ['가슴', '팔', '코어', '어깨'],
    difficulty: 'intermediate',
    instructions: {
      english: [
        'Start in downward dog position, forming an inverted "V" shape',
        'Bend elbows, lowering chest toward floor',
        'Transition into push-up position',
        'Push through palms to extend into upward dog pose',
        'Reverse movement back to starting position'
      ],
      korean: [
        '역 "V" 모양을 만드는 다운워드 독 자세로 시작',
        '팔꿈치를 굽혀 가슴을 바닥으로 내리기',
        '푸시업 자세로 전환',
        '손바닥으로 밀어 업워드 독 자세로 확장',
        '시작 위치로 역방향 움직임'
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
      beginner: '5-8회',
      intermediate: '8-12회',
      advanced: '12-15회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/triceps/dive-bomber-push-ups.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/dive-bomber-push-ups.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/dive-bomber-push-ups.gif', // Using GIF as thumbnail,
    },
    tags: ['가슴', '맨몸', '복합운동', '중급자', '요가', '체조'],
    tips: {
      english: [
        'Move slowly and controlled',
        'Maintain straight legs',
        'Avoid rounding lower back',
        'Complete full range of motion'
      ],
      korean: [
        '천천히 제어된 움직임',
        '다리를 곧게 유지',
        '하부 허리 둥글게 하지 않기',
        '전체 가동 범위 완성'
      ]
    },
    commonMistakes: {
      english: [
        'Descending too quickly',
        'Rounding lower back',
        'Incomplete upward dog position',
        'Poor hip flexibility'
      ],
      korean: [
        '너무 빠르게 내려가기',
        '하부 허리 둥글게 하기',
        '불완전한 업워드 독 자세',
        '잘못된 고관절 유연성'
      ]
    },
    alternatives: ['regular-push-ups', 'hindu-push-ups', 'yoga-flow', 'downward-dog']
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
      gifUrl: './assets/exercise-gifs/triceps/dumbbell-tricep-kickback.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/dumbbell-tricep-kickback.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/dumbbell-tricep-kickback.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/triceps/overhead-tricep-stretch.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/overhead-tricep-stretch.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/overhead-tricep-stretch.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/triceps/tricep-overhead-extension.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/tricep-overhead-extension.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/tricep-overhead-extension.gif', // Using GIF as thumbnail,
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
      gifUrl: './assets/exercise-gifs/triceps/triceps-pushdown.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/triceps-pushdown.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/triceps-pushdown.gif', // Using GIF as thumbnail,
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
    id: 'underhand-tricep-pushdown',
    name: {
      english: 'Underhand Tricep Pushdown',
      korean: '언더핸드 삼두근 푸시다운',
      romanization: 'eondeohaendeu samdugeun pusidaun'
    },
    description: {
      english: 'A cable machine isolation exercise targeting the triceps, performed with a supinated (underhand) grip to emphasize the medial head of the triceps',
      korean: '상완삼두근의 내측두를 강조하기 위해 회외(언더핸드) 그립으로 수행하는 상완삼두근을 목표로 하는 케이블 머신 고립 운동'
    },
    targetMuscles: {
      primary: ['상완삼두근 (내측두 및 외측두)'],
      secondary: [],
      stabilizers: ['전완근', '어깨 안정근', '코어']
    },
    equipment: ['케이블 머신', '케이블 바 어태치먼트 또는 핸들'],
    category: 'isolation',
    bodyParts: ['팔'],
    difficulty: 'beginner',
    instructions: {
      english: [
        'Set pulley slightly overhead',
        'Grip bar with underhand grip, hands shoulder-width apart',
        'Lean torso forward 30-40 degrees',
        'Keep elbows pinned to sides',
        'Push bar downward by extending elbows',
        'Slowly return to starting position, maintaining elbow position'
      ],
      korean: [
        '풀리를 약간 머리 위에 설정',
        '언더핸드 그립으로 바를 잡고 손을 어깨너비로',
        '상체를 30-40도 앞으로 기울이기',
        '팔꿈치를 옆에 고정',
        '팔꿈치를 펴서 바를 아래로 밀기',
        '팔꿈치 위치를 유지하며 천천히 시작 위치로 돌아가기'
      ]
    },
    sets: {
      recommended: '3세트',
      beginner: '2-3세트',
      intermediate: '3세트',
      advanced: '3-4세트'
    },
    reps: {
      recommended: '12-15회',
      beginner: '10-12회',
      intermediate: '12-15회',
      advanced: '15-20회'
    },
    media: {
      gifUrl: './assets/exercise-gifs/triceps/underhand-tricep-pushdown.gif',
      supabaseGifUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/underhand-tricep-pushdown.gif',
      supabaseThumbnailUrl: 'https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/underhand-tricep-pushdown.gif', // Using GIF as thumbnail,
    },
    tags: ['팔', '케이블', '고립운동', '초급자', '상완삼두근'],
    tips: {
      english: [
        'Keep biceps relaxed',
        'Maintain neutral wrist position',
        'Focus on squeezing triceps',
        'Keep elbows stationary throughout movement'
      ],
      korean: [
        '이두근을 이완된 상태로 유지',
        '중립 손목 위치 유지',
        '삼두근 조이기에 집중',
        '운동 전반에 걸쳐 팔꿈치를 고정'
      ]
    },
    commonMistakes: {
      english: [
        'Contracting biceps',
        'Curling/bending wrists',
        'Moving elbows',
        'Excessive forward lean',
        'Flaring elbows'
      ],
      korean: [
        '이두근 수축',
        '손목 굽히기/구부리기',
        '팔꿈치 움직이기',
        '과도한 앞쪽 기울임',
        '팔꿈치 벌리기'
      ]
    },
    alternatives: ['overhead-tricep-extension', 'tricep-dips', 'regular-tricep-pushdown', 'close-grip-push-ups']
  },
  {
    "id": "dumbbell-row-seated",
    "name": {
      "english": "Dumbbell Row Seated",
      "korean": "덤벨 로우 시티드",
      "romanization": "dumbbellrowseated"
    },
    "description": {
      "english": "Dumbbell Row Seated is an effective exercise for targeting the lats, rhomboids, middle back.",
      "korean": "덤벨 로우 시티드은(는) lats, rhomboids, middle back을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "lats",
        "rhomboids",
        "middle back"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "compound",
    "bodyParts": [
      "back"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/dumbbell-row-seated.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/back/dumbbell-row-seated.png"
    },
    "tags": [
      "back",
      "dumbbell",
      "덤벨 로우 시티드"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.468Z",
    "updatedAt": "2025-08-02T14:02:52.468Z"
  },
  {
    "id": "lat-pulldown-standard",
    "name": {
      "english": "Lat Pulldown Standard",
      "korean": "광배근 풀다운 standard",
      "romanization": "latpulldownstandard"
    },
    "description": {
      "english": "Lat Pulldown Standard is an effective exercise for targeting the lats, rhomboids, middle back.",
      "korean": "광배근 풀다운 standard은(는) lats, rhomboids, middle back을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "lats",
        "rhomboids",
        "middle back"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "compound",
    "bodyParts": [
      "back"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/lat-pulldown-standard.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/back/lat-pulldown-standard.png"
    },
    "tags": [
      "back",
      "bodyweight",
      "광배근 풀다운 standard"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.468Z",
    "updatedAt": "2025-08-02T14:02:52.468Z"
  },
  {
    "id": "rowing-machine",
    "name": {
      "english": "Rowing Machine",
      "korean": "로우ing 머신",
      "romanization": "rowingmachine"
    },
    "description": {
      "english": "Rowing Machine is an effective exercise for targeting the lats, rhomboids, middle back.",
      "korean": "로우ing 머신은(는) lats, rhomboids, middle back을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "lats",
        "rhomboids",
        "middle back"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "machine"
    ],
    "category": "compound",
    "bodyParts": [
      "back"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the machine in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "machine을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/rowing-machine.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/back/rowing-machine.png"
    },
    "tags": [
      "back",
      "machine",
      "로우ing 머신"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.468Z",
    "updatedAt": "2025-08-02T14:02:52.468Z"
  },
  {
    "id": "barbell-bicep-curl",
    "name": {
      "english": "Barbell Bicep Curl",
      "korean": "바벨 이두근 컬",
      "romanization": "barbellbicepcurl"
    },
    "description": {
      "english": "Barbell Bicep Curl is an effective exercise for targeting the biceps.",
      "korean": "바벨 이두근 컬은(는) biceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "biceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "barbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "biceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the barbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "barbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/barbell-bicep-curl.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/biceps/barbell-bicep-curl.png"
    },
    "tags": [
      "biceps",
      "barbell",
      "바벨 이두근 컬"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.468Z",
    "updatedAt": "2025-08-02T14:02:52.468Z"
  },
  {
    "id": "barbell-preacher-curl",
    "name": {
      "english": "Barbell Preacher Curl",
      "korean": "바벨 프리처 컬",
      "romanization": "barbellpreachercurl"
    },
    "description": {
      "english": "Barbell Preacher Curl is an effective exercise for targeting the biceps.",
      "korean": "바벨 프리처 컬은(는) biceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "biceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "barbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "biceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the barbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "barbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/barbell-preacher-curl.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/biceps/barbell-preacher-curl.png"
    },
    "tags": [
      "biceps",
      "barbell",
      "바벨 프리처 컬"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.468Z",
    "updatedAt": "2025-08-02T14:02:52.468Z"
  },
  {
    "id": "cable-bicep-curl",
    "name": {
      "english": "Cable Bicep Curl",
      "korean": "케이블 이두근 컬",
      "romanization": "cablebicepcurl"
    },
    "description": {
      "english": "Cable Bicep Curl is an effective exercise for targeting the biceps.",
      "korean": "케이블 이두근 컬은(는) biceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "biceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "isolation",
    "bodyParts": [
      "biceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/cable-bicep-curl.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/biceps/cable-bicep-curl.png"
    },
    "tags": [
      "biceps",
      "cable",
      "케이블 이두근 컬"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.468Z",
    "updatedAt": "2025-08-02T14:02:52.468Z"
  },
  {
    "id": "cable-double-bicep-curl",
    "name": {
      "english": "Cable Double Bicep Curl",
      "korean": "케이블 더블 이두근 컬",
      "romanization": "cabledoublebicepcurl"
    },
    "description": {
      "english": "Cable Double Bicep Curl is an effective exercise for targeting the biceps.",
      "korean": "케이블 더블 이두근 컬은(는) biceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "biceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "isolation",
    "bodyParts": [
      "biceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/cable-double-bicep-curl.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/biceps/cable-double-bicep-curl.png"
    },
    "tags": [
      "biceps",
      "cable",
      "케이블 더블 이두근 컬"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.469Z",
    "updatedAt": "2025-08-02T14:02:52.469Z"
  },
  {
    "id": "cable-rope-bicep-curl",
    "name": {
      "english": "Cable Rope Bicep Curl",
      "korean": "케이블 로프 이두근 컬",
      "romanization": "cableropebicepcurl"
    },
    "description": {
      "english": "Cable Rope Bicep Curl is an effective exercise for targeting the biceps.",
      "korean": "케이블 로프 이두근 컬은(는) biceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "biceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "isolation",
    "bodyParts": [
      "biceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/cable-rope-bicep-curl.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/biceps/cable-rope-bicep-curl.png"
    },
    "tags": [
      "biceps",
      "cable",
      "케이블 로프 이두근 컬"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.469Z",
    "updatedAt": "2025-08-02T14:02:52.469Z"
  },
  {
    "id": "dumbbell-bicep-curl-2",
    "name": {
      "english": "Dumbbell Bicep Curl 2",
      "korean": "덤벨 이두근 컬 2",
      "romanization": "dumbbellbicepcurl"
    },
    "description": {
      "english": "Dumbbell Bicep Curl 2 is an effective exercise for targeting the biceps.",
      "korean": "덤벨 이두근 컬 2은(는) biceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "biceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "biceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/dumbbell-bicep-curl-2.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/biceps/dumbbell-bicep-curl-2.png"
    },
    "tags": [
      "biceps",
      "dumbbell",
      "덤벨 이두근 컬 2"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.469Z",
    "updatedAt": "2025-08-02T14:02:52.469Z"
  },
  {
    "id": "dumbbell-concentration-curl",
    "name": {
      "english": "Dumbbell Concentration Curl",
      "korean": "덤벨 컨센트레이션 컬",
      "romanization": "dumbbellconcentrationcurl"
    },
    "description": {
      "english": "Dumbbell Concentration Curl is an effective exercise for targeting the biceps.",
      "korean": "덤벨 컨센트레이션 컬은(는) biceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "biceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "biceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/dumbbell-concentration-curl.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/biceps/dumbbell-concentration-curl.png"
    },
    "tags": [
      "biceps",
      "dumbbell",
      "덤벨 컨센트레이션 컬"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.469Z",
    "updatedAt": "2025-08-02T14:02:52.469Z"
  },
  {
    "id": "ez-bar-bicep-curl",
    "name": {
      "english": "Ez Bar Bicep Curl",
      "korean": "이지바 이두근 컬",
      "romanization": "ezbarbicepcurl"
    },
    "description": {
      "english": "Ez Bar Bicep Curl is an effective exercise for targeting the biceps.",
      "korean": "이지바 이두근 컬은(는) biceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "biceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "isolation",
    "bodyParts": [
      "biceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/ez-bar-bicep-curl.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/biceps/ez-bar-bicep-curl.png"
    },
    "tags": [
      "biceps",
      "bodyweight",
      "이지바 이두근 컬"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.469Z",
    "updatedAt": "2025-08-02T14:02:52.469Z"
  },
  {
    "id": "ez-bar-reverse-bicep-curl",
    "name": {
      "english": "Ez Bar Reverse Bicep Curl",
      "korean": "이지바 리버스 이두근 컬",
      "romanization": "ezbarreversebicepcurl"
    },
    "description": {
      "english": "Ez Bar Reverse Bicep Curl is an effective exercise for targeting the biceps.",
      "korean": "이지바 리버스 이두근 컬은(는) biceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "biceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "isolation",
    "bodyParts": [
      "biceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/ez-bar-reverse-bicep-curl.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/biceps/ez-bar-reverse-bicep-curl.png"
    },
    "tags": [
      "biceps",
      "bodyweight",
      "이지바 리버스 이두근 컬"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.469Z",
    "updatedAt": "2025-08-02T14:02:52.469Z"
  },
  {
    "id": "single-arm-cable-bicep-curl",
    "name": {
      "english": "Single Arm Cable Bicep Curl",
      "korean": "싱글 arm 케이블 이두근 컬",
      "romanization": "singlearmcablebicepcurl"
    },
    "description": {
      "english": "Single Arm Cable Bicep Curl is an effective exercise for targeting the biceps.",
      "korean": "싱글 arm 케이블 이두근 컬은(는) biceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "biceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "isolation",
    "bodyParts": [
      "biceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/single-arm-cable-bicep-curl.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/biceps/single-arm-cable-bicep-curl.png"
    },
    "tags": [
      "biceps",
      "cable",
      "싱글 arm 케이블 이두근 컬"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.469Z",
    "updatedAt": "2025-08-02T14:02:52.469Z"
  },
  {
    "id": "single-arm-dumbbell-preacher-curl",
    "name": {
      "english": "Single Arm Dumbbell Preacher Curl",
      "korean": "싱글 arm 덤벨 프리처 컬",
      "romanization": "singlearmdumbbellpreachercurl"
    },
    "description": {
      "english": "Single Arm Dumbbell Preacher Curl is an effective exercise for targeting the biceps.",
      "korean": "싱글 arm 덤벨 프리처 컬은(는) biceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "biceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "biceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/single-arm-dumbbell-preacher-curl.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/biceps/single-arm-dumbbell-preacher-curl.png"
    },
    "tags": [
      "biceps",
      "dumbbell",
      "싱글 arm 덤벨 프리처 컬"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.469Z",
    "updatedAt": "2025-08-02T14:02:52.469Z"
  },
  {
    "id": "spider-bicep-curl",
    "name": {
      "english": "Spider Bicep Curl",
      "korean": "스파이더 이두근 컬",
      "romanization": "spiderbicepcurl"
    },
    "description": {
      "english": "Spider Bicep Curl is an effective exercise for targeting the biceps.",
      "korean": "스파이더 이두근 컬은(는) biceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "biceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "isolation",
    "bodyParts": [
      "biceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/spider-bicep-curl.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/biceps/spider-bicep-curl.png"
    },
    "tags": [
      "biceps",
      "bodyweight",
      "스파이더 이두근 컬"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.469Z",
    "updatedAt": "2025-08-02T14:02:52.469Z"
  },
  {
    "id": "spider-ez-bar-curl",
    "name": {
      "english": "Spider Ez Bar Curl",
      "korean": "스파이더 이지바 컬",
      "romanization": "spiderezbarcurl"
    },
    "description": {
      "english": "Spider Ez Bar Curl is an effective exercise for targeting the biceps.",
      "korean": "스파이더 이지바 컬은(는) biceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "biceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "isolation",
    "bodyParts": [
      "biceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/spider-ez-bar-curl.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/biceps/spider-ez-bar-curl.png"
    },
    "tags": [
      "biceps",
      "bodyweight",
      "스파이더 이지바 컬"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.469Z",
    "updatedAt": "2025-08-02T14:02:52.469Z"
  },
  {
    "id": "leg-press-calf-raise-2",
    "name": {
      "english": "Leg Press Calf Raise 2",
      "korean": "다리 프레스 종아리 레이즈 2",
      "romanization": "legpresscalfraise"
    },
    "description": {
      "english": "Leg Press Calf Raise 2 is an effective exercise for targeting the calves.",
      "korean": "다리 프레스 종아리 레이즈 2은(는) calves을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "calves"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "compound",
    "bodyParts": [
      "calves"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/calves/leg-press-calf-raise-2.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/calves/leg-press-calf-raise-2.png"
    },
    "tags": [
      "calves",
      "bodyweight",
      "다리 프레스 종아리 레이즈 2"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.469Z",
    "updatedAt": "2025-08-02T14:02:52.469Z"
  },
  {
    "id": "seated-calf-raise-2",
    "name": {
      "english": "Seated Calf Raise 2",
      "korean": "시티드 종아리 레이즈 2",
      "romanization": "seatedcalfraise"
    },
    "description": {
      "english": "Seated Calf Raise 2 is an effective exercise for targeting the calves.",
      "korean": "시티드 종아리 레이즈 2은(는) calves을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "calves"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "isolation",
    "bodyParts": [
      "calves"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/calves/seated-calf-raise-2.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/calves/seated-calf-raise-2.png"
    },
    "tags": [
      "calves",
      "bodyweight",
      "시티드 종아리 레이즈 2"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.469Z",
    "updatedAt": "2025-08-02T14:02:52.469Z"
  },
  {
    "id": "standing-calf-raise",
    "name": {
      "english": "Standing Calf Raise",
      "korean": "스탠딩 종아리 레이즈",
      "romanization": "standingcalfraise"
    },
    "description": {
      "english": "Standing Calf Raise is an effective exercise for targeting the calves.",
      "korean": "스탠딩 종아리 레이즈은(는) calves을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "calves"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "isolation",
    "bodyParts": [
      "calves"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/calves/standing-calf-raise.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/calves/standing-calf-raise.png"
    },
    "tags": [
      "calves",
      "bodyweight",
      "스탠딩 종아리 레이즈"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.469Z",
    "updatedAt": "2025-08-02T14:02:52.469Z"
  },
  {
    "id": "dumbbell-rear-delt-raise",
    "name": {
      "english": "Dumbbell Rear Delt Raise",
      "korean": "덤벨 후면 삼각근 레이즈",
      "romanization": "dumbbellreardeltraise"
    },
    "description": {
      "english": "Dumbbell Rear Delt Raise is an effective exercise for targeting the shoulders, deltoids.",
      "korean": "덤벨 후면 삼각근 레이즈은(는) shoulders, deltoids을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "shoulders",
        "deltoids"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "deltoids"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/dumbbell-rear-delt-raise.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/deltoids/dumbbell-rear-delt-raise.png"
    },
    "tags": [
      "deltoids",
      "dumbbell",
      "덤벨 후면 삼각근 레이즈"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.469Z",
    "updatedAt": "2025-08-02T14:02:52.469Z"
  },
  {
    "id": "dumbbell-reverse-wrist-curl",
    "name": {
      "english": "Dumbbell Reverse Wrist Curl",
      "korean": "덤벨 리버스 wrist 컬",
      "romanization": "dumbbellreversewristcurl"
    },
    "description": {
      "english": "Dumbbell Reverse Wrist Curl is an effective exercise for targeting the forearms.",
      "korean": "덤벨 리버스 wrist 컬은(는) forearms을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "forearms"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "forearms"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/forearms/dumbbell-reverse-wrist-curl.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/forearms/dumbbell-reverse-wrist-curl.png"
    },
    "tags": [
      "forearms",
      "dumbbell",
      "덤벨 리버스 wrist 컬"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.469Z",
    "updatedAt": "2025-08-02T14:02:52.469Z"
  },
  {
    "id": "dumbbell-wrist-curl",
    "name": {
      "english": "Dumbbell Wrist Curl",
      "korean": "덤벨 wrist 컬",
      "romanization": "dumbbellwristcurl"
    },
    "description": {
      "english": "Dumbbell Wrist Curl is an effective exercise for targeting the forearms.",
      "korean": "덤벨 wrist 컬은(는) forearms을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "forearms"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "forearms"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/forearms/dumbbell-wrist-curl.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/forearms/dumbbell-wrist-curl.png"
    },
    "tags": [
      "forearms",
      "dumbbell",
      "덤벨 wrist 컬"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.469Z",
    "updatedAt": "2025-08-02T14:02:52.469Z"
  },
  {
    "id": "barbell-hip-thrust",
    "name": {
      "english": "Barbell Hip Thrust",
      "korean": "바벨 힙 쓰러스트",
      "romanization": "barbellhipthrust"
    },
    "description": {
      "english": "Barbell Hip Thrust is an effective exercise for targeting the glutes.",
      "korean": "바벨 힙 쓰러스트은(는) glutes을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "glutes"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "barbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "glutes"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the barbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "barbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/barbell-hip-thrust.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/glutes/barbell-hip-thrust.png"
    },
    "tags": [
      "glutes",
      "barbell",
      "바벨 힙 쓰러스트"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.469Z",
    "updatedAt": "2025-08-02T14:02:52.469Z"
  },
  {
    "id": "cable-hip-adduction",
    "name": {
      "english": "Cable Hip Adduction",
      "korean": "케이블 힙 어덕션",
      "romanization": "cablehipadduction"
    },
    "description": {
      "english": "Cable Hip Adduction is an effective exercise for targeting the glutes.",
      "korean": "케이블 힙 어덕션은(는) glutes을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "glutes"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "isolation",
    "bodyParts": [
      "glutes"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/cable-hip-adduction.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/glutes/cable-hip-adduction.png"
    },
    "tags": [
      "glutes",
      "cable",
      "케이블 힙 어덕션"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.470Z",
    "updatedAt": "2025-08-02T14:02:52.470Z"
  },
  {
    "id": "glute-kickback-hip-extension",
    "name": {
      "english": "Glute Kickback Hip Extension",
      "korean": "둔근 kick등 힙 익스텐션",
      "romanization": "glutekickbackhipextension"
    },
    "description": {
      "english": "Glute Kickback Hip Extension is an effective exercise for targeting the glutes.",
      "korean": "둔근 kick등 힙 익스텐션은(는) glutes을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "glutes"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "isolation",
    "bodyParts": [
      "glutes"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/glute-kickback-hip-extension.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/glutes/glute-kickback-hip-extension.png"
    },
    "tags": [
      "glutes",
      "bodyweight",
      "둔근 kick등 힙 익스텐션"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.470Z",
    "updatedAt": "2025-08-02T14:02:52.470Z"
  },
  {
    "id": "glute-kickback-machine",
    "name": {
      "english": "Glute Kickback Machine",
      "korean": "둔근 kick등 머신",
      "romanization": "glutekickbackmachine"
    },
    "description": {
      "english": "Glute Kickback Machine is an effective exercise for targeting the glutes.",
      "korean": "둔근 kick등 머신은(는) glutes을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "glutes"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "machine"
    ],
    "category": "isolation",
    "bodyParts": [
      "glutes"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the machine in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "machine을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/glute-kickback-machine.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/glutes/glute-kickback-machine.png"
    },
    "tags": [
      "glutes",
      "machine",
      "둔근 kick등 머신"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.470Z",
    "updatedAt": "2025-08-02T14:02:52.470Z"
  },
  {
    "id": "hip-abduction",
    "name": {
      "english": "Hip Abduction",
      "korean": "힙 압덕션",
      "romanization": "hipabduction"
    },
    "description": {
      "english": "Hip Abduction is an effective exercise for targeting the glutes.",
      "korean": "힙 압덕션은(는) glutes을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "glutes"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "isolation",
    "bodyParts": [
      "glutes"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/hip-abduction.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/glutes/hip-abduction.png"
    },
    "tags": [
      "glutes",
      "bodyweight",
      "힙 압덕션"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.470Z",
    "updatedAt": "2025-08-02T14:02:52.470Z"
  },
  {
    "id": "hip-adduction-inner-thigh-machine",
    "name": {
      "english": "Hip Adduction Inner Thigh Machine",
      "korean": "힙 어덕션 이너 t하이 머신",
      "romanization": "hipadductioninnerthighmachine"
    },
    "description": {
      "english": "Hip Adduction Inner Thigh Machine is an effective exercise for targeting the glutes.",
      "korean": "힙 어덕션 이너 t하이 머신은(는) glutes을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "glutes"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "machine"
    ],
    "category": "isolation",
    "bodyParts": [
      "glutes"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the machine in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "machine을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/hip-adduction-inner-thigh-machine.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/glutes/hip-adduction-inner-thigh-machine.png"
    },
    "tags": [
      "glutes",
      "machine",
      "힙 어덕션 이너 t하이 머신"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.470Z",
    "updatedAt": "2025-08-02T14:02:52.470Z"
  },
  {
    "id": "machine-standing-hip-abduction",
    "name": {
      "english": "Machine Standing Hip Abduction",
      "korean": "머신 스탠딩 힙 압덕션",
      "romanization": "machinestandinghipabduction"
    },
    "description": {
      "english": "Machine Standing Hip Abduction is an effective exercise for targeting the glutes.",
      "korean": "머신 스탠딩 힙 압덕션은(는) glutes을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "glutes"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "machine"
    ],
    "category": "isolation",
    "bodyParts": [
      "glutes"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the machine in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "machine을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/machine-standing-hip-abduction.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/glutes/machine-standing-hip-abduction.png"
    },
    "tags": [
      "glutes",
      "machine",
      "머신 스탠딩 힙 압덕션"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.470Z",
    "updatedAt": "2025-08-02T14:02:52.470Z"
  },
  {
    "id": "single-leg-cable-kickback",
    "name": {
      "english": "Single Leg Cable Kickback",
      "korean": "싱글 다리 케이블 kick등",
      "romanization": "singlelegcablekickback"
    },
    "description": {
      "english": "Single Leg Cable Kickback is an effective exercise for targeting the glutes.",
      "korean": "싱글 다리 케이블 kick등은(는) glutes을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "glutes"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "isolation",
    "bodyParts": [
      "glutes"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/single-leg-cable-kickback.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/glutes/single-leg-cable-kickback.png"
    },
    "tags": [
      "glutes",
      "cable",
      "싱글 다리 케이블 kick등"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.470Z",
    "updatedAt": "2025-08-02T14:02:52.470Z"
  },
  {
    "id": "smith-machine-hip-thrust",
    "name": {
      "english": "Smith Machine Hip Thrust",
      "korean": "스미스 머신 힙 쓰러스트",
      "romanization": "smithmachinehipthrust"
    },
    "description": {
      "english": "Smith Machine Hip Thrust is an effective exercise for targeting the glutes.",
      "korean": "스미스 머신 힙 쓰러스트은(는) glutes을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "glutes"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "machine"
    ],
    "category": "isolation",
    "bodyParts": [
      "glutes"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the machine in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "machine을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/smith-machine-hip-thrust.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/glutes/smith-machine-hip-thrust.png"
    },
    "tags": [
      "glutes",
      "machine",
      "스미스 머신 힙 쓰러스트"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.470Z",
    "updatedAt": "2025-08-02T14:02:52.470Z"
  },
  {
    "id": "barbell-good-morning",
    "name": {
      "english": "Barbell Good Morning",
      "korean": "바벨 굿모닝",
      "romanization": "barbellgoodmorning"
    },
    "description": {
      "english": "Barbell Good Morning is an effective exercise for targeting the hamstrings.",
      "korean": "바벨 굿모닝은(는) hamstrings을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "hamstrings"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "barbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "hamstrings"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the barbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "barbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/barbell-good-morning.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/hamstrings/barbell-good-morning.png"
    },
    "tags": [
      "hamstrings",
      "barbell",
      "바벨 굿모닝"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.470Z",
    "updatedAt": "2025-08-02T14:02:52.470Z"
  },
  {
    "id": "dumbbell-stiff-leg-deadlift",
    "name": {
      "english": "Dumbbell Stiff Leg Deadlift",
      "korean": "덤벨 스티프 다리 데드리프트",
      "romanization": "dumbbellstifflegdeadlift"
    },
    "description": {
      "english": "Dumbbell Stiff Leg Deadlift is an effective exercise for targeting the hamstrings.",
      "korean": "덤벨 스티프 다리 데드리프트은(는) hamstrings을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "hamstrings"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "compound",
    "bodyParts": [
      "hamstrings"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/dumbbell-stiff-leg-deadlift.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/hamstrings/dumbbell-stiff-leg-deadlift.png"
    },
    "tags": [
      "hamstrings",
      "dumbbell",
      "덤벨 스티프 다리 데드리프트"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.470Z",
    "updatedAt": "2025-08-02T14:02:52.470Z"
  },
  {
    "id": "kneeling-leg-curl",
    "name": {
      "english": "Kneeling Leg Curl",
      "korean": "니링 다리 컬",
      "romanization": "kneelinglegcurl"
    },
    "description": {
      "english": "Kneeling Leg Curl is an effective exercise for targeting the hamstrings.",
      "korean": "니링 다리 컬은(는) hamstrings을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "hamstrings"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "isolation",
    "bodyParts": [
      "hamstrings"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/kneeling-leg-curl.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/hamstrings/kneeling-leg-curl.png"
    },
    "tags": [
      "hamstrings",
      "bodyweight",
      "니링 다리 컬"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.470Z",
    "updatedAt": "2025-08-02T14:02:52.470Z"
  },
  {
    "id": "lying-leg-curl",
    "name": {
      "english": "Lying Leg Curl",
      "korean": "라잉 다리 컬",
      "romanization": "lyinglegcurl"
    },
    "description": {
      "english": "Lying Leg Curl is an effective exercise for targeting the hamstrings.",
      "korean": "라잉 다리 컬은(는) hamstrings을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "hamstrings"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "isolation",
    "bodyParts": [
      "hamstrings"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/lying-leg-curl.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/hamstrings/lying-leg-curl.png"
    },
    "tags": [
      "hamstrings",
      "bodyweight",
      "라잉 다리 컬"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.470Z",
    "updatedAt": "2025-08-02T14:02:52.470Z"
  },
  {
    "id": "seated-leg-curl",
    "name": {
      "english": "Seated Leg Curl",
      "korean": "시티드 다리 컬",
      "romanization": "seatedlegcurl"
    },
    "description": {
      "english": "Seated Leg Curl is an effective exercise for targeting the hamstrings.",
      "korean": "시티드 다리 컬은(는) hamstrings을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "hamstrings"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "isolation",
    "bodyParts": [
      "hamstrings"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/seated-leg-curl.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/hamstrings/seated-leg-curl.png"
    },
    "tags": [
      "hamstrings",
      "bodyweight",
      "시티드 다리 컬"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.470Z",
    "updatedAt": "2025-08-02T14:02:52.470Z"
  },
  {
    "id": "single-leg-curl",
    "name": {
      "english": "Single Leg Curl",
      "korean": "싱글 다리 컬",
      "romanization": "singlelegcurl"
    },
    "description": {
      "english": "Single Leg Curl is an effective exercise for targeting the hamstrings.",
      "korean": "싱글 다리 컬은(는) hamstrings을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "hamstrings"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "isolation",
    "bodyParts": [
      "hamstrings"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/single-leg-curl.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/hamstrings/single-leg-curl.png"
    },
    "tags": [
      "hamstrings",
      "bodyweight",
      "싱글 다리 컬"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.470Z",
    "updatedAt": "2025-08-02T14:02:52.470Z"
  },
  {
    "id": "stiff-leg-deadlift",
    "name": {
      "english": "Stiff Leg Deadlift",
      "korean": "스티프 다리 데드리프트",
      "romanization": "stifflegdeadlift"
    },
    "description": {
      "english": "Stiff Leg Deadlift is an effective exercise for targeting the hamstrings.",
      "korean": "스티프 다리 데드리프트은(는) hamstrings을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "hamstrings"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "compound",
    "bodyParts": [
      "hamstrings"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/stiff-leg-deadlift.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/hamstrings/stiff-leg-deadlift.png"
    },
    "tags": [
      "hamstrings",
      "bodyweight",
      "스티프 다리 데드리프트"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.470Z",
    "updatedAt": "2025-08-02T14:02:52.470Z"
  },
  {
    "id": "sumo-deadlift",
    "name": {
      "english": "Sumo Deadlift",
      "korean": "스모 데드리프트",
      "romanization": "sumodeadlift"
    },
    "description": {
      "english": "Sumo Deadlift is an effective exercise for targeting the hamstrings.",
      "korean": "스모 데드리프트은(는) hamstrings을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "hamstrings"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "compound",
    "bodyParts": [
      "hamstrings"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/sumo-deadlift.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/hamstrings/sumo-deadlift.png"
    },
    "tags": [
      "hamstrings",
      "bodyweight",
      "스모 데드리프트"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.470Z",
    "updatedAt": "2025-08-02T14:02:52.470Z"
  },
  {
    "id": "assisted-dips",
    "name": {
      "english": "Assisted Dips",
      "korean": "어시스트 딥스s",
      "romanization": "assisteddips"
    },
    "description": {
      "english": "Assisted Dips is an effective exercise for targeting the chest.",
      "korean": "어시스트 딥스s은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "chest"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "compound",
    "bodyParts": [
      "pectorals"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/assisted-dips.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/pectorals/assisted-dips.png"
    },
    "tags": [
      "pectorals",
      "bodyweight",
      "어시스트 딥스s"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.470Z",
    "updatedAt": "2025-08-02T14:02:52.470Z"
  },
  {
    "id": "bench-dips",
    "name": {
      "english": "Bench Dips",
      "korean": "bench 딥스s",
      "romanization": "benchdips"
    },
    "description": {
      "english": "Bench Dips is an effective exercise for targeting the chest.",
      "korean": "bench 딥스s은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "chest"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "compound",
    "bodyParts": [
      "pectorals"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/bench-dips.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/pectorals/bench-dips.png"
    },
    "tags": [
      "pectorals",
      "bodyweight",
      "bench 딥스s"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.470Z",
    "updatedAt": "2025-08-02T14:02:52.470Z"
  },
  {
    "id": "cable-crossover-2",
    "name": {
      "english": "Cable Crossover 2",
      "korean": "케이블 crossover 2",
      "romanization": "cablecrossover"
    },
    "description": {
      "english": "Cable Crossover 2 is an effective exercise for targeting the chest.",
      "korean": "케이블 crossover 2은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "chest"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "isolation",
    "bodyParts": [
      "pectorals"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/cable-crossover-2.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/pectorals/cable-crossover-2.png"
    },
    "tags": [
      "pectorals",
      "cable",
      "케이블 crossover 2"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.470Z",
    "updatedAt": "2025-08-02T14:02:52.470Z"
  },
  {
    "id": "decline-cable-fly",
    "name": {
      "english": "Decline Cable Fly",
      "korean": "디클라인 케이블 플라이",
      "romanization": "declinecablefly"
    },
    "description": {
      "english": "Decline Cable Fly is an effective exercise for targeting the chest.",
      "korean": "디클라인 케이블 플라이은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "chest"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "isolation",
    "bodyParts": [
      "pectorals"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/decline-cable-fly.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/pectorals/decline-cable-fly.png"
    },
    "tags": [
      "pectorals",
      "cable",
      "디클라인 케이블 플라이"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.470Z",
    "updatedAt": "2025-08-02T14:02:52.470Z"
  },
  {
    "id": "decline-dumbbell-fly",
    "name": {
      "english": "Decline Dumbbell Fly",
      "korean": "디클라인 덤벨 플라이",
      "romanization": "declinedumbbellfly"
    },
    "description": {
      "english": "Decline Dumbbell Fly is an effective exercise for targeting the chest.",
      "korean": "디클라인 덤벨 플라이은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "chest"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "pectorals"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/decline-dumbbell-fly.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/pectorals/decline-dumbbell-fly.png"
    },
    "tags": [
      "pectorals",
      "dumbbell",
      "디클라인 덤벨 플라이"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.470Z",
    "updatedAt": "2025-08-02T14:02:52.470Z"
  },
  {
    "id": "dips-2",
    "name": {
      "english": "Dips 2",
      "korean": "딥스s 2",
      "romanization": "dips"
    },
    "description": {
      "english": "Dips 2 is an effective exercise for targeting the chest.",
      "korean": "딥스s 2은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "chest"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "compound",
    "bodyParts": [
      "pectorals"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/dips-2.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/pectorals/dips-2.png"
    },
    "tags": [
      "pectorals",
      "bodyweight",
      "딥스s 2"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.471Z",
    "updatedAt": "2025-08-02T14:02:52.471Z"
  },
  {
    "id": "dumbbell-bench-press",
    "name": {
      "english": "Dumbbell Bench Press",
      "korean": "덤벨 bench 프레스",
      "romanization": "dumbbellbenchpress"
    },
    "description": {
      "english": "Dumbbell Bench Press is an effective exercise for targeting the chest.",
      "korean": "덤벨 bench 프레스은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "chest"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "compound",
    "bodyParts": [
      "pectorals"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/dumbbell-bench-press.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/pectorals/dumbbell-bench-press.png"
    },
    "tags": [
      "pectorals",
      "dumbbell",
      "덤벨 bench 프레스"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.471Z",
    "updatedAt": "2025-08-02T14:02:52.471Z"
  },
  {
    "id": "dumbbell-chest-fly",
    "name": {
      "english": "Dumbbell Chest Fly",
      "korean": "덤벨 가슴 플라이",
      "romanization": "dumbbellchestfly"
    },
    "description": {
      "english": "Dumbbell Chest Fly is an effective exercise for targeting the chest.",
      "korean": "덤벨 가슴 플라이은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "chest"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "pectorals"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/dumbbell-chest-fly.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/pectorals/dumbbell-chest-fly.png"
    },
    "tags": [
      "pectorals",
      "dumbbell",
      "덤벨 가슴 플라이"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.471Z",
    "updatedAt": "2025-08-02T14:02:52.471Z"
  },
  {
    "id": "incline-barbell-bench-press-2",
    "name": {
      "english": "Incline Barbell Bench Press 2",
      "korean": "인클라인 바벨 bench 프레스 2",
      "romanization": "inclinebarbellbenchpress"
    },
    "description": {
      "english": "Incline Barbell Bench Press 2 is an effective exercise for targeting the chest.",
      "korean": "인클라인 바벨 bench 프레스 2은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "chest"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "barbell"
    ],
    "category": "compound",
    "bodyParts": [
      "pectorals"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the barbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "barbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/incline-barbell-bench-press-2.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/pectorals/incline-barbell-bench-press-2.png"
    },
    "tags": [
      "pectorals",
      "barbell",
      "인클라인 바벨 bench 프레스 2"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.471Z",
    "updatedAt": "2025-08-02T14:02:52.471Z"
  },
  {
    "id": "machine-chest-fly",
    "name": {
      "english": "Machine Chest Fly",
      "korean": "머신 가슴 플라이",
      "romanization": "machinechestfly"
    },
    "description": {
      "english": "Machine Chest Fly is an effective exercise for targeting the chest.",
      "korean": "머신 가슴 플라이은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "chest"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "machine"
    ],
    "category": "isolation",
    "bodyParts": [
      "pectorals"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the machine in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "machine을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/machine-chest-fly.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/pectorals/machine-chest-fly.png"
    },
    "tags": [
      "pectorals",
      "machine",
      "머신 가슴 플라이"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.471Z",
    "updatedAt": "2025-08-02T14:02:52.471Z"
  },
  {
    "id": "machine-chest-press",
    "name": {
      "english": "Machine Chest Press",
      "korean": "머신 가슴 프레스",
      "romanization": "machinechestpress"
    },
    "description": {
      "english": "Machine Chest Press is an effective exercise for targeting the chest.",
      "korean": "머신 가슴 프레스은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "chest"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "machine"
    ],
    "category": "compound",
    "bodyParts": [
      "pectorals"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the machine in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "machine을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/machine-chest-press.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/pectorals/machine-chest-press.png"
    },
    "tags": [
      "pectorals",
      "machine",
      "머신 가슴 프레스"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.471Z",
    "updatedAt": "2025-08-02T14:02:52.471Z"
  },
  {
    "id": "machine-dips",
    "name": {
      "english": "Machine Dips",
      "korean": "머신 딥스s",
      "romanization": "machinedips"
    },
    "description": {
      "english": "Machine Dips is an effective exercise for targeting the chest.",
      "korean": "머신 딥스s은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "chest"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "machine"
    ],
    "category": "compound",
    "bodyParts": [
      "pectorals"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the machine in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "machine을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/machine-dips.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/pectorals/machine-dips.png"
    },
    "tags": [
      "pectorals",
      "machine",
      "머신 딥스s"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.471Z",
    "updatedAt": "2025-08-02T14:02:52.471Z"
  },
  {
    "id": "pec-dec-fly",
    "name": {
      "english": "Pec Dec Fly",
      "korean": "펙덱 플라이",
      "romanization": "pecdecfly"
    },
    "description": {
      "english": "Pec Dec Fly is an effective exercise for targeting the chest.",
      "korean": "펙덱 플라이은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "chest"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "isolation",
    "bodyParts": [
      "pectorals"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/pec-dec-fly.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/pectorals/pec-dec-fly.png"
    },
    "tags": [
      "pectorals",
      "bodyweight",
      "펙덱 플라이"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.471Z",
    "updatedAt": "2025-08-02T14:02:52.471Z"
  },
  {
    "id": "plate-chest-press",
    "name": {
      "english": "Plate Chest Press",
      "korean": "플레이트 가슴 프레스",
      "romanization": "platechestpress"
    },
    "description": {
      "english": "Plate Chest Press is an effective exercise for targeting the chest.",
      "korean": "플레이트 가슴 프레스은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "chest"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "weight plate"
    ],
    "category": "compound",
    "bodyParts": [
      "pectorals"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the weight plate in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "weight plate을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/plate-chest-press.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/pectorals/plate-chest-press.png"
    },
    "tags": [
      "pectorals",
      "weight plate",
      "플레이트 가슴 프레스"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.471Z",
    "updatedAt": "2025-08-02T14:02:52.471Z"
  },
  {
    "id": "barbell-bulgarian-split-squat",
    "name": {
      "english": "Barbell Bulgarian Split Squat",
      "korean": "바벨 불가리안 스플릿 스쿼트",
      "romanization": "barbellbulgariansplitsquat"
    },
    "description": {
      "english": "Barbell Bulgarian Split Squat is an effective exercise for targeting the quadriceps.",
      "korean": "바벨 불가리안 스플릿 스쿼트은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "barbell"
    ],
    "category": "compound",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the barbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "barbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/barbell-bulgarian-split-squat.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/quadriceps/barbell-bulgarian-split-squat.png"
    },
    "tags": [
      "quadriceps",
      "barbell",
      "바벨 불가리안 스플릿 스쿼트"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.471Z",
    "updatedAt": "2025-08-02T14:02:52.471Z"
  },
  {
    "id": "barbell-front-squat",
    "name": {
      "english": "Barbell Front Squat",
      "korean": "바벨 프론트 스쿼트",
      "romanization": "barbellfrontsquat"
    },
    "description": {
      "english": "Barbell Front Squat is an effective exercise for targeting the quadriceps.",
      "korean": "바벨 프론트 스쿼트은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "barbell"
    ],
    "category": "compound",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the barbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "barbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/barbell-front-squat.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/quadriceps/barbell-front-squat.png"
    },
    "tags": [
      "quadriceps",
      "barbell",
      "바벨 프론트 스쿼트"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.471Z",
    "updatedAt": "2025-08-02T14:02:52.471Z"
  },
  {
    "id": "barbell-lunge",
    "name": {
      "english": "Barbell Lunge",
      "korean": "바벨 런지",
      "romanization": "barbelllunge"
    },
    "description": {
      "english": "Barbell Lunge is an effective exercise for targeting the quadriceps.",
      "korean": "바벨 런지은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "barbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the barbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "barbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/barbell-lunge.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/quadriceps/barbell-lunge.png"
    },
    "tags": [
      "quadriceps",
      "barbell",
      "바벨 런지"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.471Z",
    "updatedAt": "2025-08-02T14:02:52.471Z"
  },
  {
    "id": "belt-squat",
    "name": {
      "english": "Belt Squat",
      "korean": "벨트 스쿼트",
      "romanization": "beltsquat"
    },
    "description": {
      "english": "Belt Squat is an effective exercise for targeting the quadriceps.",
      "korean": "벨트 스쿼트은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "compound",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/belt-squat.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/quadriceps/belt-squat.png"
    },
    "tags": [
      "quadriceps",
      "bodyweight",
      "벨트 스쿼트"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.471Z",
    "updatedAt": "2025-08-02T14:02:52.471Z"
  },
  {
    "id": "bodyweight-lunge",
    "name": {
      "english": "Bodyweight Lunge",
      "korean": "맨몸 런지",
      "romanization": "bodyweightlunge"
    },
    "description": {
      "english": "Bodyweight Lunge is an effective exercise for targeting the quadriceps.",
      "korean": "맨몸 런지은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "isolation",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/bodyweight-lunge.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/quadriceps/bodyweight-lunge.png"
    },
    "tags": [
      "quadriceps",
      "bodyweight",
      "맨몸 런지"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.471Z",
    "updatedAt": "2025-08-02T14:02:52.471Z"
  },
  {
    "id": "bodyweight-squat",
    "name": {
      "english": "Bodyweight Squat",
      "korean": "맨몸 스쿼트",
      "romanization": "bodyweightsquat"
    },
    "description": {
      "english": "Bodyweight Squat is an effective exercise for targeting the quadriceps.",
      "korean": "맨몸 스쿼트은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "compound",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/bodyweight-squat.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/quadriceps/bodyweight-squat.png"
    },
    "tags": [
      "quadriceps",
      "bodyweight",
      "맨몸 스쿼트"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.471Z",
    "updatedAt": "2025-08-02T14:02:52.471Z"
  },
  {
    "id": "bulgarian-split-squat-2",
    "name": {
      "english": "Bulgarian Split Squat 2",
      "korean": "불가리안 스플릿 스쿼트 2",
      "romanization": "bulgariansplitsquat"
    },
    "description": {
      "english": "Bulgarian Split Squat 2 is an effective exercise for targeting the quadriceps.",
      "korean": "불가리안 스플릿 스쿼트 2은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "compound",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/bulgarian-split-squat-2.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/quadriceps/bulgarian-split-squat-2.png"
    },
    "tags": [
      "quadriceps",
      "bodyweight",
      "불가리안 스플릿 스쿼트 2"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.471Z",
    "updatedAt": "2025-08-02T14:02:52.471Z"
  },
  {
    "id": "dumbbell-squat-2",
    "name": {
      "english": "Dumbbell Squat 2",
      "korean": "덤벨 스쿼트 2",
      "romanization": "dumbbellsquat"
    },
    "description": {
      "english": "Dumbbell Squat 2 is an effective exercise for targeting the quadriceps.",
      "korean": "덤벨 스쿼트 2은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "compound",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/dumbbell-squat-2.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/quadriceps/dumbbell-squat-2.png"
    },
    "tags": [
      "quadriceps",
      "dumbbell",
      "덤벨 스쿼트 2"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.471Z",
    "updatedAt": "2025-08-02T14:02:52.471Z"
  },
  {
    "id": "gym-ball-squat",
    "name": {
      "english": "Gym Ball Squat",
      "korean": "짐볼 스쿼트",
      "romanization": "gymballsquat"
    },
    "description": {
      "english": "Gym Ball Squat is an effective exercise for targeting the quadriceps.",
      "korean": "짐볼 스쿼트은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "compound",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/gym-ball-squat.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/quadriceps/gym-ball-squat.png"
    },
    "tags": [
      "quadriceps",
      "bodyweight",
      "짐볼 스쿼트"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.471Z",
    "updatedAt": "2025-08-02T14:02:52.471Z"
  },
  {
    "id": "hack_squat",
    "name": {
      "english": "Hack_squat",
      "korean": "핵_스쿼트",
      "romanization": "hacksquat"
    },
    "description": {
      "english": "Hack_squat is an effective exercise for targeting the quadriceps.",
      "korean": "핵_스쿼트은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "compound",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/hack_squat.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/quadriceps/hack_squat.png"
    },
    "tags": [
      "quadriceps",
      "bodyweight",
      "핵_스쿼트"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.471Z",
    "updatedAt": "2025-08-02T14:02:52.471Z"
  },
  {
    "id": "kettlebell-squat",
    "name": {
      "english": "Kettlebell Squat",
      "korean": "케틀벨 스쿼트",
      "romanization": "kettlebellsquat"
    },
    "description": {
      "english": "Kettlebell Squat is an effective exercise for targeting the quadriceps.",
      "korean": "케틀벨 스쿼트은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "kettlebell"
    ],
    "category": "compound",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the kettlebell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "kettlebell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/kettlebell-squat.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/quadriceps/kettlebell-squat.png"
    },
    "tags": [
      "quadriceps",
      "kettlebell",
      "케틀벨 스쿼트"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.472Z",
    "updatedAt": "2025-08-02T14:02:52.472Z"
  },
  {
    "id": "landmine-squat-2",
    "name": {
      "english": "Landmine Squat 2",
      "korean": "랜드마인 스쿼트 2",
      "romanization": "landminesquat"
    },
    "description": {
      "english": "Landmine Squat 2 is an effective exercise for targeting the quadriceps.",
      "korean": "랜드마인 스쿼트 2은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "compound",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/landmine-squat-2.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/quadriceps/landmine-squat-2.png"
    },
    "tags": [
      "quadriceps",
      "bodyweight",
      "랜드마인 스쿼트 2"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.472Z",
    "updatedAt": "2025-08-02T14:02:52.472Z"
  },
  {
    "id": "leg-extension-2",
    "name": {
      "english": "Leg Extension 2",
      "korean": "다리 익스텐션 2",
      "romanization": "legextension"
    },
    "description": {
      "english": "Leg Extension 2 is an effective exercise for targeting the quadriceps.",
      "korean": "다리 익스텐션 2은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "isolation",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/leg-extension-2.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/quadriceps/leg-extension-2.png"
    },
    "tags": [
      "quadriceps",
      "bodyweight",
      "다리 익스텐션 2"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.472Z",
    "updatedAt": "2025-08-02T14:02:52.472Z"
  },
  {
    "id": "machine-leg-press",
    "name": {
      "english": "Machine Leg Press",
      "korean": "머신 다리 프레스",
      "romanization": "machinelegpress"
    },
    "description": {
      "english": "Machine Leg Press is an effective exercise for targeting the quadriceps.",
      "korean": "머신 다리 프레스은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "machine"
    ],
    "category": "compound",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the machine in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "machine을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/machine-leg-press.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/quadriceps/machine-leg-press.png"
    },
    "tags": [
      "quadriceps",
      "machine",
      "머신 다리 프레스"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.472Z",
    "updatedAt": "2025-08-02T14:02:52.472Z"
  },
  {
    "id": "reverse-v-squat",
    "name": {
      "english": "Reverse V Squat",
      "korean": "리버스 v 스쿼트",
      "romanization": "reversevsquat"
    },
    "description": {
      "english": "Reverse V Squat is an effective exercise for targeting the quadriceps.",
      "korean": "리버스 v 스쿼트은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "compound",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/reverse-v-squat.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/quadriceps/reverse-v-squat.png"
    },
    "tags": [
      "quadriceps",
      "bodyweight",
      "리버스 v 스쿼트"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.472Z",
    "updatedAt": "2025-08-02T14:02:52.472Z"
  },
  {
    "id": "single-leg-extension",
    "name": {
      "english": "Single Leg Extension",
      "korean": "싱글 다리 익스텐션",
      "romanization": "singlelegextension"
    },
    "description": {
      "english": "Single Leg Extension is an effective exercise for targeting the quadriceps.",
      "korean": "싱글 다리 익스텐션은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "isolation",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/single-leg-extension.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/quadriceps/single-leg-extension.png"
    },
    "tags": [
      "quadriceps",
      "bodyweight",
      "싱글 다리 익스텐션"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.472Z",
    "updatedAt": "2025-08-02T14:02:52.472Z"
  },
  {
    "id": "single-leg-press",
    "name": {
      "english": "Single Leg Press",
      "korean": "싱글 다리 프레스",
      "romanization": "singlelegpress"
    },
    "description": {
      "english": "Single Leg Press is an effective exercise for targeting the quadriceps.",
      "korean": "싱글 다리 프레스은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "compound",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/single-leg-press.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/quadriceps/single-leg-press.png"
    },
    "tags": [
      "quadriceps",
      "bodyweight",
      "싱글 다리 프레스"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.472Z",
    "updatedAt": "2025-08-02T14:02:52.472Z"
  },
  {
    "id": "smith-machine-lunge",
    "name": {
      "english": "Smith Machine Lunge",
      "korean": "스미스 머신 런지",
      "romanization": "smithmachinelunge"
    },
    "description": {
      "english": "Smith Machine Lunge is an effective exercise for targeting the quadriceps.",
      "korean": "스미스 머신 런지은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "machine"
    ],
    "category": "isolation",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the machine in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "machine을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/smith-machine-lunge.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/quadriceps/smith-machine-lunge.png"
    },
    "tags": [
      "quadriceps",
      "machine",
      "스미스 머신 런지"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.472Z",
    "updatedAt": "2025-08-02T14:02:52.472Z"
  },
  {
    "id": "smith-machine-squat-1754132897721",
    "name": {
      "english": "Smith Machine Squat 1754132897721",
      "korean": "스미스 머신 스쿼트 1754132897721",
      "romanization": "smithmachinesquat"
    },
    "description": {
      "english": "Smith Machine Squat 1754132897721 is an effective exercise for targeting the quadriceps.",
      "korean": "스미스 머신 스쿼트 1754132897721은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "machine"
    ],
    "category": "compound",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the machine in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "machine을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/smith-machine-squat-1754132897721.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/quadriceps/smith-machine-squat-1754132897721.png"
    },
    "tags": [
      "quadriceps",
      "machine",
      "스미스 머신 스쿼트 1754132897721"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.472Z",
    "updatedAt": "2025-08-02T14:02:52.472Z"
  },
  {
    "id": "smith-machine-squat-2",
    "name": {
      "english": "Smith Machine Squat 2",
      "korean": "스미스 머신 스쿼트 2",
      "romanization": "smithmachinesquat"
    },
    "description": {
      "english": "Smith Machine Squat 2 is an effective exercise for targeting the quadriceps.",
      "korean": "스미스 머신 스쿼트 2은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "machine"
    ],
    "category": "compound",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the machine in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "machine을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/smith-machine-squat-2.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/quadriceps/smith-machine-squat-2.png"
    },
    "tags": [
      "quadriceps",
      "machine",
      "스미스 머신 스쿼트 2"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.472Z",
    "updatedAt": "2025-08-02T14:02:52.472Z"
  },
  {
    "id": "barbell-shrug-2",
    "name": {
      "english": "Barbell Shrug 2",
      "korean": "바벨 슈러그 2",
      "romanization": "barbellshrug"
    },
    "description": {
      "english": "Barbell Shrug 2 is an effective exercise for targeting the traps.",
      "korean": "바벨 슈러그 2은(는) traps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "traps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "barbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "traps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the barbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "barbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/traps/barbell-shrug-2.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/traps/barbell-shrug-2.png"
    },
    "tags": [
      "traps",
      "barbell",
      "바벨 슈러그 2"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.472Z",
    "updatedAt": "2025-08-02T14:02:52.472Z"
  },
  {
    "id": "barbell-upright-row",
    "name": {
      "english": "Barbell Upright Row",
      "korean": "바벨 업라이트 로우",
      "romanization": "barbelluprightrow"
    },
    "description": {
      "english": "Barbell Upright Row is an effective exercise for targeting the traps.",
      "korean": "바벨 업라이트 로우은(는) traps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "traps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "barbell"
    ],
    "category": "compound",
    "bodyParts": [
      "traps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the barbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "barbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/traps/barbell-upright-row.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/traps/barbell-upright-row.png"
    },
    "tags": [
      "traps",
      "barbell",
      "바벨 업라이트 로우"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.472Z",
    "updatedAt": "2025-08-02T14:02:52.472Z"
  },
  {
    "id": "cable-shrug",
    "name": {
      "english": "Cable Shrug",
      "korean": "케이블 슈러그",
      "romanization": "cableshrug"
    },
    "description": {
      "english": "Cable Shrug is an effective exercise for targeting the traps.",
      "korean": "케이블 슈러그은(는) traps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "traps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "isolation",
    "bodyParts": [
      "traps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/traps/cable-shrug.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/traps/cable-shrug.png"
    },
    "tags": [
      "traps",
      "cable",
      "케이블 슈러그"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.472Z",
    "updatedAt": "2025-08-02T14:02:52.472Z"
  },
  {
    "id": "cable-upright-row",
    "name": {
      "english": "Cable Upright Row",
      "korean": "케이블 업라이트 로우",
      "romanization": "cableuprightrow"
    },
    "description": {
      "english": "Cable Upright Row is an effective exercise for targeting the traps.",
      "korean": "케이블 업라이트 로우은(는) traps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "traps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "compound",
    "bodyParts": [
      "traps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/traps/cable-upright-row.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/traps/cable-upright-row.png"
    },
    "tags": [
      "traps",
      "cable",
      "케이블 업라이트 로우"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.472Z",
    "updatedAt": "2025-08-02T14:02:52.472Z"
  },
  {
    "id": "chest-supported-dumbbell-shrug",
    "name": {
      "english": "Chest Supported Dumbbell Shrug",
      "korean": "가슴 supported 덤벨 슈러그",
      "romanization": "chestsupporteddumbbellshrug"
    },
    "description": {
      "english": "Chest Supported Dumbbell Shrug is an effective exercise for targeting the traps.",
      "korean": "가슴 supported 덤벨 슈러그은(는) traps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "traps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "traps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/traps/chest-supported-dumbbell-shrug.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/traps/chest-supported-dumbbell-shrug.png"
    },
    "tags": [
      "traps",
      "dumbbell",
      "가슴 supported 덤벨 슈러그"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.472Z",
    "updatedAt": "2025-08-02T14:02:52.472Z"
  },
  {
    "id": "dumbbell-shrug",
    "name": {
      "english": "Dumbbell Shrug",
      "korean": "덤벨 슈러그",
      "romanization": "dumbbellshrug"
    },
    "description": {
      "english": "Dumbbell Shrug is an effective exercise for targeting the traps.",
      "korean": "덤벨 슈러그은(는) traps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "traps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "traps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/traps/dumbbell-shrug.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/traps/dumbbell-shrug.png"
    },
    "tags": [
      "traps",
      "dumbbell",
      "덤벨 슈러그"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.473Z",
    "updatedAt": "2025-08-02T14:02:52.473Z"
  },
  {
    "id": "dumbbell-upright-row",
    "name": {
      "english": "Dumbbell Upright Row",
      "korean": "덤벨 업라이트 로우",
      "romanization": "dumbbelluprightrow"
    },
    "description": {
      "english": "Dumbbell Upright Row is an effective exercise for targeting the traps.",
      "korean": "덤벨 업라이트 로우은(는) traps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "traps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "compound",
    "bodyParts": [
      "traps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/traps/dumbbell-upright-row.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/traps/dumbbell-upright-row.png"
    },
    "tags": [
      "traps",
      "dumbbell",
      "덤벨 업라이트 로우"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.473Z",
    "updatedAt": "2025-08-02T14:02:52.473Z"
  },
  {
    "id": "ez-bar-upright-row",
    "name": {
      "english": "Ez Bar Upright Row",
      "korean": "이지바 업라이트 로우",
      "romanization": "ezbaruprightrow"
    },
    "description": {
      "english": "Ez Bar Upright Row is an effective exercise for targeting the traps.",
      "korean": "이지바 업라이트 로우은(는) traps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "traps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "compound",
    "bodyParts": [
      "traps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/traps/ez-bar-upright-row.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/traps/ez-bar-upright-row.png"
    },
    "tags": [
      "traps",
      "bodyweight",
      "이지바 업라이트 로우"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.473Z",
    "updatedAt": "2025-08-02T14:02:52.473Z"
  },
  {
    "id": "single-arm-dumbbell-upright-row",
    "name": {
      "english": "Single Arm Dumbbell Upright Row",
      "korean": "싱글 arm 덤벨 업라이트 로우",
      "romanization": "singlearmdumbbelluprightrow"
    },
    "description": {
      "english": "Single Arm Dumbbell Upright Row is an effective exercise for targeting the traps.",
      "korean": "싱글 arm 덤벨 업라이트 로우은(는) traps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "traps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "compound",
    "bodyParts": [
      "traps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/traps/single-arm-dumbbell-upright-row.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/traps/single-arm-dumbbell-upright-row.png"
    },
    "tags": [
      "traps",
      "dumbbell",
      "싱글 arm 덤벨 업라이트 로우"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.473Z",
    "updatedAt": "2025-08-02T14:02:52.473Z"
  },
  {
    "id": "smith-machine-shrug",
    "name": {
      "english": "Smith Machine Shrug",
      "korean": "스미스 머신 슈러그",
      "romanization": "smithmachineshrug"
    },
    "description": {
      "english": "Smith Machine Shrug is an effective exercise for targeting the traps.",
      "korean": "스미스 머신 슈러그은(는) traps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "traps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "machine"
    ],
    "category": "isolation",
    "bodyParts": [
      "traps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the machine in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "machine을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/traps/smith-machine-shrug.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/traps/smith-machine-shrug.png"
    },
    "tags": [
      "traps",
      "machine",
      "스미스 머신 슈러그"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.473Z",
    "updatedAt": "2025-08-02T14:02:52.473Z"
  },
  {
    "id": "barbell-incline-tricep-extension",
    "name": {
      "english": "Barbell Incline Tricep Extension",
      "korean": "바벨 인클라인 삼두근 익스텐션",
      "romanization": "barbellinclinetricepextension"
    },
    "description": {
      "english": "Barbell Incline Tricep Extension is an effective exercise for targeting the triceps.",
      "korean": "바벨 인클라인 삼두근 익스텐션은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "barbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the barbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "barbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/barbell-incline-tricep-extension.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/triceps/barbell-incline-tricep-extension.png"
    },
    "tags": [
      "triceps",
      "barbell",
      "바벨 인클라인 삼두근 익스텐션"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.473Z",
    "updatedAt": "2025-08-02T14:02:52.473Z"
  },
  {
    "id": "barbell-lying-tricep-extension",
    "name": {
      "english": "Barbell Lying Tricep Extension",
      "korean": "바벨 라잉 삼두근 익스텐션",
      "romanization": "barbelllyingtricepextension"
    },
    "description": {
      "english": "Barbell Lying Tricep Extension is an effective exercise for targeting the triceps.",
      "korean": "바벨 라잉 삼두근 익스텐션은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "barbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the barbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "barbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/barbell-lying-tricep-extension.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/triceps/barbell-lying-tricep-extension.png"
    },
    "tags": [
      "triceps",
      "barbell",
      "바벨 라잉 삼두근 익스텐션"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.473Z",
    "updatedAt": "2025-08-02T14:02:52.473Z"
  },
  {
    "id": "barbell-tricep-extension",
    "name": {
      "english": "Barbell Tricep Extension",
      "korean": "바벨 삼두근 익스텐션",
      "romanization": "barbelltricepextension"
    },
    "description": {
      "english": "Barbell Tricep Extension is an effective exercise for targeting the triceps.",
      "korean": "바벨 삼두근 익스텐션은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "barbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the barbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "barbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/barbell-tricep-extension.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/triceps/barbell-tricep-extension.png"
    },
    "tags": [
      "triceps",
      "barbell",
      "바벨 삼두근 익스텐션"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.473Z",
    "updatedAt": "2025-08-02T14:02:52.473Z"
  },
  {
    "id": "cable-incline-tricep-extension",
    "name": {
      "english": "Cable Incline Tricep Extension",
      "korean": "케이블 인클라인 삼두근 익스텐션",
      "romanization": "cableinclinetricepextension"
    },
    "description": {
      "english": "Cable Incline Tricep Extension is an effective exercise for targeting the triceps.",
      "korean": "케이블 인클라인 삼두근 익스텐션은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "isolation",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/cable-incline-tricep-extension.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/triceps/cable-incline-tricep-extension.png"
    },
    "tags": [
      "triceps",
      "cable",
      "케이블 인클라인 삼두근 익스텐션"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.473Z",
    "updatedAt": "2025-08-02T14:02:52.473Z"
  },
  {
    "id": "cable-overhead-tricep-extension",
    "name": {
      "english": "Cable Overhead Tricep Extension",
      "korean": "케이블 오버헤드 삼두근 익스텐션",
      "romanization": "cableoverheadtricepextension"
    },
    "description": {
      "english": "Cable Overhead Tricep Extension is an effective exercise for targeting the triceps.",
      "korean": "케이블 오버헤드 삼두근 익스텐션은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "isolation",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/cable-overhead-tricep-extension.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/triceps/cable-overhead-tricep-extension.png"
    },
    "tags": [
      "triceps",
      "cable",
      "케이블 오버헤드 삼두근 익스텐션"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.473Z",
    "updatedAt": "2025-08-02T14:02:52.473Z"
  },
  {
    "id": "cable-reverse-grip-tricep-pushdown",
    "name": {
      "english": "Cable Reverse Grip Tricep Pushdown",
      "korean": "케이블 리버스 그립 삼두근 pushdown",
      "romanization": "cablereversegriptriceppushdown"
    },
    "description": {
      "english": "Cable Reverse Grip Tricep Pushdown is an effective exercise for targeting the triceps.",
      "korean": "케이블 리버스 그립 삼두근 pushdown은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "isolation",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/cable-reverse-grip-tricep-pushdown.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/triceps/cable-reverse-grip-tricep-pushdown.png"
    },
    "tags": [
      "triceps",
      "cable",
      "케이블 리버스 그립 삼두근 pushdown"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.473Z",
    "updatedAt": "2025-08-02T14:02:52.473Z"
  },
  {
    "id": "cable-rope-tricep-extension",
    "name": {
      "english": "Cable Rope Tricep Extension",
      "korean": "케이블 로프 삼두근 익스텐션",
      "romanization": "cableropetricepextension"
    },
    "description": {
      "english": "Cable Rope Tricep Extension is an effective exercise for targeting the triceps.",
      "korean": "케이블 로프 삼두근 익스텐션은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "isolation",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/cable-rope-tricep-extension.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/triceps/cable-rope-tricep-extension.png"
    },
    "tags": [
      "triceps",
      "cable",
      "케이블 로프 삼두근 익스텐션"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.473Z",
    "updatedAt": "2025-08-02T14:02:52.473Z"
  },
  {
    "id": "cable-single-arm-reverse-grip-tricep-pushdown",
    "name": {
      "english": "Cable Single Arm Reverse Grip Tricep Pushdown",
      "korean": "케이블 싱글 arm 리버스 그립 삼두근 pushdown",
      "romanization": "cablesinglearmreversegriptriceppushdown"
    },
    "description": {
      "english": "Cable Single Arm Reverse Grip Tricep Pushdown is an effective exercise for targeting the triceps.",
      "korean": "케이블 싱글 arm 리버스 그립 삼두근 pushdown은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "isolation",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/cable-single-arm-reverse-grip-tricep-pushdown.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/triceps/cable-single-arm-reverse-grip-tricep-pushdown.png"
    },
    "tags": [
      "triceps",
      "cable",
      "케이블 싱글 arm 리버스 그립 삼두근 pushdown"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.473Z",
    "updatedAt": "2025-08-02T14:02:52.473Z"
  },
  {
    "id": "cable-tricep-kickback",
    "name": {
      "english": "Cable Tricep Kickback",
      "korean": "케이블 삼두근 kick등",
      "romanization": "cabletricepkickback"
    },
    "description": {
      "english": "Cable Tricep Kickback is an effective exercise for targeting the triceps.",
      "korean": "케이블 삼두근 kick등은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "isolation",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/cable-tricep-kickback.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/triceps/cable-tricep-kickback.png"
    },
    "tags": [
      "triceps",
      "cable",
      "케이블 삼두근 kick등"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.473Z",
    "updatedAt": "2025-08-02T14:02:52.473Z"
  },
  {
    "id": "cable-v-bar-tricep-pushdown",
    "name": {
      "english": "Cable V Bar Tricep Pushdown",
      "korean": "케이블 V바 삼두근 pushdown",
      "romanization": "cablevbartriceppushdown"
    },
    "description": {
      "english": "Cable V Bar Tricep Pushdown is an effective exercise for targeting the triceps.",
      "korean": "케이블 V바 삼두근 pushdown은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "isolation",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/cable-v-bar-tricep-pushdown.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/triceps/cable-v-bar-tricep-pushdown.png"
    },
    "tags": [
      "triceps",
      "cable",
      "케이블 V바 삼두근 pushdown"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.473Z",
    "updatedAt": "2025-08-02T14:02:52.473Z"
  },
  {
    "id": "close-grip-bench-press",
    "name": {
      "english": "Close Grip Bench Press",
      "korean": "클로즈 그립 bench 프레스",
      "romanization": "closegripbenchpress"
    },
    "description": {
      "english": "Close Grip Bench Press is an effective exercise for targeting the triceps.",
      "korean": "클로즈 그립 bench 프레스은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "compound",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/close-grip-bench-press.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/triceps/close-grip-bench-press.png"
    },
    "tags": [
      "triceps",
      "bodyweight",
      "클로즈 그립 bench 프레스"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.473Z",
    "updatedAt": "2025-08-02T14:02:52.473Z"
  },
  {
    "id": "dumbbell-tricep-extension-2",
    "name": {
      "english": "Dumbbell Tricep Extension 2",
      "korean": "덤벨 삼두근 익스텐션 2",
      "romanization": "dumbbelltricepextension"
    },
    "description": {
      "english": "Dumbbell Tricep Extension 2 is an effective exercise for targeting the triceps.",
      "korean": "덤벨 삼두근 익스텐션 2은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/dumbbell-tricep-extension-2.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/triceps/dumbbell-tricep-extension-2.png"
    },
    "tags": [
      "triceps",
      "dumbbell",
      "덤벨 삼두근 익스텐션 2"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.473Z",
    "updatedAt": "2025-08-02T14:02:52.473Z"
  },
  {
    "id": "dumbbell-tricep-extension",
    "name": {
      "english": "Dumbbell Tricep Extension",
      "korean": "덤벨 삼두근 익스텐션",
      "romanization": "dumbbelltricepextension"
    },
    "description": {
      "english": "Dumbbell Tricep Extension is an effective exercise for targeting the triceps.",
      "korean": "덤벨 삼두근 익스텐션은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/dumbbell-tricep-extension.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/triceps/dumbbell-tricep-extension.png"
    },
    "tags": [
      "triceps",
      "dumbbell",
      "덤벨 삼두근 익스텐션"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.473Z",
    "updatedAt": "2025-08-02T14:02:52.473Z"
  },
  {
    "id": "dumbbell-tricep-kickback-2",
    "name": {
      "english": "Dumbbell Tricep Kickback 2",
      "korean": "덤벨 삼두근 kick등 2",
      "romanization": "dumbbelltricepkickback"
    },
    "description": {
      "english": "Dumbbell Tricep Kickback 2 is an effective exercise for targeting the triceps.",
      "korean": "덤벨 삼두근 kick등 2은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/dumbbell-tricep-kickback-2.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/triceps/dumbbell-tricep-kickback-2.png"
    },
    "tags": [
      "triceps",
      "dumbbell",
      "덤벨 삼두근 kick등 2"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.473Z",
    "updatedAt": "2025-08-02T14:02:52.473Z"
  },
  {
    "id": "kneeling-cable-overhead-tricep-extension",
    "name": {
      "english": "Kneeling Cable Overhead Tricep Extension",
      "korean": "니링 케이블 오버헤드 삼두근 익스텐션",
      "romanization": "kneelingcableoverheadtricepextension"
    },
    "description": {
      "english": "Kneeling Cable Overhead Tricep Extension is an effective exercise for targeting the triceps.",
      "korean": "니링 케이블 오버헤드 삼두근 익스텐션은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "isolation",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/kneeling-cable-overhead-tricep-extension.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/triceps/kneeling-cable-overhead-tricep-extension.png"
    },
    "tags": [
      "triceps",
      "cable",
      "니링 케이블 오버헤드 삼두근 익스텐션"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.473Z",
    "updatedAt": "2025-08-02T14:02:52.473Z"
  },
  {
    "id": "machine-tricep-extension-2",
    "name": {
      "english": "Machine Tricep Extension 2",
      "korean": "머신 삼두근 익스텐션 2",
      "romanization": "machinetricepextension"
    },
    "description": {
      "english": "Machine Tricep Extension 2 is an effective exercise for targeting the triceps.",
      "korean": "머신 삼두근 익스텐션 2은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "machine"
    ],
    "category": "isolation",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the machine in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "machine을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/machine-tricep-extension-2.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/triceps/machine-tricep-extension-2.png"
    },
    "tags": [
      "triceps",
      "machine",
      "머신 삼두근 익스텐션 2"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.473Z",
    "updatedAt": "2025-08-02T14:02:52.473Z"
  },
  {
    "id": "machine-tricep-extension",
    "name": {
      "english": "Machine Tricep Extension",
      "korean": "머신 삼두근 익스텐션",
      "romanization": "machinetricepextension"
    },
    "description": {
      "english": "Machine Tricep Extension is an effective exercise for targeting the triceps.",
      "korean": "머신 삼두근 익스텐션은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "machine"
    ],
    "category": "isolation",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the machine in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "machine을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/machine-tricep-extension.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/triceps/machine-tricep-extension.png"
    },
    "tags": [
      "triceps",
      "machine",
      "머신 삼두근 익스텐션"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.474Z",
    "updatedAt": "2025-08-02T14:02:52.474Z"
  },
  {
    "id": "single-arm-cable-tricep-extension",
    "name": {
      "english": "Single Arm Cable Tricep Extension",
      "korean": "싱글 arm 케이블 삼두근 익스텐션",
      "romanization": "singlearmcabletricepextension"
    },
    "description": {
      "english": "Single Arm Cable Tricep Extension is an effective exercise for targeting the triceps.",
      "korean": "싱글 arm 케이블 삼두근 익스텐션은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "isolation",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/single-arm-cable-tricep-extension.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/triceps/single-arm-cable-tricep-extension.png"
    },
    "tags": [
      "triceps",
      "cable",
      "싱글 arm 케이블 삼두근 익스텐션"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.474Z",
    "updatedAt": "2025-08-02T14:02:52.474Z"
  },
  {
    "id": "single-arm-dumbbell-tricep-extension",
    "name": {
      "english": "Single Arm Dumbbell Tricep Extension",
      "korean": "싱글 arm 덤벨 삼두근 익스텐션",
      "romanization": "singlearmdumbbelltricepextension"
    },
    "description": {
      "english": "Single Arm Dumbbell Tricep Extension is an effective exercise for targeting the triceps.",
      "korean": "싱글 arm 덤벨 삼두근 익스텐션은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/single-arm-dumbbell-tricep-extension.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-thumbnails/triceps/single-arm-dumbbell-tricep-extension.png"
    },
    "tags": [
      "triceps",
      "dumbbell",
      "싱글 arm 덤벨 삼두근 익스텐션"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "commonMistakes": {
      "english": [
        "Using too much weight",
        "Rushing through the movement"
      ],
      "korean": [
        "너무 무거운 무게 사용",
        "동작을 서두르기"
      ]
    },
    "alternatives": [],
    "createdAt": "2025-08-02T14:02:52.474Z",
    "updatedAt": "2025-08-02T14:02:52.474Z"
  },
  {
    "id": "dumbbell-row-seated",
    "name": {
      "english": "Dumbbell Row Seated",
      "korean": "덤벨 로우 시티드",
      "romanization": "dumbbell-row-seated"
    },
    "description": {
      "english": "Dumbbell Row Seated is an effective exercise for targeting the lats, rhomboids, middle back.",
      "korean": "덤벨 로우 시티드은(는) lats, rhomboids, middle back을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "lats",
        "rhomboids",
        "middle back"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "compound",
    "bodyParts": [
      "back"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/dumbbell-row-seated.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/dumbbell-row-seated.gif"
    },
    "tags": [
      "back",
      "dumbbell",
      "덤벨 로우 시티드"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.427Z",
    "updatedAt": "2025-08-02T14:32:29.427Z"
  },
  {
    "id": "lat-pulldown-standard",
    "name": {
      "english": "Lat Pulldown Standard",
      "korean": "광배근 풀다운 Standard",
      "romanization": "lat-pulldown-standard"
    },
    "description": {
      "english": "Lat Pulldown Standard is an effective exercise for targeting the lats, rhomboids, middle back.",
      "korean": "광배근 풀다운 Standard은(는) lats, rhomboids, middle back을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "lats",
        "rhomboids",
        "middle back"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "compound",
    "bodyParts": [
      "back"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/lat-pulldown-standard.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/lat-pulldown-standard.gif"
    },
    "tags": [
      "back",
      "bodyweight",
      "광배근 풀다운 Standard"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.429Z",
    "updatedAt": "2025-08-02T14:32:29.429Z"
  },
  {
    "id": "rowing-machine",
    "name": {
      "english": "Rowing Machine",
      "korean": "로잉 머신",
      "romanization": "rowing-machine"
    },
    "description": {
      "english": "Rowing Machine is an effective exercise for targeting the lats, rhomboids, middle back.",
      "korean": "로잉 머신은(는) lats, rhomboids, middle back을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "lats",
        "rhomboids",
        "middle back"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "machine"
    ],
    "category": "compound",
    "bodyParts": [
      "back"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the machine in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "machine을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/rowing-machine.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/back/rowing-machine.gif"
    },
    "tags": [
      "back",
      "machine",
      "로잉 머신"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.430Z",
    "updatedAt": "2025-08-02T14:32:29.430Z"
  },
  {
    "id": "barbell-bicep-curl",
    "name": {
      "english": "Barbell Bicep Curl",
      "korean": "바벨 이두근 컬",
      "romanization": "barbell-bicep-curl"
    },
    "description": {
      "english": "Barbell Bicep Curl is an effective exercise for targeting the biceps.",
      "korean": "바벨 이두근 컬은(는) biceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "biceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "barbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "biceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the barbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "barbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/barbell-bicep-curl.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/barbell-bicep-curl.gif"
    },
    "tags": [
      "biceps",
      "barbell",
      "바벨 이두근 컬"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.430Z",
    "updatedAt": "2025-08-02T14:32:29.430Z"
  },
  {
    "id": "barbell-preacher-curl",
    "name": {
      "english": "Barbell Preacher Curl",
      "korean": "바벨 프리처 컬",
      "romanization": "barbell-preacher-curl"
    },
    "description": {
      "english": "Barbell Preacher Curl is an effective exercise for targeting the biceps.",
      "korean": "바벨 프리처 컬은(는) biceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "biceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "barbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "biceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the barbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "barbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/barbell-preacher-curl.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/barbell-preacher-curl.gif"
    },
    "tags": [
      "biceps",
      "barbell",
      "바벨 프리처 컬"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.430Z",
    "updatedAt": "2025-08-02T14:32:29.430Z"
  },
  {
    "id": "cable-bicep-curl",
    "name": {
      "english": "Cable Bicep Curl",
      "korean": "케이블 이두근 컬",
      "romanization": "cable-bicep-curl"
    },
    "description": {
      "english": "Cable Bicep Curl is an effective exercise for targeting the biceps.",
      "korean": "케이블 이두근 컬은(는) biceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "biceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "isolation",
    "bodyParts": [
      "biceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/cable-bicep-curl.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/cable-bicep-curl.gif"
    },
    "tags": [
      "biceps",
      "cable",
      "케이블 이두근 컬"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.430Z",
    "updatedAt": "2025-08-02T14:32:29.430Z"
  },
  {
    "id": "cable-double-bicep-curl",
    "name": {
      "english": "Cable Double Bicep Curl",
      "korean": "케이블 Double 이두근 컬",
      "romanization": "cable-double-bicep-curl"
    },
    "description": {
      "english": "Cable Double Bicep Curl is an effective exercise for targeting the biceps.",
      "korean": "케이블 Double 이두근 컬은(는) biceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "biceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "isolation",
    "bodyParts": [
      "biceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/cable-double-bicep-curl.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/cable-double-bicep-curl.gif"
    },
    "tags": [
      "biceps",
      "cable",
      "케이블 Double 이두근 컬"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.430Z",
    "updatedAt": "2025-08-02T14:32:29.430Z"
  },
  {
    "id": "cable-rope-bicep-curl",
    "name": {
      "english": "Cable Rope Bicep Curl",
      "korean": "케이블 로프 이두근 컬",
      "romanization": "cable-rope-bicep-curl"
    },
    "description": {
      "english": "Cable Rope Bicep Curl is an effective exercise for targeting the biceps.",
      "korean": "케이블 로프 이두근 컬은(는) biceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "biceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "isolation",
    "bodyParts": [
      "biceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/cable-rope-bicep-curl.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/cable-rope-bicep-curl.gif"
    },
    "tags": [
      "biceps",
      "cable",
      "케이블 로프 이두근 컬"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.431Z",
    "updatedAt": "2025-08-02T14:32:29.431Z"
  },
  {
    "id": "dumbbell-bicep-curl-2",
    "name": {
      "english": "Dumbbell Bicep Curl 2",
      "korean": "덤벨 이두근 컬 2",
      "romanization": "dumbbell-bicep-curl-2"
    },
    "description": {
      "english": "Dumbbell Bicep Curl 2 is an effective exercise for targeting the biceps.",
      "korean": "덤벨 이두근 컬 2은(는) biceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "biceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "biceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/dumbbell-bicep-curl-2.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/dumbbell-bicep-curl-2.gif"
    },
    "tags": [
      "biceps",
      "dumbbell",
      "덤벨 이두근 컬 2"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.431Z",
    "updatedAt": "2025-08-02T14:32:29.431Z"
  },
  {
    "id": "dumbbell-concentration-curl",
    "name": {
      "english": "Dumbbell Concentration Curl",
      "korean": "덤벨 컨센트레이션 컬",
      "romanization": "dumbbell-concentration-curl"
    },
    "description": {
      "english": "Dumbbell Concentration Curl is an effective exercise for targeting the biceps.",
      "korean": "덤벨 컨센트레이션 컬은(는) biceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "biceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "biceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/dumbbell-concentration-curl.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/dumbbell-concentration-curl.gif"
    },
    "tags": [
      "biceps",
      "dumbbell",
      "덤벨 컨센트레이션 컬"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.431Z",
    "updatedAt": "2025-08-02T14:32:29.431Z"
  },
  {
    "id": "ez-bar-bicep-curl",
    "name": {
      "english": "Ez Bar Bicep Curl",
      "korean": "이지바 이두근 컬",
      "romanization": "ez-bar-bicep-curl"
    },
    "description": {
      "english": "Ez Bar Bicep Curl is an effective exercise for targeting the biceps.",
      "korean": "이지바 이두근 컬은(는) biceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "biceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "isolation",
    "bodyParts": [
      "biceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/ez-bar-bicep-curl.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/ez-bar-bicep-curl.gif"
    },
    "tags": [
      "biceps",
      "bodyweight",
      "이지바 이두근 컬"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.431Z",
    "updatedAt": "2025-08-02T14:32:29.431Z"
  },
  {
    "id": "ez-bar-reverse-bicep-curl",
    "name": {
      "english": "Ez Bar Reverse Bicep Curl",
      "korean": "이지바 리버스 이두근 컬",
      "romanization": "ez-bar-reverse-bicep-curl"
    },
    "description": {
      "english": "Ez Bar Reverse Bicep Curl is an effective exercise for targeting the biceps.",
      "korean": "이지바 리버스 이두근 컬은(는) biceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "biceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "isolation",
    "bodyParts": [
      "biceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/ez-bar-reverse-bicep-curl.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/ez-bar-reverse-bicep-curl.gif"
    },
    "tags": [
      "biceps",
      "bodyweight",
      "이지바 리버스 이두근 컬"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.431Z",
    "updatedAt": "2025-08-02T14:32:29.431Z"
  },
  {
    "id": "single-arm-cable-bicep-curl",
    "name": {
      "english": "Single Arm Cable Bicep Curl",
      "korean": "싱글 Arm 케이블 이두근 컬",
      "romanization": "single-arm-cable-bicep-curl"
    },
    "description": {
      "english": "Single Arm Cable Bicep Curl is an effective exercise for targeting the biceps.",
      "korean": "싱글 Arm 케이블 이두근 컬은(는) biceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "biceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "isolation",
    "bodyParts": [
      "biceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/single-arm-cable-bicep-curl.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/single-arm-cable-bicep-curl.gif"
    },
    "tags": [
      "biceps",
      "cable",
      "싱글 Arm 케이블 이두근 컬"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.431Z",
    "updatedAt": "2025-08-02T14:32:29.431Z"
  },
  {
    "id": "single-arm-dumbbell-preacher-curl",
    "name": {
      "english": "Single Arm Dumbbell Preacher Curl",
      "korean": "싱글 Arm 덤벨 프리처 컬",
      "romanization": "single-arm-dumbbell-preacher-curl"
    },
    "description": {
      "english": "Single Arm Dumbbell Preacher Curl is an effective exercise for targeting the biceps.",
      "korean": "싱글 Arm 덤벨 프리처 컬은(는) biceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "biceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "biceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/single-arm-dumbbell-preacher-curl.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/single-arm-dumbbell-preacher-curl.gif"
    },
    "tags": [
      "biceps",
      "dumbbell",
      "싱글 Arm 덤벨 프리처 컬"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.431Z",
    "updatedAt": "2025-08-02T14:32:29.431Z"
  },
  {
    "id": "spider-bicep-curl",
    "name": {
      "english": "Spider Bicep Curl",
      "korean": "스파이더 이두근 컬",
      "romanization": "spider-bicep-curl"
    },
    "description": {
      "english": "Spider Bicep Curl is an effective exercise for targeting the biceps.",
      "korean": "스파이더 이두근 컬은(는) biceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "biceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "isolation",
    "bodyParts": [
      "biceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/spider-bicep-curl.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/spider-bicep-curl.gif"
    },
    "tags": [
      "biceps",
      "bodyweight",
      "스파이더 이두근 컬"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.431Z",
    "updatedAt": "2025-08-02T14:32:29.431Z"
  },
  {
    "id": "spider-ez-bar-curl",
    "name": {
      "english": "Spider Ez Bar Curl",
      "korean": "스파이더 이지바 컬",
      "romanization": "spider-ez-bar-curl"
    },
    "description": {
      "english": "Spider Ez Bar Curl is an effective exercise for targeting the biceps.",
      "korean": "스파이더 이지바 컬은(는) biceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "biceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "isolation",
    "bodyParts": [
      "biceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/spider-ez-bar-curl.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/biceps/spider-ez-bar-curl.gif"
    },
    "tags": [
      "biceps",
      "bodyweight",
      "스파이더 이지바 컬"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.431Z",
    "updatedAt": "2025-08-02T14:32:29.431Z"
  },
  {
    "id": "leg-press-calf-raise-2",
    "name": {
      "english": "Leg Press Calf Raise 2",
      "korean": "다리 프레스 종아리 레이즈 2",
      "romanization": "leg-press-calf-raise-2"
    },
    "description": {
      "english": "Leg Press Calf Raise 2 is an effective exercise for targeting the calves.",
      "korean": "다리 프레스 종아리 레이즈 2은(는) calves을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "calves"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "compound",
    "bodyParts": [
      "calves"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/calves/leg-press-calf-raise-2.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/calves/leg-press-calf-raise-2.gif"
    },
    "tags": [
      "calves",
      "bodyweight",
      "다리 프레스 종아리 레이즈 2"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.431Z",
    "updatedAt": "2025-08-02T14:32:29.431Z"
  },
  {
    "id": "seated-calf-raise-2",
    "name": {
      "english": "Seated Calf Raise 2",
      "korean": "시티드 종아리 레이즈 2",
      "romanization": "seated-calf-raise-2"
    },
    "description": {
      "english": "Seated Calf Raise 2 is an effective exercise for targeting the calves.",
      "korean": "시티드 종아리 레이즈 2은(는) calves을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "calves"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "isolation",
    "bodyParts": [
      "calves"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/calves/seated-calf-raise-2.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/calves/seated-calf-raise-2.gif"
    },
    "tags": [
      "calves",
      "bodyweight",
      "시티드 종아리 레이즈 2"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.431Z",
    "updatedAt": "2025-08-02T14:32:29.431Z"
  },
  {
    "id": "standing-calf-raise",
    "name": {
      "english": "Standing Calf Raise",
      "korean": "스탠딩 종아리 레이즈",
      "romanization": "standing-calf-raise"
    },
    "description": {
      "english": "Standing Calf Raise is an effective exercise for targeting the calves.",
      "korean": "스탠딩 종아리 레이즈은(는) calves을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "calves"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "isolation",
    "bodyParts": [
      "calves"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/calves/standing-calf-raise.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/calves/standing-calf-raise.gif"
    },
    "tags": [
      "calves",
      "bodyweight",
      "스탠딩 종아리 레이즈"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.431Z",
    "updatedAt": "2025-08-02T14:32:29.431Z"
  },
  {
    "id": "dumbbell-rear-delt-raise",
    "name": {
      "english": "Dumbbell Rear Delt Raise",
      "korean": "덤벨 후면 삼각근 레이즈",
      "romanization": "dumbbell-rear-delt-raise"
    },
    "description": {
      "english": "Dumbbell Rear Delt Raise is an effective exercise for targeting the shoulders, deltoids.",
      "korean": "덤벨 후면 삼각근 레이즈은(는) shoulders, deltoids을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "shoulders",
        "deltoids"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "deltoids"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/dumbbell-rear-delt-raise.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/deltoids/dumbbell-rear-delt-raise.gif"
    },
    "tags": [
      "deltoids",
      "dumbbell",
      "덤벨 후면 삼각근 레이즈"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.432Z",
    "updatedAt": "2025-08-02T14:32:29.432Z"
  },
  {
    "id": "dumbbell-reverse-wrist-curl",
    "name": {
      "english": "Dumbbell Reverse Wrist Curl",
      "korean": "덤벨 리버스 Wrist 컬",
      "romanization": "dumbbell-reverse-wrist-curl"
    },
    "description": {
      "english": "Dumbbell Reverse Wrist Curl is an effective exercise for targeting the forearms.",
      "korean": "덤벨 리버스 Wrist 컬은(는) forearms을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "forearms"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "forearms"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/forearms/dumbbell-reverse-wrist-curl.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/forearms/dumbbell-reverse-wrist-curl.gif"
    },
    "tags": [
      "forearms",
      "dumbbell",
      "덤벨 리버스 Wrist 컬"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.432Z",
    "updatedAt": "2025-08-02T14:32:29.432Z"
  },
  {
    "id": "dumbbell-wrist-curl",
    "name": {
      "english": "Dumbbell Wrist Curl",
      "korean": "덤벨 Wrist 컬",
      "romanization": "dumbbell-wrist-curl"
    },
    "description": {
      "english": "Dumbbell Wrist Curl is an effective exercise for targeting the forearms.",
      "korean": "덤벨 Wrist 컬은(는) forearms을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "forearms"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "forearms"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/forearms/dumbbell-wrist-curl.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/forearms/dumbbell-wrist-curl.gif"
    },
    "tags": [
      "forearms",
      "dumbbell",
      "덤벨 Wrist 컬"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.432Z",
    "updatedAt": "2025-08-02T14:32:29.432Z"
  },
  {
    "id": "barbell-hip-thrust",
    "name": {
      "english": "Barbell Hip Thrust",
      "korean": "바벨 힙 쓰러스트",
      "romanization": "barbell-hip-thrust"
    },
    "description": {
      "english": "Barbell Hip Thrust is an effective exercise for targeting the glutes.",
      "korean": "바벨 힙 쓰러스트은(는) glutes을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "glutes"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "barbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "glutes"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the barbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "barbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/barbell-hip-thrust.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/barbell-hip-thrust.gif"
    },
    "tags": [
      "glutes",
      "barbell",
      "바벨 힙 쓰러스트"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.432Z",
    "updatedAt": "2025-08-02T14:32:29.432Z"
  },
  {
    "id": "cable-hip-adduction",
    "name": {
      "english": "Cable Hip Adduction",
      "korean": "케이블 힙 어덕션",
      "romanization": "cable-hip-adduction"
    },
    "description": {
      "english": "Cable Hip Adduction is an effective exercise for targeting the glutes.",
      "korean": "케이블 힙 어덕션은(는) glutes을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "glutes"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "isolation",
    "bodyParts": [
      "glutes"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/cable-hip-adduction.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/cable-hip-adduction.gif"
    },
    "tags": [
      "glutes",
      "cable",
      "케이블 힙 어덕션"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.432Z",
    "updatedAt": "2025-08-02T14:32:29.432Z"
  },
  {
    "id": "glute-kickback-hip-extension",
    "name": {
      "english": "Glute Kickback Hip Extension",
      "korean": "둔근 킥백 힙 익스텐션",
      "romanization": "glute-kickback-hip-extension"
    },
    "description": {
      "english": "Glute Kickback Hip Extension is an effective exercise for targeting the glutes.",
      "korean": "둔근 킥백 힙 익스텐션은(는) glutes을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "glutes"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "isolation",
    "bodyParts": [
      "glutes"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/glute-kickback-hip-extension.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/glute-kickback-hip-extension.gif"
    },
    "tags": [
      "glutes",
      "bodyweight",
      "둔근 킥백 힙 익스텐션"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.432Z",
    "updatedAt": "2025-08-02T14:32:29.432Z"
  },
  {
    "id": "glute-kickback-machine",
    "name": {
      "english": "Glute Kickback Machine",
      "korean": "둔근 킥백 머신",
      "romanization": "glute-kickback-machine"
    },
    "description": {
      "english": "Glute Kickback Machine is an effective exercise for targeting the glutes.",
      "korean": "둔근 킥백 머신은(는) glutes을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "glutes"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "machine"
    ],
    "category": "isolation",
    "bodyParts": [
      "glutes"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the machine in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "machine을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/glute-kickback-machine.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/glute-kickback-machine.gif"
    },
    "tags": [
      "glutes",
      "machine",
      "둔근 킥백 머신"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.432Z",
    "updatedAt": "2025-08-02T14:32:29.432Z"
  },
  {
    "id": "hip-abduction",
    "name": {
      "english": "Hip Abduction",
      "korean": "힙 압덕션",
      "romanization": "hip-abduction"
    },
    "description": {
      "english": "Hip Abduction is an effective exercise for targeting the glutes.",
      "korean": "힙 압덕션은(는) glutes을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "glutes"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "isolation",
    "bodyParts": [
      "glutes"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/hip-abduction.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/hip-abduction.gif"
    },
    "tags": [
      "glutes",
      "bodyweight",
      "힙 압덕션"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.432Z",
    "updatedAt": "2025-08-02T14:32:29.432Z"
  },
  {
    "id": "hip-adduction-inner-thigh-machine",
    "name": {
      "english": "Hip Adduction Inner Thigh Machine",
      "korean": "힙 어덕션 Inner Thigh 머신",
      "romanization": "hip-adduction-inner-thigh-machine"
    },
    "description": {
      "english": "Hip Adduction Inner Thigh Machine is an effective exercise for targeting the glutes.",
      "korean": "힙 어덕션 Inner Thigh 머신은(는) glutes을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "glutes"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "machine"
    ],
    "category": "isolation",
    "bodyParts": [
      "glutes"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the machine in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "machine을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/hip-adduction-inner-thigh-machine.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/hip-adduction-inner-thigh-machine.gif"
    },
    "tags": [
      "glutes",
      "machine",
      "힙 어덕션 Inner Thigh 머신"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.432Z",
    "updatedAt": "2025-08-02T14:32:29.432Z"
  },
  {
    "id": "machine-standing-hip-abduction",
    "name": {
      "english": "Machine Standing Hip Abduction",
      "korean": "머신 스탠딩 힙 압덕션",
      "romanization": "machine-standing-hip-abduction"
    },
    "description": {
      "english": "Machine Standing Hip Abduction is an effective exercise for targeting the glutes.",
      "korean": "머신 스탠딩 힙 압덕션은(는) glutes을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "glutes"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "machine"
    ],
    "category": "isolation",
    "bodyParts": [
      "glutes"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the machine in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "machine을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/machine-standing-hip-abduction.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/machine-standing-hip-abduction.gif"
    },
    "tags": [
      "glutes",
      "machine",
      "머신 스탠딩 힙 압덕션"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.432Z",
    "updatedAt": "2025-08-02T14:32:29.432Z"
  },
  {
    "id": "single-leg-cable-kickback",
    "name": {
      "english": "Single Leg Cable Kickback",
      "korean": "싱글 다리 케이블 킥백",
      "romanization": "single-leg-cable-kickback"
    },
    "description": {
      "english": "Single Leg Cable Kickback is an effective exercise for targeting the glutes.",
      "korean": "싱글 다리 케이블 킥백은(는) glutes을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "glutes"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "isolation",
    "bodyParts": [
      "glutes"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/single-leg-cable-kickback.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/single-leg-cable-kickback.gif"
    },
    "tags": [
      "glutes",
      "cable",
      "싱글 다리 케이블 킥백"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.432Z",
    "updatedAt": "2025-08-02T14:32:29.432Z"
  },
  {
    "id": "smith-machine-hip-thrust",
    "name": {
      "english": "Smith Machine Hip Thrust",
      "korean": "스미스 머신 힙 쓰러스트",
      "romanization": "smith-machine-hip-thrust"
    },
    "description": {
      "english": "Smith Machine Hip Thrust is an effective exercise for targeting the glutes.",
      "korean": "스미스 머신 힙 쓰러스트은(는) glutes을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "glutes"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "machine"
    ],
    "category": "isolation",
    "bodyParts": [
      "glutes"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the machine in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "machine을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/smith-machine-hip-thrust.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/glutes/smith-machine-hip-thrust.gif"
    },
    "tags": [
      "glutes",
      "machine",
      "스미스 머신 힙 쓰러스트"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.432Z",
    "updatedAt": "2025-08-02T14:32:29.432Z"
  },
  {
    "id": "barbell-good-morning",
    "name": {
      "english": "Barbell Good Morning",
      "korean": "바벨 굿모닝",
      "romanization": "barbell-good-morning"
    },
    "description": {
      "english": "Barbell Good Morning is an effective exercise for targeting the hamstrings.",
      "korean": "바벨 굿모닝은(는) hamstrings을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "hamstrings"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "barbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "hamstrings"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the barbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "barbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/barbell-good-morning.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/barbell-good-morning.gif"
    },
    "tags": [
      "hamstrings",
      "barbell",
      "바벨 굿모닝"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.432Z",
    "updatedAt": "2025-08-02T14:32:29.432Z"
  },
  {
    "id": "dumbbell-stiff-leg-deadlift",
    "name": {
      "english": "Dumbbell Stiff Leg Deadlift",
      "korean": "덤벨 스티프 다리 데드리프트",
      "romanization": "dumbbell-stiff-leg-deadlift"
    },
    "description": {
      "english": "Dumbbell Stiff Leg Deadlift is an effective exercise for targeting the hamstrings.",
      "korean": "덤벨 스티프 다리 데드리프트은(는) hamstrings을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "hamstrings"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "compound",
    "bodyParts": [
      "hamstrings"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/dumbbell-stiff-leg-deadlift.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/dumbbell-stiff-leg-deadlift.gif"
    },
    "tags": [
      "hamstrings",
      "dumbbell",
      "덤벨 스티프 다리 데드리프트"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.432Z",
    "updatedAt": "2025-08-02T14:32:29.432Z"
  },
  {
    "id": "kneeling-leg-curl",
    "name": {
      "english": "Kneeling Leg Curl",
      "korean": "니링 다리 컬",
      "romanization": "kneeling-leg-curl"
    },
    "description": {
      "english": "Kneeling Leg Curl is an effective exercise for targeting the hamstrings.",
      "korean": "니링 다리 컬은(는) hamstrings을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "hamstrings"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "isolation",
    "bodyParts": [
      "hamstrings"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/kneeling-leg-curl.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/kneeling-leg-curl.gif"
    },
    "tags": [
      "hamstrings",
      "bodyweight",
      "니링 다리 컬"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.432Z",
    "updatedAt": "2025-08-02T14:32:29.432Z"
  },
  {
    "id": "lying-leg-curl",
    "name": {
      "english": "Lying Leg Curl",
      "korean": "라잉 다리 컬",
      "romanization": "lying-leg-curl"
    },
    "description": {
      "english": "Lying Leg Curl is an effective exercise for targeting the hamstrings.",
      "korean": "라잉 다리 컬은(는) hamstrings을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "hamstrings"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "isolation",
    "bodyParts": [
      "hamstrings"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/lying-leg-curl.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/lying-leg-curl.gif"
    },
    "tags": [
      "hamstrings",
      "bodyweight",
      "라잉 다리 컬"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.432Z",
    "updatedAt": "2025-08-02T14:32:29.432Z"
  },
  {
    "id": "seated-leg-curl",
    "name": {
      "english": "Seated Leg Curl",
      "korean": "시티드 다리 컬",
      "romanization": "seated-leg-curl"
    },
    "description": {
      "english": "Seated Leg Curl is an effective exercise for targeting the hamstrings.",
      "korean": "시티드 다리 컬은(는) hamstrings을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "hamstrings"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "isolation",
    "bodyParts": [
      "hamstrings"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/seated-leg-curl.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/seated-leg-curl.gif"
    },
    "tags": [
      "hamstrings",
      "bodyweight",
      "시티드 다리 컬"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.432Z",
    "updatedAt": "2025-08-02T14:32:29.432Z"
  },
  {
    "id": "single-leg-curl",
    "name": {
      "english": "Single Leg Curl",
      "korean": "싱글 다리 컬",
      "romanization": "single-leg-curl"
    },
    "description": {
      "english": "Single Leg Curl is an effective exercise for targeting the hamstrings.",
      "korean": "싱글 다리 컬은(는) hamstrings을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "hamstrings"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "isolation",
    "bodyParts": [
      "hamstrings"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/single-leg-curl.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/single-leg-curl.gif"
    },
    "tags": [
      "hamstrings",
      "bodyweight",
      "싱글 다리 컬"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.432Z",
    "updatedAt": "2025-08-02T14:32:29.432Z"
  },
  {
    "id": "stiff-leg-deadlift",
    "name": {
      "english": "Stiff Leg Deadlift",
      "korean": "스티프 다리 데드리프트",
      "romanization": "stiff-leg-deadlift"
    },
    "description": {
      "english": "Stiff Leg Deadlift is an effective exercise for targeting the hamstrings.",
      "korean": "스티프 다리 데드리프트은(는) hamstrings을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "hamstrings"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "compound",
    "bodyParts": [
      "hamstrings"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/stiff-leg-deadlift.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/stiff-leg-deadlift.gif"
    },
    "tags": [
      "hamstrings",
      "bodyweight",
      "스티프 다리 데드리프트"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.432Z",
    "updatedAt": "2025-08-02T14:32:29.432Z"
  },
  {
    "id": "sumo-deadlift",
    "name": {
      "english": "Sumo Deadlift",
      "korean": "스모 데드리프트",
      "romanization": "sumo-deadlift"
    },
    "description": {
      "english": "Sumo Deadlift is an effective exercise for targeting the hamstrings.",
      "korean": "스모 데드리프트은(는) hamstrings을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "hamstrings"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "compound",
    "bodyParts": [
      "hamstrings"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/sumo-deadlift.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/hamstrings/sumo-deadlift.gif"
    },
    "tags": [
      "hamstrings",
      "bodyweight",
      "스모 데드리프트"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.432Z",
    "updatedAt": "2025-08-02T14:32:29.432Z"
  },
  {
    "id": "assisted-dips",
    "name": {
      "english": "Assisted Dips",
      "korean": "어시스트 Dips",
      "romanization": "assisted-dips"
    },
    "description": {
      "english": "Assisted Dips is an effective exercise for targeting the chest.",
      "korean": "어시스트 Dips은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "chest"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "compound",
    "bodyParts": [
      "pectorals"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/assisted-dips.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/assisted-dips.gif"
    },
    "tags": [
      "pectorals",
      "bodyweight",
      "어시스트 Dips"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.433Z",
    "updatedAt": "2025-08-02T14:32:29.433Z"
  },
  {
    "id": "bench-dips",
    "name": {
      "english": "Bench Dips",
      "korean": "Bench Dips",
      "romanization": "bench-dips"
    },
    "description": {
      "english": "Bench Dips is an effective exercise for targeting the chest.",
      "korean": "Bench Dips은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "chest"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "compound",
    "bodyParts": [
      "pectorals"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/bench-dips.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/bench-dips.gif"
    },
    "tags": [
      "pectorals",
      "bodyweight",
      "Bench Dips"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.434Z",
    "updatedAt": "2025-08-02T14:32:29.434Z"
  },
  {
    "id": "cable-crossover-2",
    "name": {
      "english": "Cable Crossover 2",
      "korean": "케이블 Crossover 2",
      "romanization": "cable-crossover-2"
    },
    "description": {
      "english": "Cable Crossover 2 is an effective exercise for targeting the chest.",
      "korean": "케이블 Crossover 2은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "chest"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "isolation",
    "bodyParts": [
      "pectorals"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/cable-crossover-2.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/cable-crossover-2.gif"
    },
    "tags": [
      "pectorals",
      "cable",
      "케이블 Crossover 2"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.434Z",
    "updatedAt": "2025-08-02T14:32:29.434Z"
  },
  {
    "id": "decline-cable-fly",
    "name": {
      "english": "Decline Cable Fly",
      "korean": "디클라인 케이블 플라이",
      "romanization": "decline-cable-fly"
    },
    "description": {
      "english": "Decline Cable Fly is an effective exercise for targeting the chest.",
      "korean": "디클라인 케이블 플라이은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "chest"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "isolation",
    "bodyParts": [
      "pectorals"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/decline-cable-fly.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/decline-cable-fly.gif"
    },
    "tags": [
      "pectorals",
      "cable",
      "디클라인 케이블 플라이"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.434Z",
    "updatedAt": "2025-08-02T14:32:29.434Z"
  },
  {
    "id": "decline-dumbbell-fly",
    "name": {
      "english": "Decline Dumbbell Fly",
      "korean": "디클라인 덤벨 플라이",
      "romanization": "decline-dumbbell-fly"
    },
    "description": {
      "english": "Decline Dumbbell Fly is an effective exercise for targeting the chest.",
      "korean": "디클라인 덤벨 플라이은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "chest"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "pectorals"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/decline-dumbbell-fly.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/decline-dumbbell-fly.gif"
    },
    "tags": [
      "pectorals",
      "dumbbell",
      "디클라인 덤벨 플라이"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.434Z",
    "updatedAt": "2025-08-02T14:32:29.434Z"
  },
  {
    "id": "dips-2",
    "name": {
      "english": "Dips 2",
      "korean": "Dips 2",
      "romanization": "dips-2"
    },
    "description": {
      "english": "Dips 2 is an effective exercise for targeting the chest.",
      "korean": "Dips 2은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "chest"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "compound",
    "bodyParts": [
      "pectorals"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/dips-2.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/dips-2.gif"
    },
    "tags": [
      "pectorals",
      "bodyweight",
      "Dips 2"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.434Z",
    "updatedAt": "2025-08-02T14:32:29.434Z"
  },
  {
    "id": "dumbbell-bench-press",
    "name": {
      "english": "Dumbbell Bench Press",
      "korean": "덤벨 Bench 프레스",
      "romanization": "dumbbell-bench-press"
    },
    "description": {
      "english": "Dumbbell Bench Press is an effective exercise for targeting the chest.",
      "korean": "덤벨 Bench 프레스은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "chest"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "compound",
    "bodyParts": [
      "pectorals"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/dumbbell-bench-press.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/dumbbell-bench-press.gif"
    },
    "tags": [
      "pectorals",
      "dumbbell",
      "덤벨 Bench 프레스"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.434Z",
    "updatedAt": "2025-08-02T14:32:29.434Z"
  },
  {
    "id": "dumbbell-chest-fly",
    "name": {
      "english": "Dumbbell Chest Fly",
      "korean": "덤벨 가슴 플라이",
      "romanization": "dumbbell-chest-fly"
    },
    "description": {
      "english": "Dumbbell Chest Fly is an effective exercise for targeting the chest.",
      "korean": "덤벨 가슴 플라이은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "chest"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "pectorals"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/dumbbell-chest-fly.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/dumbbell-chest-fly.gif"
    },
    "tags": [
      "pectorals",
      "dumbbell",
      "덤벨 가슴 플라이"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.434Z",
    "updatedAt": "2025-08-02T14:32:29.434Z"
  },
  {
    "id": "incline-barbell-bench-press-2",
    "name": {
      "english": "Incline Barbell Bench Press 2",
      "korean": "인클라인 바벨 Bench 프레스 2",
      "romanization": "incline-barbell-bench-press-2"
    },
    "description": {
      "english": "Incline Barbell Bench Press 2 is an effective exercise for targeting the chest.",
      "korean": "인클라인 바벨 Bench 프레스 2은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "chest"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "barbell"
    ],
    "category": "compound",
    "bodyParts": [
      "pectorals"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the barbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "barbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/incline-barbell-bench-press-2.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/incline-barbell-bench-press-2.gif"
    },
    "tags": [
      "pectorals",
      "barbell",
      "인클라인 바벨 Bench 프레스 2"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.434Z",
    "updatedAt": "2025-08-02T14:32:29.434Z"
  },
  {
    "id": "machine-chest-fly",
    "name": {
      "english": "Machine Chest Fly",
      "korean": "머신 가슴 플라이",
      "romanization": "machine-chest-fly"
    },
    "description": {
      "english": "Machine Chest Fly is an effective exercise for targeting the chest.",
      "korean": "머신 가슴 플라이은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "chest"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "machine"
    ],
    "category": "isolation",
    "bodyParts": [
      "pectorals"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the machine in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "machine을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/machine-chest-fly.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/machine-chest-fly.gif"
    },
    "tags": [
      "pectorals",
      "machine",
      "머신 가슴 플라이"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.434Z",
    "updatedAt": "2025-08-02T14:32:29.434Z"
  },
  {
    "id": "machine-chest-press",
    "name": {
      "english": "Machine Chest Press",
      "korean": "머신 가슴 프레스",
      "romanization": "machine-chest-press"
    },
    "description": {
      "english": "Machine Chest Press is an effective exercise for targeting the chest.",
      "korean": "머신 가슴 프레스은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "chest"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "machine"
    ],
    "category": "compound",
    "bodyParts": [
      "pectorals"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the machine in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "machine을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/machine-chest-press.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/machine-chest-press.gif"
    },
    "tags": [
      "pectorals",
      "machine",
      "머신 가슴 프레스"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.434Z",
    "updatedAt": "2025-08-02T14:32:29.434Z"
  },
  {
    "id": "machine-dips",
    "name": {
      "english": "Machine Dips",
      "korean": "머신 Dips",
      "romanization": "machine-dips"
    },
    "description": {
      "english": "Machine Dips is an effective exercise for targeting the chest.",
      "korean": "머신 Dips은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "chest"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "machine"
    ],
    "category": "compound",
    "bodyParts": [
      "pectorals"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the machine in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "machine을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/machine-dips.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/machine-dips.gif"
    },
    "tags": [
      "pectorals",
      "machine",
      "머신 Dips"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.434Z",
    "updatedAt": "2025-08-02T14:32:29.434Z"
  },
  {
    "id": "pec-dec-fly",
    "name": {
      "english": "Pec Dec Fly",
      "korean": "Pec Dec 플라이",
      "romanization": "pec-dec-fly"
    },
    "description": {
      "english": "Pec Dec Fly is an effective exercise for targeting the chest.",
      "korean": "Pec Dec 플라이은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "chest"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "isolation",
    "bodyParts": [
      "pectorals"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/pec-dec-fly.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/pec-dec-fly.gif"
    },
    "tags": [
      "pectorals",
      "bodyweight",
      "Pec Dec 플라이"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.434Z",
    "updatedAt": "2025-08-02T14:32:29.434Z"
  },
  {
    "id": "plate-chest-press",
    "name": {
      "english": "Plate Chest Press",
      "korean": "플레이트 가슴 프레스",
      "romanization": "plate-chest-press"
    },
    "description": {
      "english": "Plate Chest Press is an effective exercise for targeting the chest.",
      "korean": "플레이트 가슴 프레스은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "chest"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "weight plate"
    ],
    "category": "compound",
    "bodyParts": [
      "pectorals"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the weight plate in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "weight plate을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/plate-chest-press.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/pectorals/plate-chest-press.gif"
    },
    "tags": [
      "pectorals",
      "weight plate",
      "플레이트 가슴 프레스"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.434Z",
    "updatedAt": "2025-08-02T14:32:29.434Z"
  },
  {
    "id": "barbell-bulgarian-split-squat",
    "name": {
      "english": "Barbell Bulgarian Split Squat",
      "korean": "바벨 불가리안 스플릿 스쿼트",
      "romanization": "barbell-bulgarian-split-squat"
    },
    "description": {
      "english": "Barbell Bulgarian Split Squat is an effective exercise for targeting the quadriceps.",
      "korean": "바벨 불가리안 스플릿 스쿼트은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "barbell"
    ],
    "category": "compound",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the barbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "barbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/barbell-bulgarian-split-squat.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/barbell-bulgarian-split-squat.gif"
    },
    "tags": [
      "quadriceps",
      "barbell",
      "바벨 불가리안 스플릿 스쿼트"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.435Z",
    "updatedAt": "2025-08-02T14:32:29.435Z"
  },
  {
    "id": "barbell-front-squat",
    "name": {
      "english": "Barbell Front Squat",
      "korean": "바벨 프론트 스쿼트",
      "romanization": "barbell-front-squat"
    },
    "description": {
      "english": "Barbell Front Squat is an effective exercise for targeting the quadriceps.",
      "korean": "바벨 프론트 스쿼트은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "barbell"
    ],
    "category": "compound",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the barbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "barbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/barbell-front-squat.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/barbell-front-squat.gif"
    },
    "tags": [
      "quadriceps",
      "barbell",
      "바벨 프론트 스쿼트"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.435Z",
    "updatedAt": "2025-08-02T14:32:29.435Z"
  },
  {
    "id": "barbell-lunge",
    "name": {
      "english": "Barbell Lunge",
      "korean": "바벨 런지",
      "romanization": "barbell-lunge"
    },
    "description": {
      "english": "Barbell Lunge is an effective exercise for targeting the quadriceps.",
      "korean": "바벨 런지은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "barbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the barbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "barbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/barbell-lunge.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/barbell-lunge.gif"
    },
    "tags": [
      "quadriceps",
      "barbell",
      "바벨 런지"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.435Z",
    "updatedAt": "2025-08-02T14:32:29.435Z"
  },
  {
    "id": "belt-squat",
    "name": {
      "english": "Belt Squat",
      "korean": "벨트 스쿼트",
      "romanization": "belt-squat"
    },
    "description": {
      "english": "Belt Squat is an effective exercise for targeting the quadriceps.",
      "korean": "벨트 스쿼트은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "compound",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/belt-squat.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/belt-squat.gif"
    },
    "tags": [
      "quadriceps",
      "bodyweight",
      "벨트 스쿼트"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.435Z",
    "updatedAt": "2025-08-02T14:32:29.435Z"
  },
  {
    "id": "bodyweight-lunge",
    "name": {
      "english": "Bodyweight Lunge",
      "korean": "맨몸 런지",
      "romanization": "bodyweight-lunge"
    },
    "description": {
      "english": "Bodyweight Lunge is an effective exercise for targeting the quadriceps.",
      "korean": "맨몸 런지은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "isolation",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/bodyweight-lunge.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/bodyweight-lunge.gif"
    },
    "tags": [
      "quadriceps",
      "bodyweight",
      "맨몸 런지"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.435Z",
    "updatedAt": "2025-08-02T14:32:29.435Z"
  },
  {
    "id": "bodyweight-squat",
    "name": {
      "english": "Bodyweight Squat",
      "korean": "맨몸 스쿼트",
      "romanization": "bodyweight-squat"
    },
    "description": {
      "english": "Bodyweight Squat is an effective exercise for targeting the quadriceps.",
      "korean": "맨몸 스쿼트은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "compound",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/bodyweight-squat.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/bodyweight-squat.gif"
    },
    "tags": [
      "quadriceps",
      "bodyweight",
      "맨몸 스쿼트"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.435Z",
    "updatedAt": "2025-08-02T14:32:29.435Z"
  },
  {
    "id": "bulgarian-split-squat-2",
    "name": {
      "english": "Bulgarian Split Squat 2",
      "korean": "불가리안 스플릿 스쿼트 2",
      "romanization": "bulgarian-split-squat-2"
    },
    "description": {
      "english": "Bulgarian Split Squat 2 is an effective exercise for targeting the quadriceps.",
      "korean": "불가리안 스플릿 스쿼트 2은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "compound",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/bulgarian-split-squat-2.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/bulgarian-split-squat-2.gif"
    },
    "tags": [
      "quadriceps",
      "bodyweight",
      "불가리안 스플릿 스쿼트 2"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.435Z",
    "updatedAt": "2025-08-02T14:32:29.435Z"
  },
  {
    "id": "dumbbell-squat-2",
    "name": {
      "english": "Dumbbell Squat 2",
      "korean": "덤벨 스쿼트 2",
      "romanization": "dumbbell-squat-2"
    },
    "description": {
      "english": "Dumbbell Squat 2 is an effective exercise for targeting the quadriceps.",
      "korean": "덤벨 스쿼트 2은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "compound",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/dumbbell-squat-2.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/dumbbell-squat-2.gif"
    },
    "tags": [
      "quadriceps",
      "dumbbell",
      "덤벨 스쿼트 2"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.435Z",
    "updatedAt": "2025-08-02T14:32:29.435Z"
  },
  {
    "id": "gym-ball-squat",
    "name": {
      "english": "Gym Ball Squat",
      "korean": "짐볼 스쿼트",
      "romanization": "gym-ball-squat"
    },
    "description": {
      "english": "Gym Ball Squat is an effective exercise for targeting the quadriceps.",
      "korean": "짐볼 스쿼트은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "compound",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/gym-ball-squat.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/gym-ball-squat.gif"
    },
    "tags": [
      "quadriceps",
      "bodyweight",
      "짐볼 스쿼트"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.435Z",
    "updatedAt": "2025-08-02T14:32:29.435Z"
  },
  {
    "id": "hack_squat",
    "name": {
      "english": "Hack_squat",
      "korean": "Hack_squat",
      "romanization": "hack_squat"
    },
    "description": {
      "english": "Hack_squat is an effective exercise for targeting the quadriceps.",
      "korean": "Hack_squat은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "compound",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/hack_squat.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/hack_squat.gif"
    },
    "tags": [
      "quadriceps",
      "bodyweight",
      "Hack_squat"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.435Z",
    "updatedAt": "2025-08-02T14:32:29.435Z"
  },
  {
    "id": "kettlebell-squat",
    "name": {
      "english": "Kettlebell Squat",
      "korean": "케틀벨 스쿼트",
      "romanization": "kettlebell-squat"
    },
    "description": {
      "english": "Kettlebell Squat is an effective exercise for targeting the quadriceps.",
      "korean": "케틀벨 스쿼트은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "kettlebell"
    ],
    "category": "compound",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the kettlebell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "kettlebell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/kettlebell-squat.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/kettlebell-squat.gif"
    },
    "tags": [
      "quadriceps",
      "kettlebell",
      "케틀벨 스쿼트"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.435Z",
    "updatedAt": "2025-08-02T14:32:29.435Z"
  },
  {
    "id": "landmine-squat-2",
    "name": {
      "english": "Landmine Squat 2",
      "korean": "랜드마인 스쿼트 2",
      "romanization": "landmine-squat-2"
    },
    "description": {
      "english": "Landmine Squat 2 is an effective exercise for targeting the quadriceps.",
      "korean": "랜드마인 스쿼트 2은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "compound",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/landmine-squat-2.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/landmine-squat-2.gif"
    },
    "tags": [
      "quadriceps",
      "bodyweight",
      "랜드마인 스쿼트 2"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.435Z",
    "updatedAt": "2025-08-02T14:32:29.435Z"
  },
  {
    "id": "leg-extension-2",
    "name": {
      "english": "Leg Extension 2",
      "korean": "다리 익스텐션 2",
      "romanization": "leg-extension-2"
    },
    "description": {
      "english": "Leg Extension 2 is an effective exercise for targeting the quadriceps.",
      "korean": "다리 익스텐션 2은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "isolation",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/leg-extension-2.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/leg-extension-2.gif"
    },
    "tags": [
      "quadriceps",
      "bodyweight",
      "다리 익스텐션 2"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.435Z",
    "updatedAt": "2025-08-02T14:32:29.435Z"
  },
  {
    "id": "machine-leg-press",
    "name": {
      "english": "Machine Leg Press",
      "korean": "머신 다리 프레스",
      "romanization": "machine-leg-press"
    },
    "description": {
      "english": "Machine Leg Press is an effective exercise for targeting the quadriceps.",
      "korean": "머신 다리 프레스은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "machine"
    ],
    "category": "compound",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the machine in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "machine을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/machine-leg-press.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/machine-leg-press.gif"
    },
    "tags": [
      "quadriceps",
      "machine",
      "머신 다리 프레스"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.435Z",
    "updatedAt": "2025-08-02T14:32:29.435Z"
  },
  {
    "id": "reverse-v-squat",
    "name": {
      "english": "Reverse V Squat",
      "korean": "리버스 V 스쿼트",
      "romanization": "reverse-v-squat"
    },
    "description": {
      "english": "Reverse V Squat is an effective exercise for targeting the quadriceps.",
      "korean": "리버스 V 스쿼트은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "compound",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/reverse-v-squat.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/reverse-v-squat.gif"
    },
    "tags": [
      "quadriceps",
      "bodyweight",
      "리버스 V 스쿼트"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.435Z",
    "updatedAt": "2025-08-02T14:32:29.435Z"
  },
  {
    "id": "single-leg-extension",
    "name": {
      "english": "Single Leg Extension",
      "korean": "싱글 다리 익스텐션",
      "romanization": "single-leg-extension"
    },
    "description": {
      "english": "Single Leg Extension is an effective exercise for targeting the quadriceps.",
      "korean": "싱글 다리 익스텐션은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "isolation",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/single-leg-extension.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/single-leg-extension.gif"
    },
    "tags": [
      "quadriceps",
      "bodyweight",
      "싱글 다리 익스텐션"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.435Z",
    "updatedAt": "2025-08-02T14:32:29.435Z"
  },
  {
    "id": "single-leg-press",
    "name": {
      "english": "Single Leg Press",
      "korean": "싱글 다리 프레스",
      "romanization": "single-leg-press"
    },
    "description": {
      "english": "Single Leg Press is an effective exercise for targeting the quadriceps.",
      "korean": "싱글 다리 프레스은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "compound",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/single-leg-press.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/single-leg-press.gif"
    },
    "tags": [
      "quadriceps",
      "bodyweight",
      "싱글 다리 프레스"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.435Z",
    "updatedAt": "2025-08-02T14:32:29.435Z"
  },
  {
    "id": "smith-machine-lunge",
    "name": {
      "english": "Smith Machine Lunge",
      "korean": "스미스 머신 런지",
      "romanization": "smith-machine-lunge"
    },
    "description": {
      "english": "Smith Machine Lunge is an effective exercise for targeting the quadriceps.",
      "korean": "스미스 머신 런지은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "machine"
    ],
    "category": "isolation",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the machine in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "machine을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/smith-machine-lunge.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/smith-machine-lunge.gif"
    },
    "tags": [
      "quadriceps",
      "machine",
      "스미스 머신 런지"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.435Z",
    "updatedAt": "2025-08-02T14:32:29.435Z"
  },
  {
    "id": "smith-machine-squat-1754132897721",
    "name": {
      "english": "Smith Machine Squat 1754132897721",
      "korean": "스미스 머신 스쿼트 1754132897721",
      "romanization": "smith-machine-squat-1754132897721"
    },
    "description": {
      "english": "Smith Machine Squat 1754132897721 is an effective exercise for targeting the quadriceps.",
      "korean": "스미스 머신 스쿼트 1754132897721은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "machine"
    ],
    "category": "compound",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the machine in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "machine을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/smith-machine-squat-1754132897721.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/smith-machine-squat-1754132897721.gif"
    },
    "tags": [
      "quadriceps",
      "machine",
      "스미스 머신 스쿼트 1754132897721"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.435Z",
    "updatedAt": "2025-08-02T14:32:29.435Z"
  },
  {
    "id": "smith-machine-squat-2",
    "name": {
      "english": "Smith Machine Squat 2",
      "korean": "스미스 머신 스쿼트 2",
      "romanization": "smith-machine-squat-2"
    },
    "description": {
      "english": "Smith Machine Squat 2 is an effective exercise for targeting the quadriceps.",
      "korean": "스미스 머신 스쿼트 2은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "quadriceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "machine"
    ],
    "category": "compound",
    "bodyParts": [
      "quadriceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the machine in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "machine을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/smith-machine-squat-2.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/quadriceps/smith-machine-squat-2.gif"
    },
    "tags": [
      "quadriceps",
      "machine",
      "스미스 머신 스쿼트 2"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.435Z",
    "updatedAt": "2025-08-02T14:32:29.435Z"
  },
  {
    "id": "barbell-shrug-2",
    "name": {
      "english": "Barbell Shrug 2",
      "korean": "바벨 슈러그 2",
      "romanization": "barbell-shrug-2"
    },
    "description": {
      "english": "Barbell Shrug 2 is an effective exercise for targeting the traps.",
      "korean": "바벨 슈러그 2은(는) traps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "traps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "barbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "traps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the barbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "barbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/traps/barbell-shrug-2.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/traps/barbell-shrug-2.gif"
    },
    "tags": [
      "traps",
      "barbell",
      "바벨 슈러그 2"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.435Z",
    "updatedAt": "2025-08-02T14:32:29.435Z"
  },
  {
    "id": "barbell-upright-row",
    "name": {
      "english": "Barbell Upright Row",
      "korean": "바벨 업라이트 로우",
      "romanization": "barbell-upright-row"
    },
    "description": {
      "english": "Barbell Upright Row is an effective exercise for targeting the traps.",
      "korean": "바벨 업라이트 로우은(는) traps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "traps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "barbell"
    ],
    "category": "compound",
    "bodyParts": [
      "traps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the barbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "barbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/traps/barbell-upright-row.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/traps/barbell-upright-row.gif"
    },
    "tags": [
      "traps",
      "barbell",
      "바벨 업라이트 로우"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.435Z",
    "updatedAt": "2025-08-02T14:32:29.435Z"
  },
  {
    "id": "cable-shrug",
    "name": {
      "english": "Cable Shrug",
      "korean": "케이블 슈러그",
      "romanization": "cable-shrug"
    },
    "description": {
      "english": "Cable Shrug is an effective exercise for targeting the traps.",
      "korean": "케이블 슈러그은(는) traps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "traps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "isolation",
    "bodyParts": [
      "traps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/traps/cable-shrug.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/traps/cable-shrug.gif"
    },
    "tags": [
      "traps",
      "cable",
      "케이블 슈러그"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.435Z",
    "updatedAt": "2025-08-02T14:32:29.435Z"
  },
  {
    "id": "cable-upright-row",
    "name": {
      "english": "Cable Upright Row",
      "korean": "케이블 업라이트 로우",
      "romanization": "cable-upright-row"
    },
    "description": {
      "english": "Cable Upright Row is an effective exercise for targeting the traps.",
      "korean": "케이블 업라이트 로우은(는) traps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "traps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "compound",
    "bodyParts": [
      "traps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/traps/cable-upright-row.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/traps/cable-upright-row.gif"
    },
    "tags": [
      "traps",
      "cable",
      "케이블 업라이트 로우"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.436Z",
    "updatedAt": "2025-08-02T14:32:29.436Z"
  },
  {
    "id": "chest-supported-dumbbell-shrug",
    "name": {
      "english": "Chest Supported Dumbbell Shrug",
      "korean": "가슴 Supported 덤벨 슈러그",
      "romanization": "chest-supported-dumbbell-shrug"
    },
    "description": {
      "english": "Chest Supported Dumbbell Shrug is an effective exercise for targeting the traps.",
      "korean": "가슴 Supported 덤벨 슈러그은(는) traps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "traps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "traps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/traps/chest-supported-dumbbell-shrug.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/traps/chest-supported-dumbbell-shrug.gif"
    },
    "tags": [
      "traps",
      "dumbbell",
      "가슴 Supported 덤벨 슈러그"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.436Z",
    "updatedAt": "2025-08-02T14:32:29.436Z"
  },
  {
    "id": "dumbbell-shrug",
    "name": {
      "english": "Dumbbell Shrug",
      "korean": "덤벨 슈러그",
      "romanization": "dumbbell-shrug"
    },
    "description": {
      "english": "Dumbbell Shrug is an effective exercise for targeting the traps.",
      "korean": "덤벨 슈러그은(는) traps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "traps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "traps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/traps/dumbbell-shrug.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/traps/dumbbell-shrug.gif"
    },
    "tags": [
      "traps",
      "dumbbell",
      "덤벨 슈러그"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.436Z",
    "updatedAt": "2025-08-02T14:32:29.436Z"
  },
  {
    "id": "dumbbell-upright-row",
    "name": {
      "english": "Dumbbell Upright Row",
      "korean": "덤벨 업라이트 로우",
      "romanization": "dumbbell-upright-row"
    },
    "description": {
      "english": "Dumbbell Upright Row is an effective exercise for targeting the traps.",
      "korean": "덤벨 업라이트 로우은(는) traps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "traps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "compound",
    "bodyParts": [
      "traps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/traps/dumbbell-upright-row.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/traps/dumbbell-upright-row.gif"
    },
    "tags": [
      "traps",
      "dumbbell",
      "덤벨 업라이트 로우"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.436Z",
    "updatedAt": "2025-08-02T14:32:29.436Z"
  },
  {
    "id": "ez-bar-upright-row",
    "name": {
      "english": "Ez Bar Upright Row",
      "korean": "이지바 업라이트 로우",
      "romanization": "ez-bar-upright-row"
    },
    "description": {
      "english": "Ez Bar Upright Row is an effective exercise for targeting the traps.",
      "korean": "이지바 업라이트 로우은(는) traps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "traps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "compound",
    "bodyParts": [
      "traps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/traps/ez-bar-upright-row.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/traps/ez-bar-upright-row.gif"
    },
    "tags": [
      "traps",
      "bodyweight",
      "이지바 업라이트 로우"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.436Z",
    "updatedAt": "2025-08-02T14:32:29.436Z"
  },
  {
    "id": "single-arm-dumbbell-upright-row",
    "name": {
      "english": "Single Arm Dumbbell Upright Row",
      "korean": "싱글 Arm 덤벨 업라이트 로우",
      "romanization": "single-arm-dumbbell-upright-row"
    },
    "description": {
      "english": "Single Arm Dumbbell Upright Row is an effective exercise for targeting the traps.",
      "korean": "싱글 Arm 덤벨 업라이트 로우은(는) traps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "traps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "compound",
    "bodyParts": [
      "traps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/traps/single-arm-dumbbell-upright-row.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/traps/single-arm-dumbbell-upright-row.gif"
    },
    "tags": [
      "traps",
      "dumbbell",
      "싱글 Arm 덤벨 업라이트 로우"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.436Z",
    "updatedAt": "2025-08-02T14:32:29.436Z"
  },
  {
    "id": "smith-machine-shrug",
    "name": {
      "english": "Smith Machine Shrug",
      "korean": "스미스 머신 슈러그",
      "romanization": "smith-machine-shrug"
    },
    "description": {
      "english": "Smith Machine Shrug is an effective exercise for targeting the traps.",
      "korean": "스미스 머신 슈러그은(는) traps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "traps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "machine"
    ],
    "category": "isolation",
    "bodyParts": [
      "traps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the machine in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "machine을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/traps/smith-machine-shrug.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/traps/smith-machine-shrug.gif"
    },
    "tags": [
      "traps",
      "machine",
      "스미스 머신 슈러그"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.436Z",
    "updatedAt": "2025-08-02T14:32:29.436Z"
  },
  {
    "id": "barbell-incline-tricep-extension",
    "name": {
      "english": "Barbell Incline Tricep Extension",
      "korean": "바벨 인클라인 삼두근 익스텐션",
      "romanization": "barbell-incline-tricep-extension"
    },
    "description": {
      "english": "Barbell Incline Tricep Extension is an effective exercise for targeting the triceps.",
      "korean": "바벨 인클라인 삼두근 익스텐션은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "barbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the barbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "barbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/barbell-incline-tricep-extension.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/barbell-incline-tricep-extension.gif"
    },
    "tags": [
      "triceps",
      "barbell",
      "바벨 인클라인 삼두근 익스텐션"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.436Z",
    "updatedAt": "2025-08-02T14:32:29.436Z"
  },
  {
    "id": "barbell-lying-tricep-extension",
    "name": {
      "english": "Barbell Lying Tricep Extension",
      "korean": "바벨 라잉 삼두근 익스텐션",
      "romanization": "barbell-lying-tricep-extension"
    },
    "description": {
      "english": "Barbell Lying Tricep Extension is an effective exercise for targeting the triceps.",
      "korean": "바벨 라잉 삼두근 익스텐션은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "barbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the barbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "barbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/barbell-lying-tricep-extension.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/barbell-lying-tricep-extension.gif"
    },
    "tags": [
      "triceps",
      "barbell",
      "바벨 라잉 삼두근 익스텐션"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.437Z",
    "updatedAt": "2025-08-02T14:32:29.437Z"
  },
  {
    "id": "barbell-tricep-extension",
    "name": {
      "english": "Barbell Tricep Extension",
      "korean": "바벨 삼두근 익스텐션",
      "romanization": "barbell-tricep-extension"
    },
    "description": {
      "english": "Barbell Tricep Extension is an effective exercise for targeting the triceps.",
      "korean": "바벨 삼두근 익스텐션은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "barbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the barbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "barbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/barbell-tricep-extension.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/barbell-tricep-extension.gif"
    },
    "tags": [
      "triceps",
      "barbell",
      "바벨 삼두근 익스텐션"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.437Z",
    "updatedAt": "2025-08-02T14:32:29.437Z"
  },
  {
    "id": "cable-incline-tricep-extension",
    "name": {
      "english": "Cable Incline Tricep Extension",
      "korean": "케이블 인클라인 삼두근 익스텐션",
      "romanization": "cable-incline-tricep-extension"
    },
    "description": {
      "english": "Cable Incline Tricep Extension is an effective exercise for targeting the triceps.",
      "korean": "케이블 인클라인 삼두근 익스텐션은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "isolation",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/cable-incline-tricep-extension.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/cable-incline-tricep-extension.gif"
    },
    "tags": [
      "triceps",
      "cable",
      "케이블 인클라인 삼두근 익스텐션"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.438Z",
    "updatedAt": "2025-08-02T14:32:29.438Z"
  },
  {
    "id": "cable-overhead-tricep-extension",
    "name": {
      "english": "Cable Overhead Tricep Extension",
      "korean": "케이블 오버헤드 삼두근 익스텐션",
      "romanization": "cable-overhead-tricep-extension"
    },
    "description": {
      "english": "Cable Overhead Tricep Extension is an effective exercise for targeting the triceps.",
      "korean": "케이블 오버헤드 삼두근 익스텐션은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "isolation",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/cable-overhead-tricep-extension.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/cable-overhead-tricep-extension.gif"
    },
    "tags": [
      "triceps",
      "cable",
      "케이블 오버헤드 삼두근 익스텐션"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.438Z",
    "updatedAt": "2025-08-02T14:32:29.438Z"
  },
  {
    "id": "cable-reverse-grip-tricep-pushdown",
    "name": {
      "english": "Cable Reverse Grip Tricep Pushdown",
      "korean": "케이블 리버스 그립 삼두근 Pushdown",
      "romanization": "cable-reverse-grip-tricep-pushdown"
    },
    "description": {
      "english": "Cable Reverse Grip Tricep Pushdown is an effective exercise for targeting the triceps.",
      "korean": "케이블 리버스 그립 삼두근 Pushdown은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "isolation",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/cable-reverse-grip-tricep-pushdown.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/cable-reverse-grip-tricep-pushdown.gif"
    },
    "tags": [
      "triceps",
      "cable",
      "케이블 리버스 그립 삼두근 Pushdown"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.438Z",
    "updatedAt": "2025-08-02T14:32:29.438Z"
  },
  {
    "id": "cable-rope-tricep-extension",
    "name": {
      "english": "Cable Rope Tricep Extension",
      "korean": "케이블 로프 삼두근 익스텐션",
      "romanization": "cable-rope-tricep-extension"
    },
    "description": {
      "english": "Cable Rope Tricep Extension is an effective exercise for targeting the triceps.",
      "korean": "케이블 로프 삼두근 익스텐션은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "isolation",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/cable-rope-tricep-extension.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/cable-rope-tricep-extension.gif"
    },
    "tags": [
      "triceps",
      "cable",
      "케이블 로프 삼두근 익스텐션"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.438Z",
    "updatedAt": "2025-08-02T14:32:29.438Z"
  },
  {
    "id": "cable-single-arm-reverse-grip-tricep-pushdown",
    "name": {
      "english": "Cable Single Arm Reverse Grip Tricep Pushdown",
      "korean": "케이블 싱글 Arm 리버스 그립 삼두근 Pushdown",
      "romanization": "cable-single-arm-reverse-grip-tricep-pushdown"
    },
    "description": {
      "english": "Cable Single Arm Reverse Grip Tricep Pushdown is an effective exercise for targeting the triceps.",
      "korean": "케이블 싱글 Arm 리버스 그립 삼두근 Pushdown은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "isolation",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/cable-single-arm-reverse-grip-tricep-pushdown.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/cable-single-arm-reverse-grip-tricep-pushdown.gif"
    },
    "tags": [
      "triceps",
      "cable",
      "케이블 싱글 Arm 리버스 그립 삼두근 Pushdown"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.438Z",
    "updatedAt": "2025-08-02T14:32:29.438Z"
  },
  {
    "id": "cable-tricep-kickback",
    "name": {
      "english": "Cable Tricep Kickback",
      "korean": "케이블 삼두근 킥백",
      "romanization": "cable-tricep-kickback"
    },
    "description": {
      "english": "Cable Tricep Kickback is an effective exercise for targeting the triceps.",
      "korean": "케이블 삼두근 킥백은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "isolation",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/cable-tricep-kickback.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/cable-tricep-kickback.gif"
    },
    "tags": [
      "triceps",
      "cable",
      "케이블 삼두근 킥백"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.438Z",
    "updatedAt": "2025-08-02T14:32:29.438Z"
  },
  {
    "id": "cable-v-bar-tricep-pushdown",
    "name": {
      "english": "Cable V Bar Tricep Pushdown",
      "korean": "케이블 V바 삼두근 Pushdown",
      "romanization": "cable-v-bar-tricep-pushdown"
    },
    "description": {
      "english": "Cable V Bar Tricep Pushdown is an effective exercise for targeting the triceps.",
      "korean": "케이블 V바 삼두근 Pushdown은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "isolation",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/cable-v-bar-tricep-pushdown.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/cable-v-bar-tricep-pushdown.gif"
    },
    "tags": [
      "triceps",
      "cable",
      "케이블 V바 삼두근 Pushdown"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.438Z",
    "updatedAt": "2025-08-02T14:32:29.438Z"
  },
  {
    "id": "close-grip-bench-press",
    "name": {
      "english": "Close Grip Bench Press",
      "korean": "클로즈 그립 Bench 프레스",
      "romanization": "close-grip-bench-press"
    },
    "description": {
      "english": "Close Grip Bench Press is an effective exercise for targeting the triceps.",
      "korean": "클로즈 그립 Bench 프레스은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "bodyweight"
    ],
    "category": "compound",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the bodyweight in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "bodyweight을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/close-grip-bench-press.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/close-grip-bench-press.gif"
    },
    "tags": [
      "triceps",
      "bodyweight",
      "클로즈 그립 Bench 프레스"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.438Z",
    "updatedAt": "2025-08-02T14:32:29.438Z"
  },
  {
    "id": "dumbbell-tricep-extension-2",
    "name": {
      "english": "Dumbbell Tricep Extension 2",
      "korean": "덤벨 삼두근 익스텐션 2",
      "romanization": "dumbbell-tricep-extension-2"
    },
    "description": {
      "english": "Dumbbell Tricep Extension 2 is an effective exercise for targeting the triceps.",
      "korean": "덤벨 삼두근 익스텐션 2은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/dumbbell-tricep-extension-2.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/dumbbell-tricep-extension-2.gif"
    },
    "tags": [
      "triceps",
      "dumbbell",
      "덤벨 삼두근 익스텐션 2"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.438Z",
    "updatedAt": "2025-08-02T14:32:29.438Z"
  },
  {
    "id": "dumbbell-tricep-extension",
    "name": {
      "english": "Dumbbell Tricep Extension",
      "korean": "덤벨 삼두근 익스텐션",
      "romanization": "dumbbell-tricep-extension"
    },
    "description": {
      "english": "Dumbbell Tricep Extension is an effective exercise for targeting the triceps.",
      "korean": "덤벨 삼두근 익스텐션은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/dumbbell-tricep-extension.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/dumbbell-tricep-extension.gif"
    },
    "tags": [
      "triceps",
      "dumbbell",
      "덤벨 삼두근 익스텐션"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.438Z",
    "updatedAt": "2025-08-02T14:32:29.438Z"
  },
  {
    "id": "dumbbell-tricep-kickback-2",
    "name": {
      "english": "Dumbbell Tricep Kickback 2",
      "korean": "덤벨 삼두근 킥백 2",
      "romanization": "dumbbell-tricep-kickback-2"
    },
    "description": {
      "english": "Dumbbell Tricep Kickback 2 is an effective exercise for targeting the triceps.",
      "korean": "덤벨 삼두근 킥백 2은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/dumbbell-tricep-kickback-2.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/dumbbell-tricep-kickback-2.gif"
    },
    "tags": [
      "triceps",
      "dumbbell",
      "덤벨 삼두근 킥백 2"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.438Z",
    "updatedAt": "2025-08-02T14:32:29.438Z"
  },
  {
    "id": "kneeling-cable-overhead-tricep-extension",
    "name": {
      "english": "Kneeling Cable Overhead Tricep Extension",
      "korean": "니링 케이블 오버헤드 삼두근 익스텐션",
      "romanization": "kneeling-cable-overhead-tricep-extension"
    },
    "description": {
      "english": "Kneeling Cable Overhead Tricep Extension is an effective exercise for targeting the triceps.",
      "korean": "니링 케이블 오버헤드 삼두근 익스텐션은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "isolation",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/kneeling-cable-overhead-tricep-extension.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/kneeling-cable-overhead-tricep-extension.gif"
    },
    "tags": [
      "triceps",
      "cable",
      "니링 케이블 오버헤드 삼두근 익스텐션"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.438Z",
    "updatedAt": "2025-08-02T14:32:29.438Z"
  },
  {
    "id": "machine-tricep-extension-2",
    "name": {
      "english": "Machine Tricep Extension 2",
      "korean": "머신 삼두근 익스텐션 2",
      "romanization": "machine-tricep-extension-2"
    },
    "description": {
      "english": "Machine Tricep Extension 2 is an effective exercise for targeting the triceps.",
      "korean": "머신 삼두근 익스텐션 2은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "machine"
    ],
    "category": "isolation",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the machine in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "machine을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/machine-tricep-extension-2.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/machine-tricep-extension-2.gif"
    },
    "tags": [
      "triceps",
      "machine",
      "머신 삼두근 익스텐션 2"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.438Z",
    "updatedAt": "2025-08-02T14:32:29.438Z"
  },
  {
    "id": "machine-tricep-extension",
    "name": {
      "english": "Machine Tricep Extension",
      "korean": "머신 삼두근 익스텐션",
      "romanization": "machine-tricep-extension"
    },
    "description": {
      "english": "Machine Tricep Extension is an effective exercise for targeting the triceps.",
      "korean": "머신 삼두근 익스텐션은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "machine"
    ],
    "category": "isolation",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the machine in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "machine을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/machine-tricep-extension.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/machine-tricep-extension.gif"
    },
    "tags": [
      "triceps",
      "machine",
      "머신 삼두근 익스텐션"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.438Z",
    "updatedAt": "2025-08-02T14:32:29.438Z"
  },
  {
    "id": "single-arm-cable-tricep-extension",
    "name": {
      "english": "Single Arm Cable Tricep Extension",
      "korean": "싱글 Arm 케이블 삼두근 익스텐션",
      "romanization": "single-arm-cable-tricep-extension"
    },
    "description": {
      "english": "Single Arm Cable Tricep Extension is an effective exercise for targeting the triceps.",
      "korean": "싱글 Arm 케이블 삼두근 익스텐션은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "cable"
    ],
    "category": "isolation",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the cable in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "cable을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/single-arm-cable-tricep-extension.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/single-arm-cable-tricep-extension.gif"
    },
    "tags": [
      "triceps",
      "cable",
      "싱글 Arm 케이블 삼두근 익스텐션"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.438Z",
    "updatedAt": "2025-08-02T14:32:29.438Z"
  },
  {
    "id": "single-arm-dumbbell-tricep-extension",
    "name": {
      "english": "Single Arm Dumbbell Tricep Extension",
      "korean": "싱글 Arm 덤벨 삼두근 익스텐션",
      "romanization": "single-arm-dumbbell-tricep-extension"
    },
    "description": {
      "english": "Single Arm Dumbbell Tricep Extension is an effective exercise for targeting the triceps.",
      "korean": "싱글 Arm 덤벨 삼두근 익스텐션은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
    },
    "targetMuscles": {
      "primary": [
        "triceps"
      ],
      "secondary": [],
      "stabilizers": []
    },
    "equipment": [
      "dumbbell"
    ],
    "category": "isolation",
    "bodyParts": [
      "triceps"
    ],
    "difficulty": "intermediate",
    "instructions": {
      "english": [
        "Set up the dumbbell in the starting position",
        "Perform the movement with controlled tempo",
        "Focus on contracting the target muscles",
        "Return to the starting position"
      ],
      "korean": [
        "dumbbell을(를) 시작 위치에 설정하세요",
        "통제된 템포로 동작을 수행하세요",
        "타겟 근육을 수축하는 데 집중하세요",
        "시작 위치로 돌아가세요"
      ]
    },
    "sets": {
      "recommended": "3-4",
      "beginner": "2-3",
      "intermediate": "3-4",
      "advanced": "4-5"
    },
    "reps": {
      "recommended": "8-12",
      "beginner": "10-15",
      "intermediate": "8-12",
      "advanced": "6-10"
    },
    "media": {
      "supabaseGifUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/single-arm-dumbbell-tricep-extension.gif",
      "supabaseThumbnailUrl": "https://nwpyliujuimufkfjolsj.supabase.co/storage/v1/object/public/exercise-gifs/triceps/single-arm-dumbbell-tricep-extension.gif"
    },
    "tags": [
      "triceps",
      "dumbbell",
      "싱글 Arm 덤벨 삼두근 익스텐션"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-02T14:32:29.438Z",
    "updatedAt": "2025-08-02T14:32:29.438Z"
  }
];

// Export count for reference
export const EXERCISE_COUNT = 218;

// Export by muscle group for filtering
export const EXERCISES_BY_MUSCLE = {

};

// Exercise categories for filtering
export const EXERCISE_CATEGORIES = {
  compound: EXERCISE_DATABASE.filter(ex => ex.category === 'compound'),
  isolation: EXERCISE_DATABASE.filter(ex => ex.category === 'isolation')
};

// Default export for backward compatibility
export default EXERCISE_DATABASE;

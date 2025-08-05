export const EXERCISE_DATABASE: ExerciseData[] = [
  
]; // Optional variations field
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
    "updatedAt": "2025-08-02T14:02:52.468Z",
  {
    "id": "lat-pulldown-standard",
    "name": {
      "english": "Lat Pulldown Standard",
      "korean": "광배근 풀다운",
      "romanization": "latpulldownstandard"
    },
    "description": {
      "english": "Lat Pulldown Standard is an effective exercise for targeting the lats, rhomboids, middle back.",
      "korean": "광배근 풀다운은(는) lats, rhomboids, middle back을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:02:52.468Z",
  {
    "id": "rowing-machine",
    "name": {
      "english": "Rowing Machine",
      "korean": "로잉 머신",
      "romanization": "rowingmachine"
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
    "updatedAt": "2025-08-02T14:02:52.468Z",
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
    "updatedAt": "2025-08-02T14:02:52.468Z",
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
    "updatedAt": "2025-08-02T14:02:52.468Z",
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
    "updatedAt": "2025-08-02T14:02:52.468Z",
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
    "updatedAt": "2025-08-02T14:02:52.469Z",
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
    "updatedAt": "2025-08-02T14:02:52.469Z",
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
    "updatedAt": "2025-08-02T14:02:52.469Z",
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
    "updatedAt": "2025-08-02T14:02:52.469Z",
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
    "updatedAt": "2025-08-02T14:02:52.469Z",
  {
    "id": "single-arm-cable-bicep-curl",
    "name": {
      "english": "Single Arm Cable Bicep Curl",
      "korean": "싱글암 케이블 이두근 컬",
      "romanization": "singlearmcablebicepcurl"
    },
    "description": {
      "english": "Single Arm Cable Bicep Curl is an effective exercise for targeting the biceps.",
      "korean": "싱글암 케이블 이두근 컬은(는) biceps을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:02:52.469Z",
  {
    "id": "single-arm-dumbbell-preacher-curl",
    "name": {
      "english": "Single Arm Dumbbell Preacher Curl",
      "korean": "싱글암 덤벨 프리처 컬",
      "romanization": "singlearmdumbbellpreachercurl"
    },
    "description": {
      "english": "Single Arm Dumbbell Preacher Curl is an effective exercise for targeting the biceps.",
      "korean": "싱글암 덤벨 프리처 컬은(는) biceps을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:02:52.469Z",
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
    "updatedAt": "2025-08-02T14:02:52.469Z",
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
    "updatedAt": "2025-08-02T14:02:52.469Z",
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
    "updatedAt": "2025-08-02T14:02:52.469Z",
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
    "updatedAt": "2025-08-02T14:02:52.469Z",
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
    "updatedAt": "2025-08-02T14:02:52.469Z",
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
    "updatedAt": "2025-08-02T14:02:52.469Z",
  {
    "id": "dumbbell-reverse-wrist-curl",
    "name": {
      "english": "Dumbbell Reverse Wrist Curl",
      "korean": "덤벨 리버스 손목 컬",
      "romanization": "dumbbellreversewristcurl"
    },
    "description": {
      "english": "Dumbbell Reverse Wrist Curl is an effective exercise for targeting the forearms.",
      "korean": "덤벨 리버스 손목 컬은(는) forearms을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:02:52.469Z",
  {
    "id": "dumbbell-wrist-curl",
    "name": {
      "english": "Dumbbell Wrist Curl",
      "korean": "덤벨 손목 컬",
      "romanization": "dumbbellwristcurl"
    },
    "description": {
      "english": "Dumbbell Wrist Curl is an effective exercise for targeting the forearms.",
      "korean": "덤벨 손목 컬은(는) forearms을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:02:52.469Z",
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
    "updatedAt": "2025-08-02T14:02:52.469Z",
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
    "updatedAt": "2025-08-02T14:02:52.470Z",
  {
    "id": "glute-kickback-hip-extension",
    "name": {
      "english": "Glute Kickback Hip Extension",
      "korean": "둔근 킥백 힙 익스텐션",
      "romanization": "glutekickbackhipextension"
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
    "updatedAt": "2025-08-02T14:02:52.470Z",
  {
    "id": "glute-kickback-machine",
    "name": {
      "english": "Glute Kickback Machine",
      "korean": "둔근 킥백 머신",
      "romanization": "glutekickbackmachine"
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
    "updatedAt": "2025-08-02T14:02:52.470Z",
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
    "updatedAt": "2025-08-02T14:02:52.470Z",
  {
    "id": "hip-adduction-inner-thigh-machine",
    "name": {
      "english": "Hip Adduction Inner Thigh Machine",
      "korean": "힙 어덕션 이너 허벅지 머신",
      "romanization": "hipadductioninnerthighmachine"
    },
    "description": {
      "english": "Hip Adduction Inner Thigh Machine is an effective exercise for targeting the glutes.",
      "korean": "힙 어덕션 이너 허벅지 머신은(는) glutes을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:02:52.470Z",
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
    "updatedAt": "2025-08-02T14:02:52.470Z",
  {
    "id": "single-leg-cable-kickback",
    "name": {
      "english": "Single Leg Cable Kickback",
      "korean": "싱글 다리 케이블 킥백",
      "romanization": "singlelegcablekickback"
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
    "updatedAt": "2025-08-02T14:02:52.470Z",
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
    "updatedAt": "2025-08-02T14:02:52.470Z",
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
    "updatedAt": "2025-08-02T14:02:52.470Z",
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
    "updatedAt": "2025-08-02T14:02:52.470Z",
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
    "updatedAt": "2025-08-02T14:02:52.470Z",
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
    "updatedAt": "2025-08-02T14:02:52.470Z",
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
    "updatedAt": "2025-08-02T14:02:52.470Z",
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
    "updatedAt": "2025-08-02T14:02:52.470Z",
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
    "updatedAt": "2025-08-02T14:02:52.470Z",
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
    "updatedAt": "2025-08-02T14:02:52.470Z",
  {
    "id": "assisted-dips",
    "name": {
      "english": "Assisted Dips",
      "korean": "어시스트 딥스",
      "romanization": "assisteddips"
    },
    "description": {
      "english": "Assisted Dips is an effective exercise for targeting the chest.",
      "korean": "어시스트 딥스은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:02:52.470Z",
  {
    "id": "bench-dips",
    "name": {
      "english": "Bench Dips",
      "korean": "bench 딥스",
      "romanization": "benchdips"
    },
    "description": {
      "english": "Bench Dips is an effective exercise for targeting the chest.",
      "korean": "bench 딥스은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:02:52.470Z",
  {
    "id": "cable-crossover-2",
    "name": {
      "english": "Cable Crossover 2",
      "korean": "케이블 크로스오버 2",
      "romanization": "cablecrossover"
    },
    "description": {
      "english": "Cable Crossover 2 is an effective exercise for targeting the chest.",
      "korean": "케이블 크로스오버 2은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:02:52.470Z",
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
    "updatedAt": "2025-08-02T14:02:52.470Z",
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
    "updatedAt": "2025-08-02T14:02:52.470Z",
  {
    "id": "dips-2",
    "name": {
      "english": "Dips 2",
      "korean": "딥스 2",
      "romanization": "dips"
    },
    "description": {
      "english": "Dips 2 is an effective exercise for targeting the chest.",
      "korean": "딥스 2은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:02:52.471Z",
  {
    "id": "dumbbell-bench-press",
    "name": {
      "english": "Dumbbell Bench Press",
      "korean": "덤벨 벤치 프레스",
      "romanization": "dumbbellbenchpress"
    },
    "description": {
      "english": "Dumbbell Bench Press is an effective exercise for targeting the chest.",
      "korean": "덤벨 벤치 프레스은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:02:52.471Z",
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
    "updatedAt": "2025-08-02T14:02:52.471Z",
  {
    "id": "incline-barbell-bench-press-2",
    "name": {
      "english": "Incline Barbell Bench Press 2",
      "korean": "인클라인 바벨 벤치 프레스 2",
      "romanization": "inclinebarbellbenchpress"
    },
    "description": {
      "english": "Incline Barbell Bench Press 2 is an effective exercise for targeting the chest.",
      "korean": "인클라인 바벨 벤치 프레스 2은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:02:52.471Z",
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
    "updatedAt": "2025-08-02T14:02:52.471Z",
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
    "updatedAt": "2025-08-02T14:02:52.471Z",
  {
    "id": "machine-dips",
    "name": {
      "english": "Machine Dips",
      "korean": "머신 딥스",
      "romanization": "machinedips"
    },
    "description": {
      "english": "Machine Dips is an effective exercise for targeting the chest.",
      "korean": "머신 딥스은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:02:52.471Z",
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
    "updatedAt": "2025-08-02T14:02:52.471Z",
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
    "updatedAt": "2025-08-02T14:02:52.471Z",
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
    "updatedAt": "2025-08-02T14:02:52.471Z",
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
    "updatedAt": "2025-08-02T14:02:52.471Z",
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
    "updatedAt": "2025-08-02T14:02:52.471Z",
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
    "updatedAt": "2025-08-02T14:02:52.471Z",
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
    "updatedAt": "2025-08-02T14:02:52.471Z",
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
    "updatedAt": "2025-08-02T14:02:52.471Z",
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
    "updatedAt": "2025-08-02T14:02:52.471Z",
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
    "updatedAt": "2025-08-02T14:02:52.471Z",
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
    "updatedAt": "2025-08-02T14:02:52.471Z",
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
    "updatedAt": "2025-08-02T14:02:52.472Z",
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
    "updatedAt": "2025-08-02T14:02:52.472Z",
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
    "updatedAt": "2025-08-02T14:02:52.472Z",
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
    "updatedAt": "2025-08-02T14:02:52.472Z",
  {
    "id": "reverse-v-squat",
    "name": {
      "english": "Reverse V Squat",
      "korean": "리버스 V-스쿼트",
      "romanization": "reversevsquat"
    },
    "description": {
      "english": "Reverse V Squat is an effective exercise for targeting the quadriceps.",
      "korean": "리버스 V-스쿼트은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:02:52.472Z",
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
    "updatedAt": "2025-08-02T14:02:52.472Z",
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
    "updatedAt": "2025-08-02T14:02:52.472Z",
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
    "updatedAt": "2025-08-02T14:02:52.472Z",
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
    "updatedAt": "2025-08-02T14:02:52.472Z",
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
    "updatedAt": "2025-08-02T14:02:52.472Z",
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
    "updatedAt": "2025-08-02T14:02:52.472Z",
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
    "updatedAt": "2025-08-02T14:02:52.472Z",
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
    "updatedAt": "2025-08-02T14:02:52.472Z",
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
    "updatedAt": "2025-08-02T14:02:52.472Z",
  {
    "id": "chest-supported-dumbbell-shrug",
    "name": {
      "english": "Chest Supported Dumbbell Shrug",
      "korean": "가슴 서포티드 덤벨 슈러그",
      "romanization": "chestsupporteddumbbellshrug"
    },
    "description": {
      "english": "Chest Supported Dumbbell Shrug is an effective exercise for targeting the traps.",
      "korean": "가슴 서포티드 덤벨 슈러그은(는) traps을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:02:52.472Z",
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
    "updatedAt": "2025-08-02T14:02:52.473Z",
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
    "updatedAt": "2025-08-02T14:02:52.473Z",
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
    "updatedAt": "2025-08-02T14:02:52.473Z",
  {
    "id": "single-arm-dumbbell-upright-row",
    "name": {
      "english": "Single Arm Dumbbell Upright Row",
      "korean": "싱글암 덤벨 업라이트 로우",
      "romanization": "singlearmdumbbelluprightrow"
    },
    "description": {
      "english": "Single Arm Dumbbell Upright Row is an effective exercise for targeting the traps.",
      "korean": "싱글암 덤벨 업라이트 로우은(는) traps을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:02:52.473Z",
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
    "updatedAt": "2025-08-02T14:02:52.473Z",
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
    "updatedAt": "2025-08-02T14:02:52.473Z",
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
    "updatedAt": "2025-08-02T14:02:52.473Z",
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
    "updatedAt": "2025-08-02T14:02:52.473Z",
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
    "updatedAt": "2025-08-02T14:02:52.473Z",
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
    "updatedAt": "2025-08-02T14:02:52.473Z",
  {
    "id": "cable-reverse-grip-tricep-pushdown",
    "name": {
      "english": "Cable Reverse Grip Tricep Pushdown",
      "korean": "케이블 리버스 그립 삼두근 푸시다운",
      "romanization": "cablereversegriptriceppushdown"
    },
    "description": {
      "english": "Cable Reverse Grip Tricep Pushdown is an effective exercise for targeting the triceps.",
      "korean": "케이블 리버스 그립 삼두근 푸시다운은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:02:52.473Z",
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
    "updatedAt": "2025-08-02T14:02:52.473Z",
  {
    "id": "cable-single-arm-reverse-grip-tricep-pushdown",
    "name": {
      "english": "Cable Single Arm Reverse Grip Tricep Pushdown",
      "korean": "케이블 싱글암 리버스 그립 삼두근 푸시다운",
      "romanization": "cablesinglearmreversegriptriceppushdown"
    },
    "description": {
      "english": "Cable Single Arm Reverse Grip Tricep Pushdown is an effective exercise for targeting the triceps.",
      "korean": "케이블 싱글암 리버스 그립 삼두근 푸시다운은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:02:52.473Z",
  {
    "id": "cable-tricep-kickback",
    "name": {
      "english": "Cable Tricep Kickback",
      "korean": "케이블 삼두근 킥백",
      "romanization": "cabletricepkickback"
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
    "updatedAt": "2025-08-02T14:02:52.473Z",
  {
    "id": "close-grip-bench-press",
    "name": {
      "english": "Close Grip Bench Press",
      "korean": "클로즈그립 벤치 프레스",
      "romanization": "closegripbenchpress"
    },
    "description": {
      "english": "Close Grip Bench Press is an effective exercise for targeting the triceps.",
      "korean": "클로즈그립 벤치 프레스은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:02:52.473Z",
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
    "updatedAt": "2025-08-02T14:02:52.473Z",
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
    "updatedAt": "2025-08-02T14:02:52.473Z",
  {
    "id": "dumbbell-tricep-kickback-2",
    "name": {
      "english": "Dumbbell Tricep Kickback 2",
      "korean": "덤벨 삼두근 킥백 2",
      "romanization": "dumbbelltricepkickback"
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
    "updatedAt": "2025-08-02T14:02:52.473Z",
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
    "updatedAt": "2025-08-02T14:02:52.473Z",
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
    "updatedAt": "2025-08-02T14:02:52.473Z",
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
    "updatedAt": "2025-08-02T14:02:52.474Z",
  {
    "id": "single-arm-cable-tricep-extension",
    "name": {
      "english": "Single Arm Cable Tricep Extension",
      "korean": "싱글암 케이블 삼두근 익스텐션",
      "romanization": "singlearmcabletricepextension"
    },
    "description": {
      "english": "Single Arm Cable Tricep Extension is an effective exercise for targeting the triceps.",
      "korean": "싱글암 케이블 삼두근 익스텐션은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:02:52.474Z",
  {
    "id": "single-arm-dumbbell-tricep-extension",
    "name": {
      "english": "Single Arm Dumbbell Tricep Extension",
      "korean": "싱글암 덤벨 삼두근 익스텐션",
      "romanization": "singlearmdumbbelltricepextension"
    },
    "description": {
      "english": "Single Arm Dumbbell Tricep Extension is an effective exercise for targeting the triceps.",
      "korean": "싱글암 덤벨 삼두근 익스텐션은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:02:52.474Z",
  {
    "id": "lat-pulldown-standard",
    "name": {
      "english": "Lat Pulldown Standard",
      "korean": "랫 풀다운",
      "romanization": "lat-pulldown-standard"
    },
    "description": {
      "english": "Lat Pulldown Standard is an effective exercise for targeting the lats, rhomboids, middle back.",
      "korean": "광배근 풀다운은(는) lats, rhomboids, middle back을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:32:29.429Z",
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
    "updatedAt": "2025-08-02T14:32:29.430Z",
  {
    "id": "single-arm-cable-bicep-curl",
    "name": {
      "english": "Single Arm Cable Bicep Curl",
      "korean": "싱글 암 케이블 이두근 컬",
      "romanization": "single-arm-cable-bicep-curl"
    },
    "description": {
      "english": "Single Arm Cable Bicep Curl is an effective exercise for targeting the biceps.",
      "korean": "싱글 암 케이블 이두근 컬은(는) biceps을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:32:29.431Z",
  {
    "id": "single-arm-dumbbell-preacher-curl",
    "name": {
      "english": "Single Arm Dumbbell Preacher Curl",
      "korean": "싱글 암 덤벨 프리처 컬",
      "romanization": "single-arm-dumbbell-preacher-curl"
    },
    "description": {
      "english": "Single Arm Dumbbell Preacher Curl is an effective exercise for targeting the biceps.",
      "korean": "싱글 암 덤벨 프리처 컬은(는) biceps을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:32:29.431Z",
  {
    "id": "dumbbell-reverse-wrist-curl",
    "name": {
      "english": "Dumbbell Reverse Wrist Curl",
      "korean": "덤벨 리버스 손목 컬",
      "romanization": "dumbbell-reverse-wrist-curl"
    },
    "description": {
      "english": "Dumbbell Reverse Wrist Curl is an effective exercise for targeting the forearms.",
      "korean": "덤벨 리버스 손목 컬은(는) forearms을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:32:29.432Z",
  {
    "id": "dumbbell-wrist-curl",
    "name": {
      "english": "Dumbbell Wrist Curl",
      "korean": "덤벨 손목 컬",
      "romanization": "dumbbell-wrist-curl"
    },
    "description": {
      "english": "Dumbbell Wrist Curl is an effective exercise for targeting the forearms.",
      "korean": "덤벨 손목 컬은(는) forearms을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:32:29.432Z",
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
    "updatedAt": "2025-08-02T14:32:29.432Z",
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
    "updatedAt": "2025-08-02T14:32:29.432Z",
  {
    "id": "hip-adduction-inner-thigh-machine",
    "name": {
      "english": "Hip Adduction Inner Thigh Machine",
      "korean": "힙 어덕션 머신",
      "romanization": "hip-adduction-inner-thigh-machine"
    },
    "description": {
      "english": "Hip Adduction Inner Thigh Machine is an effective exercise for targeting the glutes.",
      "korean": "힙 어덕션 이너 허벅지 머신은(는) glutes을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:32:29.432Z",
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
    "updatedAt": "2025-08-02T14:32:29.432Z",
  {
    "id": "assisted-dips",
    "name": {
      "english": "Assisted Dips",
      "korean": "어시스트 딥스",
      "romanization": "assisted-dips"
    },
    "description": {
      "english": "Assisted Dips is an effective exercise for targeting the chest.",
      "korean": "어시스트 딥스은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:32:29.433Z",
  {
    "id": "bench-dips",
    "name": {
      "english": "Bench Dips",
      "korean": "벤치 딥스",
      "romanization": "bench-dips"
    },
    "description": {
      "english": "Bench Dips is an effective exercise for targeting the chest.",
      "korean": "벤치 딥스은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:32:29.434Z",
  {
    "id": "cable-crossover-2",
    "name": {
      "english": "Cable Crossover 2",
      "korean": "케이블 크로스오버 2",
      "romanization": "cable-crossover-2"
    },
    "description": {
      "english": "Cable Crossover 2 is an effective exercise for targeting the chest.",
      "korean": "케이블 크로스오버 2은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:32:29.434Z",
  {
    "id": "dips-2",
    "name": {
      "english": "Dips 2",
      "korean": "딥스 2",
      "romanization": "dips-2"
    },
    "description": {
      "english": "Dips 2 is an effective exercise for targeting the chest.",
      "korean": "딥스 2은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:32:29.434Z",
  {
    "id": "dumbbell-bench-press",
    "name": {
      "english": "Dumbbell Bench Press",
      "korean": "덤벨 벤치 프레스",
      "romanization": "dumbbell-bench-press"
    },
    "description": {
      "english": "Dumbbell Bench Press is an effective exercise for targeting the chest.",
      "korean": "덤벨 벤치 프레스은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:32:29.434Z",
  {
    "id": "incline-barbell-bench-press-2",
    "name": {
      "english": "Incline Barbell Bench Press 2",
      "korean": "인클라인 바벨 벤치 프레스 2",
      "romanization": "incline-barbell-bench-press-2"
    },
    "description": {
      "english": "Incline Barbell Bench Press 2 is an effective exercise for targeting the chest.",
      "korean": "인클라인 바벨 벤치 프레스 2은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:32:29.434Z",
  {
    "id": "machine-dips",
    "name": {
      "english": "Machine Dips",
      "korean": "머신 딥스",
      "romanization": "machine-dips"
    },
    "description": {
      "english": "Machine Dips is an effective exercise for targeting the chest.",
      "korean": "머신 딥스은(는) chest을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:32:29.434Z",
  {
    "id": "hack_squat",
    "name": {
      "english": "Hack_squat",
      "korean": "핵 스쿼트",
      "romanization": "hack_squat"
    },
    "description": {
      "english": "Hack_squat is an effective exercise for targeting the quadriceps.",
      "korean": "핵 스쿼트은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:32:29.435Z",
  {
    "id": "reverse-v-squat",
    "name": {
      "english": "Reverse V Squat",
      "korean": "리버스 V-스쿼트",
      "romanization": "reverse-v-squat"
    },
    "description": {
      "english": "Reverse V Squat is an effective exercise for targeting the quadriceps.",
      "korean": "리버스 V-스쿼트은(는) quadriceps을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:32:29.435Z",
  {
    "id": "chest-supported-dumbbell-shrug",
    "name": {
      "english": "Chest Supported Dumbbell Shrug",
      "korean": "체스트 서포티드 덤벨 슈러그",
      "romanization": "chest-supported-dumbbell-shrug"
    },
    "description": {
      "english": "Chest Supported Dumbbell Shrug is an effective exercise for targeting the traps.",
      "korean": "가슴 서포티드 덤벨 슈러그은(는) traps을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:32:29.436Z",
  {
    "id": "single-arm-dumbbell-upright-row",
    "name": {
      "english": "Single Arm Dumbbell Upright Row",
      "korean": "싱글 암 덤벨 업라이트 로우",
      "romanization": "single-arm-dumbbell-upright-row"
    },
    "description": {
      "english": "Single Arm Dumbbell Upright Row is an effective exercise for targeting the traps.",
      "korean": "싱글 암 덤벨 업라이트 로우은(는) traps을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:32:29.436Z",
  {
    "id": "cable-reverse-grip-tricep-pushdown",
    "name": {
      "english": "Cable Reverse Grip Tricep Pushdown",
      "korean": "케이블 리버스 그립 삼두근 푸시다운",
      "romanization": "cable-reverse-grip-tricep-pushdown"
    },
    "description": {
      "english": "Cable Reverse Grip Tricep Pushdown is an effective exercise for targeting the triceps.",
      "korean": "케이블 리버스 그립 삼두근 푸시다운은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:32:29.438Z",
  {
    "id": "cable-single-arm-reverse-grip-tricep-pushdown",
    "name": {
      "english": "Cable Single Arm Reverse Grip Tricep Pushdown",
      "korean": "케이블 싱글 암 리버스 그립 삼두근 푸시다운",
      "romanization": "cable-single-arm-reverse-grip-tricep-pushdown"
    },
    "description": {
      "english": "Cable Single Arm Reverse Grip Tricep Pushdown is an effective exercise for targeting the triceps.",
      "korean": "케이블 싱글 암 리버스 그립 삼두근 푸시다운은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:32:29.438Z",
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
    "updatedAt": "2025-08-02T14:32:29.438Z",
  {
    "id": "close-grip-bench-press",
    "name": {
      "english": "Close Grip Bench Press",
      "korean": "클로즈그립 벤치 프레스",
      "romanization": "close-grip-bench-press"
    },
    "description": {
      "english": "Close Grip Bench Press is an effective exercise for targeting the triceps.",
      "korean": "클로즈그립 벤치 프레스은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:32:29.438Z",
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
    "updatedAt": "2025-08-02T14:32:29.438Z",
  {
    "id": "single-arm-cable-tricep-extension",
    "name": {
      "english": "Single Arm Cable Tricep Extension",
      "korean": "싱글 암 케이블 삼두근 익스텐션",
      "romanization": "single-arm-cable-tricep-extension"
    },
    "description": {
      "english": "Single Arm Cable Tricep Extension is an effective exercise for targeting the triceps.",
      "korean": "싱글 암 케이블 삼두근 익스텐션은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:32:29.438Z",
  {
    "id": "single-arm-dumbbell-tricep-extension",
    "name": {
      "english": "Single Arm Dumbbell Tricep Extension",
      "korean": "싱글 암 덤벨 삼두근 익스텐션",
      "romanization": "single-arm-dumbbell-tricep-extension"
    },
    "description": {
      "english": "Single Arm Dumbbell Tricep Extension is an effective exercise for targeting the triceps.",
      "korean": "싱글 암 덤벨 삼두근 익스텐션은(는) triceps을(를) 타겟으로 하는 효과적인 운동입니다."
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
    "updatedAt": "2025-08-02T14:32:29.438Z",
  {
    "id": "hip-adduction-inner-thigh-machine",
    "name": {
      "english": "Hip Adduction Inner Thigh Machine",
      "korean": "힙 어덕션 이너 허벅지 머신",
      "romanization": "hip-adduction-inner-thigh-machine"
    },
    "description": {
      "english": "Hip Adduction Inner Thigh Machine is an effective exercise for targeting the glutes.",
      "korean": "힙 어덕션 이너 허벅지 머신은(는) glutes을(를) 타겟으로 하는 효과적인 운동입니다."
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
      "힙 어덕션 이너 Thigh 머신"
    ],
    "tips": {
      "english": [
        "Maintain proper form throughout the movement"
      ],
      "korean": [
        "동작 전체에서 적절한 자세를 유지하세요"
      ]
    },
    "createdAt": "2025-08-03T00:02:55.102Z",
    "updatedAt": "2025-08-03T00:02:55.102Z"
export const EXERCISES_BY_MUSCLE = {
  back: 52,
  biceps: 40,
  calves: 9,
  deltoids: 38,
  forearms: 7,
  glutes: 25,
  hamstrings: 32,
  pectorals: 64,
  quadriceps: 76,
  traps: 22,
  triceps: 46,
export const EXERCISE_CATEGORIES = {
  compound: EXERCISE_DATABASE.filter(ex => ex.category === 'compound'),
  isolation: EXERCISE_DATABASE.filter(ex => ex.category === 'isolation'),

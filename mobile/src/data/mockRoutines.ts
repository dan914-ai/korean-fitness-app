export interface Exercise {
  id: string;
  name: string;
  targetMuscles: string[];
  sets: number;
  reps: string;
  weight?: string;
  restTime: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  gifUrl?: string;
}

export interface Routine {
  id: string;
  name: string;
  description: string;
  targetMuscles: string[];
  duration: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  exercises: Exercise[];
}

export const mockRoutines: Record<string, Routine> = {
  'routine-1': {
    id: 'routine-1',
    name: '상체 루틴',
    description: '상체 근력 향상을 위한 종합적인 운동 루틴입니다.',
    targetMuscles: ['가슴', '어깨', '등', '이두', '삼두'],
    duration: '45-60분',
    difficulty: 'intermediate',
    exercises: [
      {
        id: 'barbell_bench_press',
        name: '벤치프레스',
        targetMuscles: ['가슴', '어깨', '삼두'],
        sets: 4,
        reps: '8-12',
        weight: '60kg',
        restTime: '2-3분',
        difficulty: 'intermediate',
        gifUrl: 'https://media.giphy.com/media/3o7TKMt1VjsNMc3OK4/giphy.gif',
      },
      {
        id: 'incline-dumbbell-press',
        name: '인클라인 덤벨 프레스',
        targetMuscles: ['가슴', '어깨'],
        sets: 3,
        reps: '10-15',
        weight: '20kg',
        restTime: '90초',
        difficulty: 'intermediate',
        gifUrl: 'https://media.giphy.com/media/3o7TKMt1VjsNMc3OK4/giphy.gif',
      },
      {
        id: 'pull-ups',
        name: '풀업',
        targetMuscles: ['등', '이두'],
        sets: 3,
        reps: '5-10',
        restTime: '2분',
        difficulty: 'advanced',
      },
      {
        id: 'barbell-row',
        name: '바벨 로우',
        targetMuscles: ['등'],
        sets: 4,
        reps: '8-12',
        weight: '45kg',
        restTime: '2분',
        difficulty: 'intermediate',
      },
      {
        id: 'seated-dumbbell-shoulder-press',
        name: '시티드 덤벨 숄더 프레스',
        targetMuscles: ['어깨', '삼두'],
        sets: 3,
        reps: '10-15',
        weight: '15kg',
        restTime: '90초',
        difficulty: 'beginner',
      },
      {
        id: 'dumbbell-lateral-raise',
        name: '덤벨 레터럴 레이즈',
        targetMuscles: ['어깨'],
        sets: 3,
        reps: '12-15',
        weight: '5kg',
        restTime: '60초',
        difficulty: 'beginner',
      },
      {
        id: 'bicep-curl',
        name: '바이셉 컬',
        targetMuscles: ['이두'],
        sets: 3,
        reps: '10-12',
        weight: '12kg',
        restTime: '90초',
        difficulty: 'beginner',
      },
      {
        id: 'tricep-extension',
        name: '트라이셉 익스텐션',
        targetMuscles: ['삼두'],
        sets: 3,
        reps: '10-12',
        weight: '10kg',
        restTime: '90초',
        difficulty: 'beginner',
      },
    ],
  },
  'routine-2': {
    id: 'routine-2',
    name: '하체 루틴',
    description: '하체 근력과 파워 향상을 위한 운동 루틴입니다.',
    targetMuscles: ['다리', '둔근', '종아리'],
    duration: '50-70분',
    difficulty: 'intermediate',
    exercises: [
      {
        id: '1',
        name: '스쿼트',
        targetMuscles: ['다리', '둔근'],
        sets: 4,
        reps: '8-12',
        weight: '80kg',
        restTime: '3분',
        difficulty: 'intermediate',
        gifUrl: 'https://media.giphy.com/media/3o7TKMt1VjsNMc3OK4/giphy.gif',
      },
      {
        id: '2',
        name: '레그프레스',
        targetMuscles: ['다리'],
        sets: 4,
        reps: '10-15',
        weight: '120kg',
        restTime: '2분',
        difficulty: 'intermediate',
      },
      {
        id: '3',
        name: '레그컬',
        targetMuscles: ['다리'],
        sets: 3,
        reps: '12-15',
        weight: '40kg',
        restTime: '90초',
        difficulty: 'beginner',
      },
      {
        id: '4',
        name: '레그 익스텐션',
        targetMuscles: ['다리'],
        sets: 3,
        reps: '12-15',
        weight: '40kg',
        restTime: '90초',
        difficulty: 'beginner',
      },
      {
        id: '5',
        name: '카프 레이즈',
        targetMuscles: ['종아리'],
        sets: 4,
        reps: '15-20',
        weight: '60kg',
        restTime: '60초',
        difficulty: 'beginner',
      },
      {
        id: '6',
        name: '루마니안 데드리프트',
        targetMuscles: ['다리', '둔근', '등'],
        sets: 3,
        reps: '8-12',
        weight: '60kg',
        restTime: '2분',
        difficulty: 'intermediate',
      },
    ],
  },
};
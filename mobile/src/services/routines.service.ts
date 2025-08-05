import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from './storage.service';
import { exerciseDatabaseService } from './exerciseDatabase.service';

export interface RoutineExercise {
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
  exercises: RoutineExercise[];
  isCustom?: boolean;
  createdAt?: string;
  lastUsed?: string;
}

// Default starter routines for new users
const DEFAULT_ROUTINES: Routine[] = [
  {
    id: 'default-upper-body',
    name: '상체 루틴',
    description: '상체 근력 향상을 위한 종합적인 운동 루틴입니다.',
    targetMuscles: ['가슴', '어깨', '등', '이두', '삼두'],
    duration: '45-60분',
    difficulty: 'intermediate',
    isCustom: false,
    exercises: [
      {
        id: 'barbell-bench-press',
        name: '바벨 벤치 프레스',
        targetMuscles: ['가슴', '어깨', '삼두'],
        sets: 4,
        reps: '8-12',
        weight: '60kg',
        restTime: '2-3분',
        difficulty: 'intermediate',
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
      },
      {
        id: 'pull-up',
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
        id: 'barbell-curl',
        name: '바벨 컬',
        targetMuscles: ['이두'],
        sets: 3,
        reps: '10-12',
        weight: '20kg',
        restTime: '90초',
        difficulty: 'beginner',
      },
      {
        id: 'cable-tricep-pushdown',
        name: '케이블 트라이셉 푸시다운',
        targetMuscles: ['삼두'],
        sets: 3,
        reps: '10-12',
        weight: '15kg',
        restTime: '90초',
        difficulty: 'beginner',
      },
    ],
  },
  {
    id: 'default-lower-body',
    name: '하체 루틴',
    description: '하체 근력과 파워 향상을 위한 운동 루틴입니다.',
    targetMuscles: ['대퇴사두근', '햄스트링', '둔근', '종아리'],
    duration: '50-70분',
    difficulty: 'intermediate',
    isCustom: false,
    exercises: [
      {
        id: 'barbell-squat',
        name: '바벨 스쿼트',
        targetMuscles: ['대퇴사두근', '둔근'],
        sets: 4,
        reps: '8-12',
        weight: '80kg',
        restTime: '3분',
        difficulty: 'intermediate',
      },
      {
        id: 'leg-press',
        name: '레그프레스',
        targetMuscles: ['대퇴사두근'],
        sets: 4,
        reps: '10-15',
        weight: '120kg',
        restTime: '2분',
        difficulty: 'intermediate',
      },
      {
        id: 'lying-leg-curl',
        name: '라잉 레그컬',
        targetMuscles: ['햄스트링'],
        sets: 3,
        reps: '12-15',
        weight: '40kg',
        restTime: '90초',
        difficulty: 'beginner',
      },
      {
        id: 'leg-extension',
        name: '레그 익스텐션',
        targetMuscles: ['대퇴사두근'],
        sets: 3,
        reps: '12-15',
        weight: '40kg',
        restTime: '90초',
        difficulty: 'beginner',
      },
      {
        id: 'standing-calf-raise',
        name: '스탠딩 카프 레이즈',
        targetMuscles: ['종아리'],
        sets: 4,
        reps: '15-20',
        weight: '60kg',
        restTime: '60초',
        difficulty: 'beginner',
      },
      {
        id: 'romanian-deadlift',
        name: '루마니안 데드리프트',
        targetMuscles: ['햄스트링', '둔근', '등'],
        sets: 3,
        reps: '8-12',
        weight: '60kg',
        restTime: '2분',
        difficulty: 'intermediate',
      },
    ],
  },
];

class RoutinesService {
  private readonly ROUTINES_KEY = STORAGE_KEYS.USER_ROUTINES;
  private readonly INITIALIZED_KEY = '@routines_initialized';

  async initializeDefaultRoutines(): Promise<void> {
    try {
      const initialized = await AsyncStorage.getItem(this.INITIALIZED_KEY);
      if (initialized) {
        console.log('Default routines already initialized');
        return;
      }

      // Save default routines
      await this.saveRoutines(DEFAULT_ROUTINES);
      await AsyncStorage.setItem(this.INITIALIZED_KEY, 'true');
      console.log('Default routines initialized successfully');
    } catch (error) {
      console.error('Error initializing default routines:', error);
    }
  }

  async getAllRoutines(): Promise<Routine[]> {
    try {
      const routinesJson = await AsyncStorage.getItem(this.ROUTINES_KEY);
      if (!routinesJson) {
        // Initialize with defaults if no routines exist
        await this.initializeDefaultRoutines();
        return DEFAULT_ROUTINES;
      }

      const routines = JSON.parse(routinesJson);
      
      // Ensure each routine has properly formatted exercises with GIF URLs
      return routines.map((routine: Routine) => ({
        ...routine,
        exercises: routine.exercises.map(exercise => {
          // Try to get exercise data from database to get GIF URL
          const dbExercise = exerciseDatabaseService.getExerciseByName(exercise.name);
          return {
            ...exercise,
            gifUrl: dbExercise?.imageUrl || exercise.gifUrl
          };
        })
      }));
    } catch (error) {
      console.error('Error loading routines:', error);
      return DEFAULT_ROUTINES;
    }
  }

  async getRoutineById(id: string): Promise<Routine | null> {
    try {
      const routines = await this.getAllRoutines();
      return routines.find(r => r.id === id) || null;
    } catch (error) {
      console.error('Error getting routine by ID:', error);
      return null;
    }
  }

  async saveRoutine(routine: Routine): Promise<void> {
    try {
      const routines = await this.getAllRoutines();
      const existingIndex = routines.findIndex(r => r.id === routine.id);

      if (existingIndex >= 0) {
        // Update existing routine
        routines[existingIndex] = {
          ...routine,
          lastUsed: new Date().toISOString(),
        };
      } else {
        // Add new routine
        routines.push({
          ...routine,
          createdAt: routine.createdAt || new Date().toISOString(),
          isCustom: true,
        });
      }

      await this.saveRoutines(routines);
    } catch (error) {
      console.error('Error saving routine:', error);
      throw error;
    }
  }

  async deleteRoutine(id: string): Promise<void> {
    try {
      const routines = await this.getAllRoutines();
      const filtered = routines.filter(r => r.id !== id);
      await this.saveRoutines(filtered);
    } catch (error) {
      console.error('Error deleting routine:', error);
      throw error;
    }
  }

  async updateRoutineLastUsed(id: string): Promise<void> {
    try {
      const routines = await this.getAllRoutines();
      const routine = routines.find(r => r.id === id);
      if (routine) {
        routine.lastUsed = new Date().toISOString();
        await this.saveRoutines(routines);
      }
    } catch (error) {
      console.error('Error updating routine last used:', error);
    }
  }

  async duplicateRoutine(id: string, newName: string): Promise<Routine | null> {
    try {
      const routine = await this.getRoutineById(id);
      if (!routine) return null;

      const newRoutine: Routine = {
        ...routine,
        id: `routine-${Date.now()}`,
        name: newName,
        isCustom: true,
        createdAt: new Date().toISOString(),
        lastUsed: undefined,
      };

      await this.saveRoutine(newRoutine);
      return newRoutine;
    } catch (error) {
      console.error('Error duplicating routine:', error);
      return null;
    }
  }

  private async saveRoutines(routines: Routine[]): Promise<void> {
    try {
      await AsyncStorage.setItem(this.ROUTINES_KEY, JSON.stringify(routines));
    } catch (error) {
      console.error('Error saving routines to storage:', error);
      throw error;
    }
  }

  // Migration method to convert old format to new format
  async migrateFromOldFormat(): Promise<void> {
    try {
      const oldRoutinesJson = await AsyncStorage.getItem(this.ROUTINES_KEY);
      if (!oldRoutinesJson) return;

      const oldRoutines = JSON.parse(oldRoutinesJson);
      
      // Check if migration is needed (old format has routines as object instead of array)
      if (!Array.isArray(oldRoutines) && typeof oldRoutines === 'object') {
        const migratedRoutines: Routine[] = Object.values(oldRoutines).map((routine: any) => ({
          ...routine,
          isCustom: routine.isCustom ?? false,
          createdAt: routine.createdAt || new Date().toISOString(),
        }));

        await this.saveRoutines(migratedRoutines);
        console.log('Successfully migrated routines to new format');
      }
    } catch (error) {
      console.error('Error migrating routines:', error);
    }
  }
}

export const routinesService = new RoutinesService();
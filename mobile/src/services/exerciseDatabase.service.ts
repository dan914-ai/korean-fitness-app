import EXERCISE_DATABASE, { ExerciseData } from '../data/exerciseDatabase';
import { Exercise } from '../types';
import { gifService } from './gif.service';

export interface ExerciseWithDetails extends Exercise {
  // Extended data from our database
  koreanName: string;
  romanization: string;
  englishName: string;
  targetMuscles: {
    primary: string[];
    secondary: string[];
    stabilizers?: string[];
  };
  bodyParts: string[];
  gifUrl?: string;
  description: {
    korean: string;
    english: string;
  };
  instructions: {
    korean: string[];
    english: string[];
  };
  tips?: {
    korean: string[];
    english: string[];
  };
  commonMistakes?: {
    korean: string[];
    english: string[];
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
}

class ExerciseDatabaseService {
  private exercises: ExerciseData[] = EXERCISE_DATABASE;
  private exerciseMap: Map<string, ExerciseData>;

  constructor() {
    // Create a map for quick lookups
    this.exerciseMap = new Map(
      this.exercises.map(exercise => [exercise.id, exercise])
    );
  }

  /**
   * Maps our ExerciseData to the API's Exercise type
   */
  private mapToApiExercise(exercise: ExerciseData): Exercise {
    // Map body parts to muscle groups used by the API
    const muscleGroup = this.getMuscleGroup(exercise.bodyParts);
    
    return {
      exerciseId: exercise.id,
      exerciseName: exercise.name.korean,
      category: exercise.category === 'compound' ? '복합운동' : '고립운동',
      muscleGroup: muscleGroup,
      equipment: exercise.equipment.join(', '),
      difficulty: this.mapDifficulty(exercise.difficulty),
      imageUrl: gifService.getGifUrl(exercise.id),
    };
  }

  /**
   * Maps our ExerciseData to extended ExerciseWithDetails type
   */
  private mapToExerciseWithDetails(exercise: ExerciseData): ExerciseWithDetails {
    const apiExercise = this.mapToApiExercise(exercise);
    
    return {
      ...apiExercise,
      koreanName: exercise.name.korean,
      romanization: exercise.name.korean, // Always use Korean name
      englishName: exercise.name.korean, // Always use Korean name
      targetMuscles: exercise.targetMuscles,
      bodyParts: exercise.bodyParts,
      gifUrl: exercise.media?.gifUrl || gifService.getGifUrl(exercise.id),
      description: exercise.description,
      instructions: exercise.instructions,
      tips: exercise.tips,
      commonMistakes: exercise.commonMistakes,
      sets: exercise.sets,
      reps: exercise.reps,
    };
  }

  /**
   * Get primary muscle group for API compatibility
   */
  private getMuscleGroup(bodyParts: string[]): string {
    // Map body parts to Korean muscle groups used by the API
    const muscleGroupMap: { [key: string]: string } = {
      '가슴': '가슴',
      'Chest': '가슴',
      '등': '등',
      'Back': '등',
      '어깨': '어깨',
      'Shoulders': '어깨',
      '팔': '팔',
      'Arms': '팔',
      '이두근': '팔',
      'Biceps': '팔',
      '삼두근': '팔',
      'Triceps': '팔',
      '다리': '다리',
      'Legs': '다리',
      '허벅지': '다리',
      'Quadriceps': '다리',
      '햄스트링': '다리',
      'Hamstrings': '다리',
      '둔근': '다리',
      'Glutes': '다리',
      '복근': '복근',
      'Abs': '복근',
      'Core': '복근',
      '전신': '전신',
      'Full Body': '전신',
    };

    // Find the first matching muscle group
    for (const bodyPart of bodyParts) {
      if (muscleGroupMap[bodyPart]) {
        return muscleGroupMap[bodyPart];
      }
    }

    // Default to the first body part or '전신'
    return bodyParts[0] || '전신';
  }

  /**
   * Map difficulty levels
   */
  private mapDifficulty(difficulty: 'beginner' | 'intermediate' | 'advanced'): string {
    const difficultyMap = {
      'beginner': '초급',
      'intermediate': '중급',
      'advanced': '고급',
    };
    return difficultyMap[difficulty];
  }

  /**
   * Get all exercises
   */
  getAllExercises(): Exercise[] {
    return this.exercises.map(exercise => this.mapToApiExercise(exercise));
  }

  /**
   * Get all exercises with full details
   */
  getAllExercisesWithDetails(): ExerciseWithDetails[] {
    return this.exercises.map(exercise => this.mapToExerciseWithDetails(exercise));
  }

  /**
   * Get exercise by ID
   */
  getExerciseById(exerciseId: string): ExerciseWithDetails | null {
    const exercise = this.exerciseMap.get(exerciseId);
    if (!exercise) return null;
    return this.mapToExerciseWithDetails(exercise);
  }

  /**
   * Search exercises by name (Korean, English, or Romanization)
   */
  searchExercises(query: string): ExerciseWithDetails[] {
    const lowerQuery = query.toLowerCase();
    
    return this.exercises
      .filter(exercise => 
        exercise.name.korean.includes(query) ||
        exercise.name.english.toLowerCase().includes(lowerQuery) ||
        exercise.name.romanization.toLowerCase().includes(lowerQuery) ||
        exercise.targetMuscles.primary.some(muscle => muscle.includes(query)) ||
        exercise.bodyParts.some(part => part.includes(query))
      )
      .map(exercise => this.mapToExerciseWithDetails(exercise));
  }

  /**
   * Filter exercises by muscle group
   */
  filterByMuscleGroup(muscleGroup: string): ExerciseWithDetails[] {
    return this.exercises
      .filter(exercise => {
        const exerciseMuscleGroup = this.getMuscleGroup(exercise.bodyParts);
        return exerciseMuscleGroup === muscleGroup;
      })
      .map(exercise => this.mapToExerciseWithDetails(exercise));
  }

  /**
   * Filter exercises by category
   */
  filterByCategory(category: 'compound' | 'isolation'): ExerciseWithDetails[] {
    return this.exercises
      .filter(exercise => exercise.category === category)
      .map(exercise => this.mapToExerciseWithDetails(exercise));
  }

  /**
   * Filter exercises by equipment
   */
  filterByEquipment(equipment: string): ExerciseWithDetails[] {
    return this.exercises
      .filter(exercise => exercise.equipment.includes(equipment))
      .map(exercise => this.mapToExerciseWithDetails(exercise));
  }

  /**
   * Filter exercises by difficulty
   */
  filterByDifficulty(difficulty: 'beginner' | 'intermediate' | 'advanced'): ExerciseWithDetails[] {
    return this.exercises
      .filter(exercise => exercise.difficulty === difficulty)
      .map(exercise => this.mapToExerciseWithDetails(exercise));
  }

  /**
   * Get exercises with pagination
   */
  getExercisesPaginated(options: {
    page?: number;
    limit?: number;
    muscleGroup?: string;
    category?: 'compound' | 'isolation';
    equipment?: string;
    difficulty?: 'beginner' | 'intermediate' | 'advanced';
    searchQuery?: string;
  }) {
    const {
      page = 1,
      limit = 20,
      muscleGroup,
      category,
      equipment,
      difficulty,
      searchQuery,
    } = options;

    // Start with all exercises
    let filteredExercises = this.exercises;

    // Apply filters
    if (searchQuery) {
      const lowerQuery = searchQuery.toLowerCase();
      filteredExercises = filteredExercises.filter(exercise =>
        exercise.name.korean.includes(searchQuery) ||
        exercise.name.english.toLowerCase().includes(lowerQuery) ||
        exercise.name.romanization.toLowerCase().includes(lowerQuery)
      );
    }

    if (muscleGroup) {
      filteredExercises = filteredExercises.filter(exercise => {
        const exerciseMuscleGroup = this.getMuscleGroup(exercise.bodyParts);
        return exerciseMuscleGroup === muscleGroup;
      });
    }

    if (category) {
      filteredExercises = filteredExercises.filter(exercise => exercise.category === category);
    }

    if (equipment) {
      filteredExercises = filteredExercises.filter(exercise => 
        exercise.equipment.includes(equipment)
      );
    }

    if (difficulty) {
      filteredExercises = filteredExercises.filter(exercise => 
        exercise.difficulty === difficulty
      );
    }

    // Calculate pagination
    const total = filteredExercises.length;
    const totalPages = Math.ceil(total / limit);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    
    // Get paginated results
    const paginatedExercises = filteredExercises
      .slice(startIndex, endIndex)
      .map(exercise => this.mapToExerciseWithDetails(exercise));

    return {
      exercises: paginatedExercises,
      pagination: {
        page,
        limit,
        total,
        totalPages,
      },
    };
  }

  /**
   * Get unique muscle groups for filtering
   */
  getMuscleGroups(): string[] {
    const muscleGroups = new Set<string>();
    
    this.exercises.forEach(exercise => {
      const muscleGroup = this.getMuscleGroup(exercise.bodyParts);
      muscleGroups.add(muscleGroup);
    });

    return Array.from(muscleGroups).sort();
  }

  /**
   * Get unique equipment for filtering
   */
  getEquipmentList(): string[] {
    const equipment = new Set<string>();
    
    this.exercises.forEach(exercise => {
      exercise.equipment.forEach(eq => equipment.add(eq));
    });

    return Array.from(equipment).sort();
  }
}

export const exerciseDatabaseService = new ExerciseDatabaseService();
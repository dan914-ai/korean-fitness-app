import EXERCISE_DATABASE, { ExerciseData } from '../data/exerciseDatabase';
import { Exercise } from '../types';
import { gifService } from './gif.service';
import { thumbnailService } from './thumbnail.service';
import { staticThumbnailService } from './staticThumbnail.service';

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
      this.exercises.map(exercise => [exercise.id.toString(), exercise])
    );
  }

  /**
   * Maps our ExerciseData to the API's Exercise type
   */
  private mapToApiExercise(exercise: ExerciseData, useStaticThumbnails = true): Exercise {
    const originalUrl = exercise.thumbnailUrl || exercise.imageUrl;
    
    // Choose between static thumbnails or actual GIFs
    let imageUrl: string | null;
    
    if (useStaticThumbnails) {
      // TEMPORARY: Show actual GIFs to test rendering
      imageUrl = originalUrl;
      // TODO: Change back to null for placeholders
      // imageUrl = null;
    } else {
      // Use original GIF URL for detailed views
      imageUrl = originalUrl;
    }
    
    // Debug logging
    if (exercise.id <= 3) {
      console.log(`🎯 mapToApiExercise: exercise=${exercise.name}, useStaticThumbnails=${useStaticThumbnails}, imageUrl=${imageUrl}`);
    }
    
    return {
      exerciseId: exercise.id.toString(),
      exerciseName: exercise.name,
      category: exercise.category,
      muscleGroup: exercise.muscleGroup,
      equipment: exercise.equipment,
      difficulty: exercise.difficulty,
      imageUrl: imageUrl,
    };
  }

  /**
   * Maps our ExerciseData to extended ExerciseWithDetails type
   */
  private mapToExerciseWithDetails(exercise: ExerciseData): ExerciseWithDetails {
    const apiExercise = this.mapToApiExercise(exercise);
    
    return {
      ...apiExercise,
      koreanName: exercise.name,
      romanization: exercise.englishName,
      englishName: exercise.englishName,
      targetMuscles: {
        primary: [exercise.muscleGroup],
        secondary: []
      },
      bodyParts: [exercise.muscleGroup],
      gifUrl: exercise.imageUrl,
      description: {
        korean: '',
        english: ''
      },
      instructions: {
        korean: exercise.instructions || [],
        english: []
      },
      tips: {
        korean: [],
        english: []
      },
      commonMistakes: {
        korean: [],
        english: []
      },
      sets: {
        recommended: '3',
        beginner: '2',
        intermediate: '3',
        advanced: '4'
      },
      reps: {
        recommended: '10-12',
        beginner: '8-10',
        intermediate: '10-12',
        advanced: '12-15'
      },
    };
  }



  /**
   * Get all exercises with static thumbnails (fast loading for lists)
   */
  getAllExercises(): Exercise[] {
    return this.exercises.map(exercise => this.mapToApiExercise(exercise, true));
  }
  
  /**
   * Get all exercises with actual GIF URLs (for detailed views)
   */
  getAllExercisesWithGifs(): Exercise[] {
    return this.exercises.map(exercise => this.mapToApiExercise(exercise, false));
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
   * Get original GIF URL for an exercise (for detailed view)
   */
  getExerciseGifUrl(exerciseId: string): string | null {
    const exercise = this.exerciseMap.get(exerciseId);
    if (!exercise) return null;
    return exercise.imageUrl || exercise.thumbnailUrl;
  }

  /**
   * Search exercises by name (Korean, English, or Romanization)
   */
  searchExercises(query: string, useStaticThumbnails = true): Exercise[] {
    const lowerQuery = query.toLowerCase();
    
    return this.exercises
      .filter(exercise => 
        exercise.name.includes(query) ||
        exercise.englishName.toLowerCase().includes(lowerQuery) ||
        exercise.muscleGroup.includes(query) ||
        exercise.category.includes(query) ||
        exercise.equipment.includes(query)
      )
      .map(exercise => this.mapToApiExercise(exercise, useStaticThumbnails));
  }

  /**
   * Filter exercises by muscle group
   */
  filterByMuscleGroup(muscleGroup: string): ExerciseWithDetails[] {
    return this.exercises
      .filter(exercise => exercise.muscleGroup === muscleGroup)
      .map(exercise => this.mapToExerciseWithDetails(exercise));
  }

  /**
   * Filter exercises by category
   */
  filterByCategory(category: string): ExerciseWithDetails[] {
    return this.exercises
      .filter(exercise => exercise.category === category)
      .map(exercise => this.mapToExerciseWithDetails(exercise));
  }

  /**
   * Filter exercises by equipment
   */
  filterByEquipment(equipment: string): ExerciseWithDetails[] {
    return this.exercises
      .filter(exercise => exercise.equipment === equipment)
      .map(exercise => this.mapToExerciseWithDetails(exercise));
  }

  /**
   * Filter exercises by difficulty
   */
  filterByDifficulty(difficulty: string): ExerciseWithDetails[] {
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
    useStaticThumbnails?: boolean;
  }) {
    const {
      page = 1,
      limit = 20,
      muscleGroup,
      category,
      equipment,
      difficulty,
      searchQuery,
      useStaticThumbnails = true,
    } = options;

    // Start with all exercises
    let filteredExercises = this.exercises;

    // Apply filters
    if (searchQuery) {
      const lowerQuery = searchQuery.toLowerCase();
      filteredExercises = filteredExercises.filter(exercise =>
        exercise.name.includes(searchQuery) ||
        exercise.englishName.toLowerCase().includes(lowerQuery) ||
        exercise.muscleGroup.includes(searchQuery)
      );
    }

    if (muscleGroup) {
      filteredExercises = filteredExercises.filter(exercise => 
        exercise.muscleGroup === muscleGroup
      );
    }

    if (category) {
      filteredExercises = filteredExercises.filter(exercise => exercise.category === category);
    }

    if (equipment) {
      filteredExercises = filteredExercises.filter(exercise => 
        exercise.equipment === equipment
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
    
    // Get paginated results as simple Exercise type for compatibility
    const paginatedExercises = filteredExercises
      .slice(startIndex, endIndex)
      .map(exercise => this.mapToApiExercise(exercise, useStaticThumbnails));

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
      muscleGroups.add(exercise.muscleGroup);
    });

    return Array.from(muscleGroups).sort();
  }

  /**
   * Get unique equipment for filtering
   */
  getEquipmentList(): string[] {
    const equipment = new Set<string>();
    
    this.exercises.forEach(exercise => {
      equipment.add(exercise.equipment);
    });

    return Array.from(equipment).sort();
  }

  /**
   * Get exercise by name (Korean or English)
   */
  getExerciseByName(name: string, useStaticThumbnails = true): Exercise | undefined {
    const exercise = this.exercises.find(ex => 
      ex.name === name || ex.englishName === name
    );
    
    return exercise ? this.mapToApiExercise(exercise, useStaticThumbnails) : undefined;
  }
}

export const exerciseDatabaseService = new ExerciseDatabaseService();
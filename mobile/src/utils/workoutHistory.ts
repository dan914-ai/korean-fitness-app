import { WorkoutState, ExerciseData } from '../contexts/WorkoutContext';
import storageService from '../services/storage.service';

export interface WorkoutHistoryItem {
  id: string;
  routineId: string;
  routineName: string;
  date: string;
  startTime: string;
  endTime: string;
  duration: number; // in seconds
  exercises: {
    exerciseId: string;
    exerciseName: string;
    bodyParts?: string[]; // Added for muscle group tracking
    sets: {
      weight: string;
      reps: string;
      type: string;
    }[];
    totalVolume: number;
  }[];
  totalVolume: number;
  totalSets: number;
  completedExercises: number;
}

export async function saveWorkoutToHistory(workoutState: WorkoutState): Promise<WorkoutHistoryItem | null> {
  try {
    console.log('💾 saveWorkoutToHistory called with state:', {
      isActive: workoutState.isWorkoutActive,
      startTime: workoutState.startTime,
      exerciseCount: Object.keys(workoutState.exercises).length
    });

    if (!workoutState.isWorkoutActive || !workoutState.startTime) {
      console.warn('❌ Cannot save incomplete workout - isActive:', workoutState.isWorkoutActive, 'startTime:', workoutState.startTime);
      return null;
    }

    const endTime = new Date();
    const duration = Math.floor((endTime.getTime() - new Date(workoutState.startTime).getTime()) / 1000);

    // Calculate workout statistics
    let totalVolume = 0;
    let totalSets = 0;
    const completedExercises = Object.values(workoutState.exercises).filter(ex => ex.isCompleted).length;

    const exercises = Object.values(workoutState.exercises).map(exercise => {
      const exerciseVolume = exercise.sets.reduce((total, set) => {
        if (set.completed && set.weight && set.reps) {
          const volume = parseFloat(set.weight) * parseInt(set.reps);
          totalVolume += volume;
          totalSets++;
          return total + volume;
        }
        return total;
      }, 0);

      return {
        exerciseId: exercise.exerciseId,
        exerciseName: exercise.exerciseName,
        sets: exercise.sets
          .filter(set => set.completed)
          .map(set => ({
            weight: set.weight,
            reps: set.reps,
            type: set.type,
          })),
        totalVolume: exerciseVolume,
      };
    }).filter(ex => ex.sets.length > 0); // Only include exercises with completed sets

    const workoutHistoryItem: WorkoutHistoryItem = {
      id: `workout_${Date.now()}`,
      routineId: workoutState.routineId || '',
      routineName: workoutState.routineName || '',
      date: endTime.toISOString().split('T')[0],
      startTime: workoutState.startTime.toISOString(),
      endTime: endTime.toISOString(),
      duration,
      exercises,
      totalVolume,
      totalSets,
      completedExercises,
    };

    // Save to history using storage service
    console.log('💾 About to save workout to storage with data:', {
      id: workoutHistoryItem.id,
      routineName: workoutHistoryItem.routineName,
      exerciseCount: workoutHistoryItem.exercises.length,
      totalVolume: workoutHistoryItem.totalVolume,
      totalSets: workoutHistoryItem.totalSets
    });
    
    await storageService.addWorkoutToHistory(workoutHistoryItem);

    console.log('✅ Workout successfully saved to history:', workoutHistoryItem.id);
    return workoutHistoryItem;
  } catch (error) {
    console.error('💥 Error saving workout to history:', error);
    throw error; // Re-throw so the calling function can handle it
  }
}

export async function getWorkoutHistory(): Promise<WorkoutHistoryItem[]> {
  try {
    return await storageService.getWorkoutHistory();
  } catch (error) {
    console.error('Error loading workout history:', error);
    return [];
  }
}

export async function getWorkoutById(workoutId: string): Promise<WorkoutHistoryItem | null> {
  try {
    const history = await getWorkoutHistory();
    return history.find(workout => workout.id === workoutId) || null;
  } catch (error) {
    console.error('Error loading workout:', error);
    return null;
  }
}

export async function deleteWorkout(workoutId: string): Promise<boolean> {
  try {
    await storageService.deleteWorkoutFromHistory(workoutId);
    return true;
  } catch (error) {
    console.error('Error deleting workout:', error);
    return false;
  }
}

export async function getWorkoutsByDateRange(startDate: Date, endDate: Date): Promise<WorkoutHistoryItem[]> {
  try {
    const history = await getWorkoutHistory();
    return history.filter(workout => {
      const workoutDate = new Date(workout.date);
      return workoutDate >= startDate && workoutDate <= endDate;
    });
  } catch (error) {
    console.error('Error filtering workouts by date:', error);
    return [];
  }
}
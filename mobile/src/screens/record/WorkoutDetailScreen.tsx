import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { Colors } from '../../constants/colors';
import { RecordStackScreenProps } from '../../navigation/types';
import { Workout, WorkoutExercise, ExerciseSet } from '../../types';
import { workoutService } from '../../services/workout.service';

type WorkoutDetailScreenProps = RecordStackScreenProps<'WorkoutDetail'>;

export default function WorkoutDetailScreen({ navigation, route }: WorkoutDetailScreenProps) {
  const { workoutId } = route.params;
  const [workout, setWorkout] = useState<Workout | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    loadWorkout();
  }, []);

  const loadWorkout = async () => {
    try {
      const workoutData = await workoutService.getWorkoutById(workoutId);
      setWorkout(workoutData);
    } catch (error) {
      console.error('Error loading workout:', error);
      Alert.alert('오류', '운동 데이터를 불러올 수 없습니다.');
      navigation.goBack();
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteWorkout = () => {
    Alert.alert(
      '운동 삭제',
      '정말로 이 운동을 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.',
      [
        {
          text: '취소',
          style: 'cancel',
        },
        {
          text: '삭제',
          style: 'destructive',
          onPress: async () => {
            setIsDeleting(true);
            try {
              await workoutService.deleteWorkout(workoutId);
              navigation.goBack();
            } catch (error) {
              console.error('Error deleting workout:', error);
              Alert.alert('오류', '운동을 삭제할 수 없습니다.');
            } finally {
              setIsDeleting(false);
            }
          },
        },
      ]
    );
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일`;
  };

  const formatTime = (dateString: string): string => {
    const date = new Date(dateString);
    return `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
  };

  const formatDuration = (minutes?: number): string => {
    if (!minutes) return '-';
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    
    if (hours > 0) {
      return `${hours}시간 ${remainingMinutes}분`;
    }
    return `${remainingMinutes}분`;
  };

  const calculateWorkoutStats = (workout: Workout) => {
    const totalSets = workout.exercises.reduce((total, exercise) => total + exercise.sets.length, 0);
    const totalVolume = workout.exercises.reduce((total, exercise) => {
      return total + workoutService.getTotalVolume(exercise.sets);
    }, 0);
    const totalReps = workout.exercises.reduce((total, exercise) => {
      return total + workoutService.getTotalReps(exercise.sets);
    }, 0);
    const maxWeight = workout.exercises.reduce((max, exercise) => {
      const exerciseMax = workoutService.getMaxWeight(exercise.sets);
      return Math.max(max, exerciseMax);
    }, 0);

    return { totalSets, totalVolume, totalReps, maxWeight };
  };

  if (isLoading || !workout) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={styles.loadingText}>운동 상세 정보를 불러오는 중...</Text>
      </View>
    );
  }

  const stats = calculateWorkoutStats(workout);

  return (
    <View style={styles.container}>
      <ScrollView style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.date}>{formatDate(workout.workoutDate)}</Text>
          <View style={styles.timeContainer}>
            <Text style={styles.timeLabel}>시작:</Text>
            <Text style={styles.time}>{formatTime(workout.startTime)}</Text>
            {workout.endTime && (
              <>
                <Text style={styles.timeLabel}>종료:</Text>
                <Text style={styles.time}>{formatTime(workout.endTime)}</Text>
              </>
            )}
          </View>
          {workout.workoutRating && (
            <View style={styles.ratingContainer}>
              <Text style={styles.ratingLabel}>운동 평가:</Text>
              <View style={styles.rating}>
                {[...Array(5)].map((_, index) => (
                  <Text
                    key={index}
                    style={[
                      styles.ratingStar,
                      index < workout.workoutRating! && styles.ratingStarFilled,
                    ]}
                  >
                    ★
                  </Text>
                ))}
              </View>
            </View>
          )}
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{formatDuration(workout.totalDuration)}</Text>
              <Text style={styles.statLabel}>운동 시간</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{workout.exercises.length}</Text>
              <Text style={styles.statLabel}>운동 개수</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{stats.totalSets}</Text>
              <Text style={styles.statLabel}>총 세트</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{stats.totalVolume.toLocaleString()}</Text>
              <Text style={styles.statLabel}>총 볼륨(kg)</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{stats.totalReps}</Text>
              <Text style={styles.statLabel}>총 횟수</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{stats.maxWeight}</Text>
              <Text style={styles.statLabel}>최대 무게(kg)</Text>
            </View>
          </View>
          {workout.totalCalories && (
            <View style={styles.caloriesCard}>
              <Text style={styles.caloriesValue}>{workout.totalCalories}</Text>
              <Text style={styles.caloriesLabel}>소모 칼로리</Text>
            </View>
          )}
        </View>

        <View style={styles.exercisesSection}>
          <Text style={styles.sectionTitle}>운동 내역</Text>
          {workout.exercises.map((exercise, index) => (
            <ExerciseDetailCard key={exercise.workoutExerciseId} exercise={exercise} index={index} />
          ))}
        </View>

        {workout.notes && (
          <View style={styles.notesSection}>
            <Text style={styles.sectionTitle}>운동 메모</Text>
            <View style={styles.notesCard}>
              <Text style={styles.notesText}>{workout.notes}</Text>
            </View>
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.deleteButton, isDeleting && styles.deleteButtonDisabled]}
          onPress={handleDeleteWorkout}
          disabled={isDeleting}
        >
          {isDeleting ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.deleteButtonText}>운동 삭제</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

interface ExerciseDetailCardProps {
  exercise: WorkoutExercise;
  index: number;
}

function ExerciseDetailCard({ exercise, index }: ExerciseDetailCardProps) {
  const stats = {
    totalVolume: workoutService.getTotalVolume(exercise.sets),
    totalReps: workoutService.getTotalReps(exercise.sets),
    maxWeight: workoutService.getMaxWeight(exercise.sets),
    avgWeight: exercise.sets.length > 0 
      ? exercise.sets.reduce((sum, set) => sum + (set.weight || 0), 0) / exercise.sets.length
      : 0,
  };

  return (
    <View style={styles.exerciseCard}>
      <View style={styles.exerciseHeader}>
        <View style={styles.exerciseInfo}>
          <Text style={styles.exerciseNumber}>{index + 1}</Text>
          <View>
            <Text style={styles.exerciseName}>{exercise.exercise.exerciseName}</Text>
            <Text style={styles.exerciseDetails}>
              {exercise.exercise.muscleGroup} • {exercise.exercise.difficulty}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.exerciseStats}>
        <View style={styles.exerciseStatItem}>
          <Text style={styles.exerciseStatValue}>{exercise.sets.length}</Text>
          <Text style={styles.exerciseStatLabel}>세트</Text>
        </View>
        <View style={styles.exerciseStatItem}>
          <Text style={styles.exerciseStatValue}>{stats.totalReps}</Text>
          <Text style={styles.exerciseStatLabel}>총 횟수</Text>
        </View>
        <View style={styles.exerciseStatItem}>
          <Text style={styles.exerciseStatValue}>{stats.totalVolume.toLocaleString()}</Text>
          <Text style={styles.exerciseStatLabel}>볼륨(kg)</Text>
        </View>
        <View style={styles.exerciseStatItem}>
          <Text style={styles.exerciseStatValue}>{stats.maxWeight}</Text>
          <Text style={styles.exerciseStatLabel}>최대(kg)</Text>
        </View>
      </View>

      <View style={styles.setsContainer}>
        <View style={styles.setsHeader}>
          <Text style={styles.setsHeaderText}>세트</Text>
          <Text style={styles.setsHeaderText}>횟수</Text>
          <Text style={styles.setsHeaderText}>무게(kg)</Text>
          <Text style={styles.setsHeaderText}>볼륨</Text>
        </View>
        {exercise.sets.map((set, setIndex) => (
          <View key={set.setId} style={styles.setRow}>
            <Text style={styles.setNumber}>{setIndex + 1}</Text>
            <Text style={styles.setValue}>{set.reps || '-'}</Text>
            <Text style={styles.setValue}>{set.weight || '-'}</Text>
            <Text style={styles.setValue}>
              {set.reps && set.weight ? (set.reps * set.weight).toLocaleString() : '-'}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: Colors.textSecondary,
  },
  content: {
    flex: 1,
  },
  header: {
    padding: 20,
    backgroundColor: Colors.surface,
  },
  date: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 12,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  timeLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  time: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
    marginRight: 16,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  ratingLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  rating: {
    flexDirection: 'row',
  },
  ratingStar: {
    fontSize: 16,
    color: Colors.border,
    marginRight: 2,
  },
  ratingStarFilled: {
    color: Colors.warning,
  },
  statsContainer: {
    padding: 20,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    backgroundColor: Colors.surface,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    flex: 1,
    minWidth: '30%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  caloriesCard: {
    backgroundColor: Colors.success,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
  },
  caloriesValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  caloriesLabel: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  exercisesSection: {
    padding: 20,
    paddingTop: 0,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 16,
  },
  exerciseCard: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  exerciseHeader: {
    marginBottom: 12,
  },
  exerciseInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  exerciseNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.primary,
    color: '#FFFFFF',
    textAlign: 'center',
    textAlignVertical: 'center',
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 12,
  },
  exerciseName: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 2,
  },
  exerciseDetails: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  exerciseStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
    marginBottom: 12,
  },
  exerciseStatItem: {
    alignItems: 'center',
  },
  exerciseStatValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 2,
  },
  exerciseStatLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  setsContainer: {
    gap: 8,
  },
  setsHeader: {
    flexDirection: 'row',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  setsHeaderText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  setRow: {
    flexDirection: 'row',
    paddingVertical: 8,
    backgroundColor: Colors.background,
    borderRadius: 6,
  },
  setNumber: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
    textAlign: 'center',
  },
  setValue: {
    flex: 1,
    fontSize: 14,
    color: Colors.text,
    textAlign: 'center',
  },
  notesSection: {
    padding: 20,
    paddingTop: 0,
  },
  notesCard: {
    backgroundColor: Colors.surface,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: Colors.accent,
  },
  notesText: {
    fontSize: 16,
    color: Colors.text,
    lineHeight: 24,
  },
  footer: {
    padding: 20,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  deleteButton: {
    backgroundColor: Colors.error,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  deleteButtonDisabled: {
    opacity: 0.6,
  },
  deleteButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
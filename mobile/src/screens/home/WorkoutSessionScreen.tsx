import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  Alert,
  PanResponder,
  Animated,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Colors } from '../../constants/colors';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { HomeStackParamList } from '../../navigation/types';
import { useWorkout } from '../../contexts/WorkoutContext';
import DraggableFlatList, { RenderItemParams } from 'react-native-draggable-flatlist';
import { saveWorkoutToHistory } from '../../utils/workoutHistory';

type WorkoutSessionScreenProps = {
  navigation: StackNavigationProp<HomeStackParamList, 'WorkoutSession'>;
  route: RouteProp<HomeStackParamList, 'WorkoutSession'>;
};

const { width } = Dimensions.get('window');

interface ExerciseItem {
  id: string;
  name: string;
  sets: number;
  completedSets: number;
  isCompleted: boolean;
}

export default function WorkoutSessionScreen() {
  const navigation = useNavigation<StackNavigationProp<HomeStackParamList>>();
  const route = useRoute<RouteProp<HomeStackParamList, 'WorkoutSession'>>();
  const workout = useWorkout(); // Use local context for testing
  const { routineId } = route.params;

  const [showExerciseList, setShowExerciseList] = useState(false);

  // Get ordered exercises from workout context
  const exercises = workout.getOrderedExercises();
  const exerciseItems: ExerciseItem[] = exercises ? exercises.map(ex => ({
    id: ex.exerciseId,
    name: ex.exerciseName,
    sets: ex.sets.length,
    completedSets: ex.sets.filter(s => s.completed).length,
    isCompleted: ex.isCompleted,
  })) : [];

  // Calculate workout progress
  const totalExercises = exerciseItems.length;
  const completedExercises = exerciseItems.filter(ex => ex.isCompleted).length;
  const progress = totalExercises > 0 ? completedExercises / totalExercises : 0;

  // Calculate total volume
  const totalVolume = exercises && exercises.length > 0 ? exercises.reduce((total, exercise) => {
    const exerciseVolume = exercise.sets.reduce((setTotal, set) => {
      if (set.completed && set.weight && set.reps) {
        return setTotal + (parseFloat(set.weight) * parseInt(set.reps));
      }
      return setTotal;
    }, 0);
    return total + exerciseVolume;
  }, 0) : 0;

  // Calculate workout duration
  const startTime = workout.state.startTime;
  const [duration, setDuration] = useState(0);

  React.useEffect(() => {
    if (!startTime) return;
    
    const interval = setInterval(() => {
      const now = new Date();
      const diff = Math.floor((now.getTime() - new Date(startTime).getTime()) / 1000);
      setDuration(diff);
    }, 1000);

    return () => clearInterval(interval);
  }, [startTime]);

  const formatDuration = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  const handleExerciseTap = (exerciseId: string, exerciseName: string) => {
    navigation.navigate('ExerciseTrack', {
      exerciseId,
      exerciseName,
      routineId,
    });
  };

  const handleAddExercise = () => {
    setShowExerciseList(true);
    // TODO: Navigate to exercise selection screen
    Alert.alert('운동 추가', '운동 선택 화면으로 이동합니다.');
  };

  const handleRemoveExercise = (exerciseId: string, exerciseName: string) => {
    Alert.alert(
      '운동 삭제',
      `"${exerciseName}"을(를) 루틴에서 삭제하시겠습니까?`,
      [
        { text: '취소', style: 'cancel' },
        {
          text: '삭제',
          style: 'destructive',
          onPress: () => {
            workout.removeExercise(exerciseId);
          },
        },
      ]
    );
  };

  const handleEndWorkout = () => {
    Alert.alert(
      '운동 종료',
      '운동을 종료하시겠습니까?',
      [
        { text: '취소', style: 'cancel' },
        {
          text: '종료',
          onPress: async () => {
            // Save workout to history and get the workout ID
            const workoutData = await saveWorkoutToHistory(workout.state);
            
            // End workout in context
            workout.endWorkout();
            
            // Navigate to workout complete screen with the saved workout ID
            if (workoutData) {
              navigation.navigate('WorkoutComplete', { workoutId: workoutData.id });
            } else {
              // Fallback to home if save failed
              navigation.goBack();
            }
          },
        },
      ]
    );
  };

  const renderExerciseItem = ({ item, drag, isActive }: RenderItemParams<ExerciseItem>) => {
    return (
      <TouchableOpacity
        style={[
          styles.exerciseCard,
          isActive && styles.exerciseCardActive,
          item.isCompleted && styles.exerciseCardCompleted,
        ]}
        onPress={() => handleExerciseTap(item.id, item.name)}
        onLongPress={drag}
        delayLongPress={200}
      >
        <View style={styles.dragHandle}>
          <Icon name="drag-indicator" size={24} color={Colors.textSecondary} />
        </View>

        <View style={styles.exerciseInfo}>
          <Text style={[styles.exerciseName, item.isCompleted && styles.exerciseNameCompleted]}>
            {item.name}
          </Text>
          <View style={styles.exerciseStats}>
            <Text style={styles.exerciseSets}>
              {item.completedSets}/{item.sets} 세트
            </Text>
            {item.isCompleted && (
              <View style={styles.completedBadge}>
                <Icon name="check-circle" size={16} color={Colors.success} />
                <Text style={styles.completedText}>완료</Text>
              </View>
            )}
          </View>
        </View>

        <TouchableOpacity
          style={styles.removeButton}
          onPress={() => handleRemoveExercise(item.id, item.name)}
        >
          <Icon name="close" size={20} color={Colors.error} />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Icon name="arrow-back" size={24} color={Colors.text} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>{workout.state.routineName || '운동 세션'}</Text>
          <Text style={styles.headerSubtitle}>{formatDuration(duration)}</Text>
        </View>
        <TouchableOpacity 
          style={styles.endButton}
          onPress={handleEndWorkout}
        >
          <Text style={styles.endButtonText}>종료</Text>
        </TouchableOpacity>
      </View>

      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <Animated.View 
            style={[
              styles.progressFill,
              { width: `${progress * 100}%` }
            ]} 
          />
        </View>
        <Text style={styles.progressText}>
          {completedExercises}/{totalExercises} 운동 완료
        </Text>
      </View>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Icon name="fitness-center" size={20} color={Colors.primary} />
          <Text style={styles.statValue}>{totalVolume.toLocaleString()}kg</Text>
          <Text style={styles.statLabel}>총 볼륨</Text>
        </View>
        <View style={styles.statItem}>
          <Icon name="repeat" size={20} color={Colors.warning} />
          <Text style={styles.statValue}>
            {exercises && exercises.length > 0 ? exercises.reduce((total, ex) => total + ex.sets.filter(s => s.completed).length, 0) : 0}
          </Text>
          <Text style={styles.statLabel}>완료 세트</Text>
        </View>
        <View style={styles.statItem}>
          <Icon name="schedule" size={20} color={Colors.info} />
          <Text style={styles.statValue}>{formatDuration(duration)}</Text>
          <Text style={styles.statLabel}>운동 시간</Text>
        </View>
      </View>

      {/* Exercise List */}
      <View style={styles.exerciseListContainer}>
        <View style={styles.listHeader}>
          <Text style={styles.listTitle}>운동 목록</Text>
          <TouchableOpacity 
            style={styles.addButton}
            onPress={handleAddExercise}
          >
            <Icon name="add" size={20} color={Colors.primary} />
            <Text style={styles.addButtonText}>운동 추가</Text>
          </TouchableOpacity>
        </View>

        {exerciseItems.length > 0 ? (
          <DraggableFlatList
            data={exerciseItems}
            renderItem={renderExerciseItem}
            keyExtractor={(item) => item.id}
            onDragEnd={({ data }) => {
              const newOrder = data.map(item => item.id);
              workout.reorderExercises(newOrder);
            }}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        ) : (
          <View style={styles.emptyState}>
            <Icon name="fitness-center" size={48} color={Colors.textSecondary} />
            <Text style={styles.emptyStateText}>운동을 추가해주세요</Text>
            <Text style={styles.emptyStateSubtext}>위의 '운동 추가' 버튼을 눌러 시작하세요</Text>
          </View>
        )}
      </View>

      {/* Floating Action Button */}
      <TouchableOpacity 
        style={styles.fab}
        onPress={() => {
          if (exerciseItems.length > 0) {
            const nextExercise = exerciseItems.find(ex => !ex.isCompleted);
            if (nextExercise) {
              handleExerciseTap(nextExercise.id, nextExercise.name);
            } else {
              Alert.alert('완료', '모든 운동을 완료했습니다!');
            }
          }
        }}
      >
        <Icon name="play-arrow" size={28} color="#FFFFFF" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  backButton: {
    padding: 8,
    marginRight: 8,
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
  },
  headerSubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  endButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: Colors.error + '20',
    borderRadius: 16,
  },
  endButtonText: {
    color: Colors.error,
    fontSize: 14,
    fontWeight: '600',
  },
  progressContainer: {
    padding: 20,
    backgroundColor: Colors.surface,
  },
  progressBar: {
    height: 8,
    backgroundColor: Colors.border,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 8,
    textAlign: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
    backgroundColor: Colors.surface,
    marginTop: 8,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
    marginTop: 4,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  exerciseListContainer: {
    flex: 1,
    backgroundColor: Colors.surface,
    marginTop: 8,
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  addButtonText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
  },
  listContent: {
    paddingBottom: 100,
  },
  exerciseCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    marginHorizontal: 16,
    marginVertical: 4,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  exerciseCardActive: {
    elevation: 5,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    borderColor: Colors.primary,
  },
  exerciseCardCompleted: {
    backgroundColor: Colors.success + '10',
    borderColor: Colors.success + '30',
  },
  dragHandle: {
    marginRight: 12,
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 4,
  },
  exerciseNameCompleted: {
    color: Colors.textSecondary,
  },
  exerciseStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  exerciseSets: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  completedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  completedText: {
    fontSize: 12,
    color: Colors.success,
    fontWeight: '500',
  },
  removeButton: {
    padding: 8,
    marginLeft: 8,
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginTop: 16,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: Colors.textLight,
    marginTop: 8,
  },
});
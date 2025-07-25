import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { Colors } from '../../constants/colors';
import { RecordStackScreenProps } from '../../navigation/types';
import { Workout } from '../../types';
import { workoutService } from '../../services/workout.service';

type WorkoutHistoryScreenProps = RecordStackScreenProps<'WorkoutHistory'>;

interface WorkoutSummary {
  workoutId: string;
  workoutDate: string;
  totalDuration?: number;
  totalCalories?: number;
  exerciseCount: number;
  workoutRating?: number;
  mainMuscleGroups: string[];
  totalVolume: number;
  totalSets: number;
}

export default function WorkoutHistoryScreen({ navigation }: WorkoutHistoryScreenProps) {
  const [workouts, setWorkouts] = useState<WorkoutSummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    loadWorkouts();
  }, []);

  const loadWorkouts = async (page = 1, refresh = false) => {
    try {
      if (refresh) {
        setIsRefreshing(true);
      } else if (page === 1) {
        setIsLoading(true);
      } else {
        setIsLoadingMore(true);
      }

      const response = await workoutService.getWorkouts({ page, limit: 10 });
      const workoutSummaries = response.workouts.map(transformWorkoutToSummary);

      if (refresh || page === 1) {
        setWorkouts(workoutSummaries);
      } else {
        setWorkouts(prev => [...prev, ...workoutSummaries]);
      }

      setHasMore(page < response.pagination.totalPages);
      setCurrentPage(page);
    } catch (error) {
      console.error('Error loading workouts:', error);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
      setIsLoadingMore(false);
    }
  };

  const transformWorkoutToSummary = (workout: Workout): WorkoutSummary => {
    const muscleGroups = [...new Set(workout.exercises.map(e => e.exercise.muscleGroup))];
    const totalVolume = workout.exercises.reduce((total, exercise) => {
      return total + workoutService.getTotalVolume(exercise.sets);
    }, 0);
    const totalSets = workout.exercises.reduce((total, exercise) => total + exercise.sets.length, 0);

    return {
      workoutId: workout.workoutId,
      workoutDate: workout.workoutDate,
      totalDuration: workout.totalDuration,
      totalCalories: workout.totalCalories,
      exerciseCount: workout.exercises.length,
      workoutRating: workout.workoutRating,
      mainMuscleGroups: muscleGroups.slice(0, 3), // Show max 3 muscle groups
      totalVolume,
      totalSets,
    };
  };

  const onRefresh = () => {
    loadWorkouts(1, true);
  };

  const loadMore = () => {
    if (!isLoadingMore && hasMore) {
      loadWorkouts(currentPage + 1);
    }
  };

  const handleWorkoutPress = (workoutId: string) => {
    navigation.navigate('WorkoutDetail', { workoutId });
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return '오늘';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return '어제';
    } else {
      return `${date.getMonth() + 1}월 ${date.getDate()}일`;
    }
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

  const renderWorkoutItem = ({ item }: { item: WorkoutSummary }) => (
    <TouchableOpacity
      style={styles.workoutCard}
      onPress={() => handleWorkoutPress(item.workoutId)}
    >
      <View style={styles.cardHeader}>
        <View style={styles.dateContainer}>
          <Text style={styles.workoutDate}>{formatDate(item.workoutDate)}</Text>
          {item.workoutRating && (
            <View style={styles.ratingContainer}>
              {[...Array(5)].map((_, index) => (
                <Text
                  key={index}
                  style={[
                    styles.ratingStar,
                    index < item.workoutRating! && styles.ratingStarFilled,
                  ]}
                >
                  ★
                </Text>
              ))}
            </View>
          )}
        </View>
        <Text style={styles.duration}>{formatDuration(item.totalDuration)}</Text>
      </View>

      <View style={styles.muscleGroups}>
        {item.mainMuscleGroups.map((group, index) => (
          <View key={group} style={styles.muscleGroupTag}>
            <Text style={styles.muscleGroupText}>{group}</Text>
          </View>
        ))}
      </View>

      <View style={styles.cardStats}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{item.exerciseCount}</Text>
          <Text style={styles.statLabel}>운동</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{item.totalSets}</Text>
          <Text style={styles.statLabel}>세트</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{item.totalVolume.toLocaleString()}</Text>
          <Text style={styles.statLabel}>볼륨(kg)</Text>
        </View>
        {item.totalCalories && (
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{item.totalCalories}</Text>
            <Text style={styles.statLabel}>칼로리</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyStateTitle}>운동 기록이 없습니다</Text>
      <Text style={styles.emptyStateSubtitle}>첫 운동을 시작해보세요!</Text>
      <TouchableOpacity
        style={styles.startWorkoutButton}
        onPress={() => navigation.navigate('CreateWorkout', undefined)}
      >
        <Text style={styles.startWorkoutButtonText}>운동 시작하기</Text>
      </TouchableOpacity>
    </View>
  );

  const renderFooter = () => {
    if (!isLoadingMore) return null;
    
    return (
      <View style={styles.loadingMore}>
        <ActivityIndicator color={Colors.primary} />
        <Text style={styles.loadingMoreText}>더 불러오는 중...</Text>
      </View>
    );
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={styles.loadingText}>운동 기록을 불러오는 중...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>운동 기록</Text>
        <Text style={styles.subtitle}>총 {workouts.length}개의 운동</Text>
      </View>

      <FlatList
        data={workouts}
        renderItem={renderWorkoutItem}
        keyExtractor={(item) => item.workoutId}
        contentContainerStyle={[
          styles.listContent,
          workouts.length === 0 && styles.listContentEmpty,
        ]}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={onRefresh}
            colors={[Colors.primary]}
          />
        }
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListEmptyComponent={renderEmptyState}
        ListFooterComponent={renderFooter}
        showsVerticalScrollIndicator={false}
      />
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
  header: {
    padding: 20,
    paddingBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  listContentEmpty: {
    flex: 1,
    justifyContent: 'center',
  },
  workoutCard: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  dateContainer: {
    flex: 1,
  },
  workoutDate: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 4,
  },
  ratingContainer: {
    flexDirection: 'row',
  },
  ratingStar: {
    fontSize: 14,
    color: Colors.border,
    marginRight: 2,
  },
  ratingStarFilled: {
    color: Colors.warning,
  },
  duration: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.primary,
  },
  muscleGroups: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
    gap: 6,
  },
  muscleGroupTag: {
    backgroundColor: Colors.background,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  muscleGroupText: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  cardStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.divider,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 8,
  },
  emptyStateSubtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginBottom: 24,
  },
  startWorkoutButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
  },
  startWorkoutButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  loadingMore: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  loadingMoreText: {
    marginTop: 8,
    fontSize: 14,
    color: Colors.textSecondary,
  },
});
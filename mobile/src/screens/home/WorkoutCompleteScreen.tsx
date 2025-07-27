import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Colors } from '../../constants/colors';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { HomeStackParamList } from '../../navigation/types';
import { getWorkoutById, WorkoutHistoryItem } from '../../utils/workoutHistory';
import LottieView from 'lottie-react-native';

type WorkoutCompleteScreenProps = {
  navigation: StackNavigationProp<HomeStackParamList, 'WorkoutComplete'>;
  route: RouteProp<HomeStackParamList, 'WorkoutComplete'>;
};

export default function WorkoutCompleteScreen() {
  const navigation = useNavigation<StackNavigationProp<HomeStackParamList>>();
  const route = useRoute<RouteProp<HomeStackParamList, 'WorkoutComplete'>>();
  const { workoutId } = route.params;
  
  const [workout, setWorkout] = useState<WorkoutHistoryItem | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadWorkoutData();
  }, [workoutId]);

  const loadWorkoutData = async () => {
    try {
      const workoutData = await getWorkoutById(workoutId);
      setWorkout(workoutData);
    } catch (error) {
      console.error('Error loading workout data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatDuration = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}시간 ${minutes}분`;
    }
    return `${minutes}분 ${secs}초`;
  };

  const handleGoHome = () => {
    navigation.navigate('HomeScreen');
  };

  const handleViewHistory = () => {
    // Navigate to Record tab first, then to WorkoutHistory screen
    navigation.getParent()?.navigate('기록', {
      screen: 'WorkoutHistory'
    });
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={styles.loadingText}>운동 정보를 불러오는 중...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!workout) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Icon name="error-outline" size={64} color={Colors.error} />
          <Text style={styles.errorText}>운동 정보를 찾을 수 없습니다</Text>
          <TouchableOpacity style={styles.homeButton} onPress={handleGoHome}>
            <Text style={styles.homeButtonText}>홈으로 돌아가기</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Success Animation */}
        <View style={styles.successContainer}>
          <View style={styles.checkCircle}>
            <Icon name="check" size={64} color="#FFFFFF" />
          </View>
          <Text style={styles.congratsText}>축하합니다!</Text>
          <Text style={styles.completeText}>운동을 완료했습니다</Text>
        </View>

        {/* Workout Summary */}
        <View style={styles.summaryCard}>
          <Text style={styles.routineName}>{workout.routineName}</Text>
          <Text style={styles.dateText}>
            {new Date(workout.date).toLocaleDateString('ko-KR', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              weekday: 'long',
            })}
          </Text>

          {/* Stats Grid */}
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Icon name="timer" size={28} color={Colors.primary} />
              <Text style={styles.statValue}>{formatDuration(workout.duration)}</Text>
              <Text style={styles.statLabel}>운동 시간</Text>
            </View>
            
            <View style={styles.statItem}>
              <Icon name="fitness-center" size={28} color={Colors.warning} />
              <Text style={styles.statValue}>{workout.totalVolume.toLocaleString()}kg</Text>
              <Text style={styles.statLabel}>총 볼륨</Text>
            </View>
            
            <View style={styles.statItem}>
              <Icon name="format-list-numbered" size={28} color={Colors.success} />
              <Text style={styles.statValue}>{workout.totalSets}</Text>
              <Text style={styles.statLabel}>완료 세트</Text>
            </View>
          </View>
        </View>

        {/* Exercise Summary */}
        <View style={styles.exercisesSection}>
          <Text style={styles.sectionTitle}>운동 요약</Text>
          {workout.exercises.map((exercise, index) => (
            <View key={index} style={styles.exerciseCard}>
              <View style={styles.exerciseHeader}>
                <Text style={styles.exerciseName}>{exercise.exerciseName}</Text>
                <Text style={styles.exerciseVolume}>
                  {exercise.totalVolume.toLocaleString()}kg
                </Text>
              </View>
              <View style={styles.setsContainer}>
                {exercise.sets.map((set, setIndex) => (
                  <View key={setIndex} style={styles.setChip}>
                    <Text style={styles.setChipText}>
                      {set.weight}kg × {set.reps}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </View>

        {/* Motivational Message */}
        <View style={styles.motivationCard}>
          <Icon name="local-fire-department" size={32} color={Colors.warning} />
          <Text style={styles.motivationText}>
            오늘도 한 걸음 더 성장했습니다!
          </Text>
          <Text style={styles.motivationSubtext}>
            꾸준함이 최고의 운동법입니다
          </Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity 
            style={[styles.actionButton, styles.primaryButton]}
            onPress={handleGoHome}
          >
            <Icon name="home" size={24} color="#FFFFFF" />
            <Text style={styles.primaryButtonText}>홈으로</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.actionButton, styles.secondaryButton]}
            onPress={handleViewHistory}
          >
            <Icon name="history" size={24} color={Colors.primary} />
            <Text style={styles.secondaryButtonText}>운동 기록</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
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
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: Colors.textSecondary,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 18,
    color: Colors.textSecondary,
    marginTop: 16,
    marginBottom: 24,
  },
  successContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  checkCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.success,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  congratsText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 8,
  },
  completeText: {
    fontSize: 18,
    color: Colors.textSecondary,
  },
  summaryCard: {
    backgroundColor: Colors.surface,
    marginHorizontal: 20,
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
  },
  routineName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 8,
  },
  dateText: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginBottom: 24,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
    marginTop: 8,
  },
  statLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  exercisesSection: {
    marginTop: 24,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 16,
  },
  exerciseCard: {
    backgroundColor: Colors.surface,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  exerciseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  exerciseName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
  },
  exerciseVolume: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  setsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  setChip: {
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  setChipText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '500',
  },
  motivationCard: {
    backgroundColor: Colors.warning + '20',
    marginHorizontal: 20,
    marginTop: 24,
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
  },
  motivationText: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
    marginTop: 12,
    textAlign: 'center',
  },
  motivationSubtext: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginTop: 8,
    textAlign: 'center',
  },
  actionButtons: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: 32,
    gap: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  primaryButton: {
    backgroundColor: Colors.primary,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  secondaryButton: {
    backgroundColor: Colors.surface,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  homeButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  homeButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
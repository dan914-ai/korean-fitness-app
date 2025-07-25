import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Colors } from '../../constants/colors';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { HomeStackParamList } from '../../navigation/types';
import MuscleVisualization from '../../components/exercise/MuscleVisualization';

type RoutineDetailScreenProps = {
  navigation: StackNavigationProp<HomeStackParamList, 'RoutineDetail'>;
  route: RouteProp<HomeStackParamList, 'RoutineDetail'>;
};

const { width } = Dimensions.get('window');

interface Exercise {
  id: string;
  name: string;
  targetMuscles: string[];
  sets: number;
  reps: string;
  weight?: string;
  restTime: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export default function RoutineDetailScreen() {
  const navigation = useNavigation<StackNavigationProp<HomeStackParamList>>();
  const route = useRoute<RouteProp<HomeStackParamList, 'RoutineDetail'>>();
  const { routineId, routineName } = route.params;

  // Mock data - replace with actual data fetching
  const routineData = {
    id: routineId,
    name: routineName,
    description: '상체 근력 향상을 위한 종합적인 운동 루틴입니다.',
    targetMuscles: ['가슴', '어깨', '등', '이두', '삼두'],
    duration: '45-60분',
    difficulty: 'intermediate' as const,
    exercises: [
      {
        id: '1',
        name: '벤치프레스',
        targetMuscles: ['가슴', '어깨'],
        sets: 4,
        reps: '8-12',
        weight: '60kg',
        restTime: '2-3분',
        difficulty: 'intermediate' as const,
      },
      {
        id: '2',
        name: '인클라인 덤벨 프레스',
        targetMuscles: ['가슴', '어깨'],
        sets: 3,
        reps: '10-15',
        weight: '20kg',
        restTime: '90초',
        difficulty: 'intermediate' as const,
      },
      {
        id: '3',
        name: '풀업',
        targetMuscles: ['등', '이두'],
        sets: 3,
        reps: '5-10',
        restTime: '2분',
        difficulty: 'advanced' as const,
      },
      {
        id: '4',
        name: '바벨 로우',
        targetMuscles: ['등'],
        sets: 4,
        reps: '8-12',
        weight: '45kg',
        restTime: '2분',
        difficulty: 'intermediate' as const,
      },
      {
        id: '5',
        name: '숄더프레스',
        targetMuscles: ['어깨'],
        sets: 3,
        reps: '10-15',
        weight: '15kg',
        restTime: '90초',
        difficulty: 'beginner' as const,
      },
    ] as Exercise[],
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return Colors.success;
      case 'intermediate': return Colors.warning;
      case 'advanced': return Colors.error;
      default: return Colors.textSecondary;
    }
  };

  const getDifficultyText = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return '초급';
      case 'intermediate': return '중급';
      case 'advanced': return '고급';
      default: return '중급';
    }
  };

  const handleExerciseTap = (exercise: Exercise) => {
    navigation.navigate('ExerciseTrack', {
      exerciseId: exercise.id,
      exerciseName: exercise.name,
      routineId: routineId,
    });
  };

  const handleStartWorkout = () => {
    // Navigate to first exercise or workout active screen
    if (routineData.exercises.length > 0) {
      navigation.navigate('ExerciseTrack', {
        exerciseId: routineData.exercises[0].id,
        exerciseName: routineData.exercises[0].name,
        routineId: routineId,
      });
    }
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
          <Text style={styles.headerTitle}>{routineData.name}</Text>
          <Text style={styles.headerSubtitle}>{routineData.exercises.length}개 운동</Text>
        </View>
        <TouchableOpacity style={styles.menuButton}>
          <Icon name="more-vert" size={24} color={Colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Routine Info */}
        <View style={styles.routineInfo}>
          <View style={styles.routineStats}>
            <View style={styles.statItem}>
              <Icon name="schedule" size={20} color={Colors.textSecondary} />
              <Text style={styles.statText}>{routineData.duration}</Text>
            </View>
            <View style={styles.statItem}>
              <Icon name="trending-up" size={20} color={getDifficultyColor(routineData.difficulty)} />
              <Text style={[styles.statText, { color: getDifficultyColor(routineData.difficulty) }]}>
                {getDifficultyText(routineData.difficulty)}
              </Text>
            </View>
          </View>
          <Text style={styles.routineDescription}>{routineData.description}</Text>
        </View>

        {/* Muscle Anatomy */}
        <View style={styles.anatomySection}>
          <Text style={styles.sectionTitle}>주요 운동 부위</Text>
          <MuscleVisualization 
            targetMuscles={routineData.targetMuscles}
            showLabels={true}
          />
        </View>

        {/* Exercise List */}
        <View style={styles.exerciseSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>운동 목록</Text>
            <TouchableOpacity style={styles.addExerciseButton}>
              <Icon name="add" size={20} color={Colors.primary} />
              <Text style={styles.addExerciseText}>운동 추가</Text>
            </TouchableOpacity>
          </View>

          {routineData.exercises.map((exercise, index) => (
            <TouchableOpacity 
              key={exercise.id} 
              style={styles.exerciseCard}
              onPress={() => handleExerciseTap(exercise)}
            >
              <View style={styles.exerciseNumber}>
                <Text style={styles.exerciseNumberText}>{index + 1}</Text>
              </View>
              
              <View style={styles.exerciseInfo}>
                <View style={styles.exerciseHeader}>
                  <Text style={styles.exerciseName}>{exercise.name}</Text>
                  <View style={[styles.difficultyBadge, { backgroundColor: getDifficultyColor(exercise.difficulty) + '20' }]}>
                    <Text style={[styles.difficultyText, { color: getDifficultyColor(exercise.difficulty) }]}>
                      {getDifficultyText(exercise.difficulty)}
                    </Text>
                  </View>
                </View>
                
                <View style={styles.exerciseDetails}>
                  <View style={styles.exerciseDetailItem}>
                    <Icon name="fitness-center" size={16} color={Colors.textSecondary} />
                    <Text style={styles.exerciseDetailText}>{exercise.sets}세트</Text>
                  </View>
                  <View style={styles.exerciseDetailItem}>
                    <Icon name="repeat" size={16} color={Colors.textSecondary} />
                    <Text style={styles.exerciseDetailText}>{exercise.reps}회</Text>
                  </View>
                  {exercise.weight && (
                    <View style={styles.exerciseDetailItem}>
                      <Icon name="line-weight" size={16} color={Colors.textSecondary} />
                      <Text style={styles.exerciseDetailText}>{exercise.weight}</Text>
                    </View>
                  )}
                  <View style={styles.exerciseDetailItem}>
                    <Icon name="schedule" size={16} color={Colors.textSecondary} />
                    <Text style={styles.exerciseDetailText}>{exercise.restTime}</Text>
                  </View>
                </View>

                <View style={styles.targetMuscles}>
                  {exercise.targetMuscles.map((muscle, muscleIndex) => (
                    <View key={muscleIndex} style={styles.muscleTag}>
                      <Text style={styles.muscleTagText}>{muscle}</Text>
                    </View>
                  ))}
                </View>
              </View>

              <TouchableOpacity style={styles.exerciseMenuButton}>
                <Icon name="more-vert" size={20} color={Colors.textSecondary} />
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Bottom Action Buttons */}
      <View style={styles.bottomActions}>
        <TouchableOpacity 
          style={styles.startButton}
          onPress={handleStartWorkout}
        >
          <Icon name="play-arrow" size={24} color="#FFFFFF" />
          <Text style={styles.startButtonText}>운동 시작</Text>
        </TouchableOpacity>
      </View>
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
  menuButton: {
    padding: 8,
    marginLeft: 8,
  },
  routineInfo: {
    padding: 20,
    backgroundColor: Colors.surface,
    marginBottom: 8,
  },
  routineStats: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 12,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statText: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  routineDescription: {
    fontSize: 16,
    color: Colors.text,
    lineHeight: 24,
  },
  anatomySection: {
    backgroundColor: Colors.surface,
    padding: 20,
    marginBottom: 8,
  },
  exerciseSection: {
    backgroundColor: Colors.surface,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  addExerciseButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  addExerciseText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
  },
  exerciseCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
    backgroundColor: Colors.background,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  exerciseNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  exerciseNumberText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  exerciseName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
    flex: 1,
  },
  difficultyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  difficultyText: {
    fontSize: 12,
    fontWeight: '600',
  },
  exerciseDetails: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 8,
  },
  exerciseDetailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  exerciseDetailText: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  targetMuscles: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  muscleTag: {
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  muscleTagText: {
    fontSize: 12,
    color: Colors.primary,
    fontWeight: '500',
  },
  exerciseMenuButton: {
    padding: 4,
    marginLeft: 8,
  },
  bottomActions: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.surface,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  startButton: {
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
    elevation: 3,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  startButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
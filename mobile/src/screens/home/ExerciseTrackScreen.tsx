import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  TextInput,
  Alert,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Colors } from '../../constants/colors';
import { useNavigation, useRoute, RouteProp, useFocusEffect } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { HomeStackParamList } from '../../navigation/types';
import MuscleVisualization from '../../components/exercise/MuscleVisualization';
import { useWorkout, WorkoutSet, SetType } from '../../contexts/WorkoutContext';
import ExerciseSwapModal from '../../components/workout/ExerciseSwapModal';
import { mockRoutines } from '../../data/mockRoutines';
import { saveWorkoutToHistory } from '../../utils/workoutHistory';
import storageService from '../../services/storage.service';

type ExerciseTrackScreenProps = {
  navigation: StackNavigationProp<HomeStackParamList, 'ExerciseTrack'>;
  route: RouteProp<HomeStackParamList, 'ExerciseTrack'>;
};

const { width, height } = Dimensions.get('window');

interface PreviousSession {
  date: string;
  sets: { weight: string; reps: string }[];
  maxWeight: string;
  totalVolume: string;
}

export default function ExerciseTrackScreen() {
  const navigation = useNavigation<StackNavigationProp<HomeStackParamList>>();
  const route = useRoute<RouteProp<HomeStackParamList, 'ExerciseTrack'>>();
  const { exerciseId, exerciseName, routineId } = route.params;
  const scrollViewRef = useRef<ScrollView>(null);
  const workout = useWorkout();
  
  // State for exercise data
  const [exerciseData, setExerciseData] = useState<any>(null);
  const [isLoadingExercise, setIsLoadingExercise] = useState(true);
  
  // Load exercise data
  useEffect(() => {
    const loadExerciseData = async () => {
      try {
        setIsLoadingExercise(true);
        
        // First check if it's from a mock routine
        const mockRoutine = mockRoutines[routineId];
        if (mockRoutine) {
          const exercise = mockRoutine.exercises.find(ex => ex.id === exerciseId);
          if (exercise) {
            setExerciseData({
              id: exercise.id,
              name: exercise.name,
              description: `${exercise.targetMuscles.join(', ')} 근육을 강화하는 운동입니다.`,
              targetMuscles: exercise.targetMuscles,
              secondaryMuscles: [],
              instructions: [
                '운동 준비 자세를 취합니다',
                '정확한 자세로 천천히 수행합니다',
                '호흡을 그가하를 통해 조절합니다',
                '마지막 반복까지 완전히 수행합니다',
              ],
              tips: [
                '워밍업 세트로 시작하세요',
                '무게는 점진적으로 늘려가세요',
                '폼이 무너지면 무게를 줄이세요',
              ],
              defaultSets: exercise.sets,
              defaultReps: exercise.reps,
              defaultWeight: exercise.weight,
              defaultRestTime: exercise.restTime,
              difficulty: exercise.difficulty,
            });
            setIsLoadingExercise(false);
            return;
          }
        }
        
        // Check user routines
        const userRoutines = await storageService.getUserRoutines();
        const userRoutine = userRoutines[routineId];
        if (userRoutine) {
          if (userRoutine) {
            const exercise = userRoutine.exercises.find((ex: any) => ex.id === exerciseId);
            if (exercise) {
              setExerciseData({
                id: exercise.id,
                name: exercise.name,
                description: `${exercise.targetMuscles.join(', ')} 근육을 강화하는 운동입니다.`,
                targetMuscles: exercise.targetMuscles,
                secondaryMuscles: [],
                instructions: [
                  '운동 준비 자세를 취합니다',
                  '정확한 자세로 천천히 수행합니다',
                  '호흡을 그가하를 통해 조절합니다',
                  '마지막 반복까지 완전히 수행합니다',
                ],
                tips: [
                  '워밍업 세트로 시작하세요',
                  '무게는 점진적으로 늘려가세요',
                  '폼이 무너지면 무게를 줄이세요',
                ],
                defaultSets: exercise.sets || 3,
                defaultReps: exercise.reps || '8-12',
                defaultWeight: exercise.weight || '',
                defaultRestTime: exercise.restTime || '90초',
                difficulty: exercise.difficulty || 'intermediate',
              });
              setIsLoadingExercise(false);
              return;
            }
          }
        }
        
        // Fallback to basic data
        setExerciseData({
          id: exerciseId,
          name: exerciseName,
          description: '운동 정보를 불러올 수 없습니다.',
          targetMuscles: [],
          secondaryMuscles: [],
          instructions: [],
          tips: [],
          defaultSets: 3,
          defaultReps: '8-12',
          defaultWeight: '',
          defaultRestTime: '90초',
          difficulty: 'intermediate',
        });
      } catch (error) {
        console.error('Error loading exercise data:', error);
      } finally {
        setIsLoadingExercise(false);
      }
    };
    
    loadExerciseData();
  }, [exerciseId, exerciseName, routineId]);

  // Mock previous session data - in real app, fetch from workout history
  const [previousSession, setPreviousSession] = useState<PreviousSession | null>(null);

  const [currentExercise] = useState(1);
  const totalExercises = 5; // Mock total from routine
  const [showExtendedInfo, setShowExtendedInfo] = useState(false);
  
  // Default sets structure based on exercise data
  const getDefaultSets = (): WorkoutSet[] => {
    if (!exerciseData) {
      return [
        { id: '1', weight: '', reps: '12', completed: false, type: 'Normal' },
        { id: '2', weight: '', reps: '10', completed: false, type: 'Normal' },
        { id: '3', weight: '', reps: '8', completed: false, type: 'Normal' },
      ];
    }
    
    const defaultSetsCount = exerciseData.defaultSets || 3;
    const defaultReps = exerciseData.defaultReps || '8-12';
    const defaultWeight = exerciseData.defaultWeight || '';
    
    // Extract first number from reps range (e.g., '8-12' -> '12')
    const repsNumber = defaultReps.split('-')[1] || defaultReps.split('-')[0] || '10';
    
    return Array.from({ length: defaultSetsCount }, (_, index) => ({
      id: (index + 1).toString(),
      weight: defaultWeight.replace('kg', ''),
      reps: repsNumber,
      completed: false,
      type: index === 0 ? 'Warmup' as SetType : 'Normal' as SetType,
    }));
  };
  
  const [sets, setSets] = useState<WorkoutSet[]>(getDefaultSets());
  
  const [isExerciseComplete, setIsExerciseComplete] = useState(false);
  
  // Get exercise order from workout context
  const exerciseOrder = workout.state.exerciseOrder;
  const currentExerciseIndex = exerciseOrder.indexOf(exerciseId);
  const hasNextExercise = currentExerciseIndex >= 0 && currentExerciseIndex < exerciseOrder.length - 1;
  const hasPreviousExercise = currentExerciseIndex > 0;

  const [restTimer, setRestTimer] = useState<number | null>(null);
  const [isResting, setIsResting] = useState(false);
  const [showSwapModal, setShowSwapModal] = useState(false);
  const [showRestComplete, setShowRestComplete] = useState(false);
  const [selectedSetType, setSelectedSetType] = useState<{ setId: string; show: boolean }>({ setId: '', show: false });

  // Initialize exercise in workout context after exercise data loads
  useEffect(() => {
    if (!exerciseData || isLoadingExercise) return;
    
    workout.setCurrentExercise(exerciseId);
    
    // Load saved sets if they exist, otherwise initialize with defaults
    const savedExerciseData = workout.getExerciseData(exerciseId);
    if (savedExerciseData) {
      setSets(savedExerciseData.sets);
      setIsExerciseComplete(savedExerciseData.isCompleted);
    } else {
      const defaultSets = getDefaultSets();
      workout.initializeExercise(exerciseId, exerciseName, defaultSets);
      setSets(defaultSets);
    }
  }, [exerciseId, exerciseName, exerciseData, isLoadingExercise]);

  // Save sets whenever they change
  useEffect(() => {
    workout.updateExerciseSets(exerciseId, sets);
  }, [sets, exerciseId]);

  const updateSet = (setId: string, field: 'weight' | 'reps', value: string) => {
    setSets(prevSets => 
      prevSets.map(set => 
        set.id === setId ? { ...set, [field]: value } : set
      )
    );
  };

  const toggleSetComplete = (setId: string) => {
    setSets(prevSets => 
      prevSets.map(set => 
        set.id === setId ? { ...set, completed: !set.completed } : set
      )
    );
    
    if (!isResting) {
      startRestTimer();
    }
  };

  const startRestTimer = () => {
    setIsResting(true);
    setRestTimer(120); // 2 minutes in seconds
    
    const timer = setInterval(() => {
      setRestTimer(prev => {
        if (prev && prev <= 1) {
          clearInterval(timer);
          setIsResting(false);
          // Show rest complete message
          setShowRestComplete(true);
          setTimeout(() => setShowRestComplete(false), 3000);
          return null;
        }
        return prev ? prev - 1 : null;
      });
    }, 1000);
  };

  const addSet = () => {
    const newSetId = (sets.length + 1).toString();
    const lastSet = sets[sets.length - 1];
    setSets(prev => [...prev, {
      id: newSetId,
      weight: lastSet?.weight || '0',
      reps: lastSet?.reps || '0',
      completed: false,
      type: 'Normal',
    }]);
  };

  const removeSet = (setId: string) => {
    if (sets.length > 1) {
      setSets(prev => prev.filter(set => set.id !== setId));
    }
  };

  const fillAllSets = () => {
    const lastCompletedSet = sets.find(set => set.completed && set.weight && set.reps);
    if (!lastCompletedSet) {
      // Show error message visually
      if (Platform.OS === 'web') {
        console.log('먼저 한 세트를 완료해주세요.');
      } else {
        Alert.alert('알림', '먼저 한 세트를 완료해주세요.');
      }
      return;
    }

    const handleFillSets = () => {
      workout.fillAllSets(exerciseId, lastCompletedSet.weight, lastCompletedSet.reps);
      // Update local state immediately
      const filledSets = sets.map(set => ({
        ...set,
        weight: lastCompletedSet.weight,
        reps: lastCompletedSet.reps,
        completed: true,
      }));
      setSets(filledSets);
    };

    if (Platform.OS === 'web') {
      // For web, directly fill sets
      handleFillSets();
    } else {
      Alert.alert(
        '모든 세트 채우기',
        `모든 세트를 ${lastCompletedSet.weight}kg × ${lastCompletedSet.reps}회로 채우시겠습니까?`,
        [
          { text: '취소', style: 'cancel' },
          { text: '확인', onPress: handleFillSets },
        ]
      );
    }
  };

  const finishEntireWorkout = () => {
    const handleFinishAll = () => {
      // Mark all exercises as completed
      exerciseOrder.forEach(exerciseId => {
        workout.completeExercise(exerciseId);
      });
      workout.endWorkout();
      navigation.navigate('RoutineDetail', { routineId, routineName: workout.state.routineName || exerciseName });
    };

    if (Platform.OS === 'web') {
      // For web, directly finish
      handleFinishAll();
    } else {
      Alert.alert(
        '전체 운동 완료',
        '모든 운동을 완료하고 운동을 끝내시겠습니까?',
        [
          { text: '취소', style: 'cancel' },
          { text: '완료', onPress: handleFinishAll },
        ]
      );
    }
  };

  const updateSetType = (setId: string, type: SetType) => {
    setSets(prevSets => 
      prevSets.map(set => 
        set.id === setId ? { ...set, type } : set
      )
    );
  };

  const finishExercise = () => {
    const handleFinish = () => {
      // Mark exercise as completed in context
      workout.completeExercise(exerciseId);
      setIsExerciseComplete(true);
      
      if (hasNextExercise) {
        goToNextExercise();
      } else {
        finishWorkout();
      }
    };

    if (Platform.OS === 'web') {
      // For web, directly finish
      handleFinish();
    } else {
      Alert.alert(
        '운동 완료',
        '이 운동을 완료하시겠습니까?',
        [
          { text: '취소', style: 'cancel' },
          { text: '완료', onPress: handleFinish },
        ]
      );
    }
  };

  const goToNextExercise = () => {
    if (hasNextExercise) {
      const nextExerciseId = exerciseOrder[currentExerciseIndex + 1];
      const nextExerciseData = workout.getExerciseData(nextExerciseId);
      if (nextExerciseData) {
        navigation.push('ExerciseTrack', {
          exerciseId: nextExerciseId,
          exerciseName: nextExerciseData.exerciseName,
          routineId,
        });
      }
    }
  };

  const goToPreviousExercise = () => {
    if (hasPreviousExercise) {
      const previousExerciseId = exerciseOrder[currentExerciseIndex - 1];
      const previousExerciseData = workout.getExerciseData(previousExerciseId);
      if (previousExerciseData) {
        navigation.push('ExerciseTrack', {
          exerciseId: previousExerciseId,
          exerciseName: previousExerciseData.exerciseName,
          routineId,
        });
      }
    }
  };

  const finishWorkout = async () => {
    const handleFinishWorkout = async () => {
      // Save workout to history and get the workout ID
      const workoutData = await saveWorkoutToHistory(workout.state);
      
      // End workout in context
      workout.endWorkout();
      
      // Navigate to workout complete screen with the saved workout ID
      if (workoutData) {
        navigation.navigate('WorkoutComplete', { workoutId: workoutData.id });
      } else {
        // Fallback to routine detail if save failed
        navigation.navigate('RoutineDetail', { routineId, routineName: exerciseName });
      }
    };

    if (Platform.OS === 'web') {
      // For web, directly finish
      handleFinishWorkout();
    } else {
      Alert.alert(
        '운동 완료',
        '모든 운동이 완료되었습니다! 운동을 마치시겠습니까?',
        [
          { text: '계속하기', style: 'cancel' },
          { text: '완료', onPress: handleFinishWorkout },
        ]
      );
    }
  };

  const getSetTypeColor = (type: SetType) => {
    switch (type) {
      case 'Warmup': return Colors.warning;
      case 'Drop': return Colors.info;
      case 'Failure': return Colors.error;
      default: return Colors.primary;
    }
  };

  const getSetTypeLabel = (type: SetType) => {
    switch (type) {
      case 'Warmup': return '웜업';
      case 'Drop': return '드롭';
      case 'Failure': return '한계';
      default: return '일반';
    }
  };

  const handleNext = () => {
    if (hasNextExercise) {
      goToNextExercise();
    } else {
      finishWorkout();
    }
  };

  const handlePrevious = () => {
    // Navigate to previous exercise or go back
    navigation.goBack();
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const renderProgressDots = () => {
    return (
      <View style={styles.progressContainer}>
        {Array.from({ length: totalExercises }, (_, index) => (
          <View
            key={index}
            style={[
              styles.progressDot,
              index + 1 === currentExercise && styles.progressDotActive,
              index + 1 < currentExercise && styles.progressDotCompleted,
            ]}
          />
        ))}
      </View>
    );
  };

  // Show loading state while exercise data is loading
  if (isLoadingExercise || !exerciseData) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>운동 정보를 불러오는 중...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Rest Complete Message */}
      {showRestComplete && (
        <View style={styles.restCompleteBanner}>
          <Icon name="check-circle" size={24} color="#FFFFFF" />
          <Text style={styles.restCompleteText}>휴식 완료! 다음 세트를 시작하세요!</Text>
        </View>
      )}
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Icon name="close" size={24} color={Colors.text} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>{exerciseName}</Text>
          <Text style={styles.headerSubtitle}>{currentExercise}/{totalExercises}</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity 
            style={styles.swapButton}
            onPress={() => setShowSwapModal(true)}
          >
            <Icon name="swap-horiz" size={24} color={Colors.text} />
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.listButton}
            onPress={() => navigation.navigate('WorkoutSession', { routineId })}
          >
            <Icon name="list" size={24} color={Colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.helpButton}>
            <Icon name="help-outline" size={24} color={Colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Progress Dots */}
      {renderProgressDots()}

      <ScrollView 
        ref={scrollViewRef}
        showsVerticalScrollIndicator={false}
        onScroll={(event) => {
          const scrollY = event.nativeEvent.contentOffset.y;
          setShowExtendedInfo(scrollY > 200);
        }}
        scrollEventThrottle={16}
      >
        {/* Sets Table */}
        <View style={styles.setsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>세트</Text>
            {isResting && restTimer && (
              <View style={styles.restTimer}>
                <Icon name="timer" size={16} color={Colors.warning} />
                <Text style={styles.restTimerText}>{formatTime(restTimer)}</Text>
              </View>
            )}
          </View>

          {/* Table Header */}
          <View style={styles.tableHeader}>
            <Text style={styles.tableHeaderText}>세트</Text>
            <Text style={styles.tableHeaderText}>타입</Text>
            <Text style={styles.tableHeaderText}>이전</Text>
            <Text style={styles.tableHeaderText}>중량(kg)</Text>
            <Text style={styles.tableHeaderText}>횟수</Text>
            <Text style={styles.tableHeaderText}>완료</Text>
          </View>

          {/* Sets */}
          {sets.map((set, index) => {
            const previousSet = previousSession?.sets?.[index];
            return (
              <View key={set.id} style={styles.setRow}>
                <Text style={styles.setNumber}>{index + 1}</Text>
                
                {/* Set Type Selector */}
                <TouchableOpacity 
                  style={[styles.setTypeButton, { backgroundColor: getSetTypeColor(set.type) }]}
                  onPress={() => {
                    if (Platform.OS === 'web') {
                      // For web, cycle through types
                      const types: SetType[] = ['Normal', 'Warmup', 'Drop', 'Failure'];
                      const currentIndex = types.indexOf(set.type);
                      const nextIndex = (currentIndex + 1) % types.length;
                      updateSetType(set.id, types[nextIndex]);
                    } else {
                      Alert.alert(
                        '세트 타입 선택',
                        '세트 타입을 선택하세요',
                        [
                          { text: '일반', onPress: () => updateSetType(set.id, 'Normal') },
                          { text: '웜업', onPress: () => updateSetType(set.id, 'Warmup') },
                          { text: '드롭', onPress: () => updateSetType(set.id, 'Drop') },
                          { text: '한계', onPress: () => updateSetType(set.id, 'Failure') },
                          { text: '취소', style: 'cancel' },
                        ]
                      );
                    }
                  }}
                >
                  <Text style={styles.setTypeText}>{getSetTypeLabel(set.type)}</Text>
                </TouchableOpacity>
                
                <View style={styles.previousData}>
                  {previousSet ? (
                    <Text style={styles.previousText}>
                      {previousSet.weight}kg × {previousSet.reps}
                    </Text>
                  ) : (
                    <Text style={styles.previousText}>-</Text>
                  )}
                </View>

                <TextInput
                  style={[styles.input, set.completed && styles.inputCompleted]}
                  value={set.weight}
                  onChangeText={(value) => updateSet(set.id, 'weight', value)}
                  keyboardType="numeric"
                  placeholder="0"
                  editable={!set.completed}
                />

                <TextInput
                  style={[styles.input, set.completed && styles.inputCompleted]}
                  value={set.reps}
                  onChangeText={(value) => updateSet(set.id, 'reps', value)}
                  keyboardType="numeric"
                  placeholder="0"
                  editable={!set.completed}
                />

                <TouchableOpacity
                  style={[styles.checkbox, set.completed && styles.checkboxCompleted]}
                  onPress={() => toggleSetComplete(set.id)}
                >
                  {set.completed && <Icon name="check" size={16} color="#FFFFFF" />}
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.removeSetButton}
                  onPress={() => removeSet(set.id)}
                >
                  <Icon name="remove" size={16} color={Colors.error} />
                </TouchableOpacity>
              </View>
            );
          })}

          <View style={styles.setActionsContainer}>
            <TouchableOpacity style={styles.addSetButton} onPress={addSet}>
              <Icon name="add" size={20} color={Colors.primary} />
              <Text style={styles.addSetText}>세트추가</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.fillSetsButton} onPress={fillAllSets}>
              <Icon name="content-copy" size={20} color={Colors.warning} />
              <Text style={styles.fillSetsText}>세트채우기</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Extended Exercise Info */}
        {showExtendedInfo && (
          <View style={styles.extendedInfo}>
            {/* Muscle Anatomy */}
            <View style={styles.anatomySection}>
              <Text style={styles.sectionTitle}>운동 부위</Text>
              <MuscleVisualization 
                targetMuscles={exerciseData.targetMuscles}
                secondaryMuscles={exerciseData.secondaryMuscles}
                showLabels={true}
              />
            </View>

            {/* Exercise Instructions */}
            <View style={styles.instructionsSection}>
              <Text style={styles.sectionTitle}>운동 방법</Text>
              {exerciseData.instructions.map((instruction, index) => (
                <View key={index} style={styles.instructionItem}>
                  <View style={styles.instructionNumber}>
                    <Text style={styles.instructionNumberText}>{index + 1}</Text>
                  </View>
                  <Text style={styles.instructionText}>{instruction}</Text>
                </View>
              ))}
            </View>

            {/* YouTube Video Placeholder */}
            <View style={styles.videoSection}>
              <Text style={styles.sectionTitle}>운동 영상</Text>
              <View style={styles.videoPlaceholder}>
                <Icon name="play-circle-outline" size={48} color={Colors.primary} />
                <Text style={styles.videoText}>운동 영상 보기</Text>
              </View>
            </View>

            {/* Tips */}
            <View style={styles.tipsSection}>
              <Text style={styles.sectionTitle}>운동 팁</Text>
              {exerciseData.tips.map((tip, index) => (
                <View key={index} style={styles.tipItem}>
                  <Icon name="lightbulb-outline" size={16} color={Colors.warning} />
                  <Text style={styles.tipText}>{tip}</Text>
                </View>
              ))}
            </View>

            {/* Previous Session Comparison */}
            <View style={styles.comparisonSection}>
              <Text style={styles.sectionTitle}>이전 세션 비교</Text>
              <View style={styles.comparisonCard}>
                <View style={styles.comparisonHeader}>
                  <Text style={styles.comparisonDate}>{previousSession.date}</Text>
                  <View style={styles.comparisonStats}>
                    <Text style={styles.comparisonStat}>최대 중량: {previousSession.maxWeight}</Text>
                    <Text style={styles.comparisonStat}>총 볼륨: {previousSession.totalVolume}</Text>
                  </View>
                </View>
              </View>
            </View>

            <View style={{ height: 100 }} />
          </View>
        )}
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNavigation}>
        <TouchableOpacity 
          style={[styles.navButton, !hasPreviousExercise && styles.navButtonDisabled]}
          onPress={goToPreviousExercise}
          disabled={!hasPreviousExercise}
        >
          <Icon name="chevron-left" size={24} color={hasPreviousExercise ? Colors.text : Colors.textLight} />
          <Text style={[styles.navButtonText, !hasPreviousExercise && styles.navButtonTextDisabled]}>이전 운동</Text>
        </TouchableOpacity>

        <View style={styles.navCenter}>
          <Text style={styles.navCenterText}>
            {sets.filter(s => s.completed).length}/{sets.length} 세트 완료
          </Text>
          <View style={styles.centerButtonsContainer}>
            <TouchableOpacity 
              style={styles.finishButton}
              onPress={finishExercise}
            >
              <Text style={styles.finishButtonText}>운동 완료</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.finishAllButton}
              onPress={finishEntireWorkout}
            >
              <Text style={styles.finishAllButtonText}>전체 완료</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity 
          style={[styles.navButton, !hasNextExercise && styles.navButtonDisabled]}
          onPress={goToNextExercise}
          disabled={!hasNextExercise}
        >
          <Text style={[styles.navButtonText, !hasNextExercise && styles.navButtonTextDisabled]}>
            {hasNextExercise ? '다음 운동' : '완료'}
          </Text>
          <Icon name="chevron-right" size={24} color={hasNextExercise ? Colors.text : Colors.textLight} />
        </TouchableOpacity>
      </View>

      {/* Exercise Swap Modal */}
      <ExerciseSwapModal
        visible={showSwapModal}
        currentExercise={{
          id: exerciseId,
          name: exerciseName,
          targetMuscles: exerciseData.targetMuscles,
        }}
        onClose={() => setShowSwapModal(false)}
        onSwap={(newExercise) => {
          // Navigate to the new exercise
          navigation.replace('ExerciseTrack', {
            exerciseId: newExercise.id,
            exerciseName: newExercise.name,
            routineId,
          });
        }}
      />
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
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  swapButton: {
    padding: 8,
  },
  listButton: {
    padding: 8,
  },
  helpButton: {
    padding: 8,
    marginLeft: 8,
  },
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 16,
    gap: 8,
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.border,
  },
  progressDotActive: {
    backgroundColor: Colors.primary,
    width: 24,
    borderRadius: 12,
  },
  progressDotCompleted: {
    backgroundColor: Colors.success,
  },
  setsSection: {
    backgroundColor: Colors.surface,
    margin: 16,
    padding: 20,
    borderRadius: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
  },
  restTimer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.warning + '20',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },
  restTimerText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.warning,
  },
  tableHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 2,
    borderBottomColor: Colors.border,
    marginBottom: 8,
  },
  tableHeaderText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.textSecondary,
    textAlign: 'center',
    flex: 1,
  },
  setRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    minHeight: 48,
  },
  setNumber: {
    flex: 0.5,
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
    textAlign: 'center',
  },
  previousData: {
    flex: 1,
    alignItems: 'center',
  },
  previousText: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  input: {
    flex: 0.8,
    height: 40,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    textAlign: 'center',
    fontSize: 16,
    backgroundColor: Colors.background,
    marginHorizontal: 4,
  },
  inputCompleted: {
    backgroundColor: Colors.success + '20',
    borderColor: Colors.success,
  },
  checkbox: {
    flex: 0.5,
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 8,
  },
  checkboxCompleted: {
    backgroundColor: Colors.success,
    borderColor: Colors.success,
  },
  removeSetButton: {
    padding: 8,
  },
  addSetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    marginTop: 8,
    borderWidth: 1,
    borderColor: Colors.primary,
    borderStyle: 'dashed',
    borderRadius: 8,
    gap: 4,
  },
  addSetText: {
    color: Colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  extendedInfo: {
    paddingTop: 20,
  },
  anatomySection: {
    backgroundColor: Colors.surface,
    margin: 16,
    padding: 20,
    borderRadius: 16,
  },
  instructionsSection: {
    backgroundColor: Colors.surface,
    margin: 16,
    padding: 20,
    borderRadius: 16,
  },
  instructionItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  instructionNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  instructionNumberText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  instructionText: {
    flex: 1,
    fontSize: 16,
    color: Colors.text,
    lineHeight: 24,
  },
  videoSection: {
    backgroundColor: Colors.surface,
    margin: 16,
    padding: 20,
    borderRadius: 16,
  },
  videoPlaceholder: {
    height: 120,
    backgroundColor: Colors.background,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 12,
  },
  videoText: {
    fontSize: 16,
    color: Colors.primary,
    fontWeight: '600',
  },
  tipsSection: {
    backgroundColor: Colors.surface,
    margin: 16,
    padding: 20,
    borderRadius: 16,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
    gap: 8,
  },
  tipText: {
    flex: 1,
    fontSize: 14,
    color: Colors.text,
    lineHeight: 20,
  },
  comparisonSection: {
    backgroundColor: Colors.surface,
    margin: 16,
    padding: 20,
    borderRadius: 16,
  },
  comparisonCard: {
    backgroundColor: Colors.background,
    padding: 16,
    borderRadius: 12,
    marginTop: 12,
  },
  comparisonHeader: {
    marginBottom: 12,
  },
  comparisonDate: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 8,
  },
  comparisonStats: {
    flexDirection: 'row',
    gap: 16,
  },
  comparisonStat: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  bottomNavigation: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 4,
  },
  navButtonText: {
    fontSize: 16,
    color: Colors.text,
    fontWeight: '600',
  },
  navCenter: {
    flex: 1,
    alignItems: 'center',
  },
  navCenterText: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  setTypeButton: {
    flex: 0.8,
    paddingVertical: 8,
    paddingHorizontal: 8,
    borderRadius: 8,
    marginHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  setTypeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  finishButton: {
    backgroundColor: Colors.success,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    marginTop: 4,
  },
  finishButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  navButtonDisabled: {
    opacity: 0.5,
  },
  navButtonTextDisabled: {
    color: Colors.textLight,
  },
  setActionsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  fillSetsButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: Colors.warning,
    borderStyle: 'dashed',
    borderRadius: 8,
    gap: 4,
  },
  fillSetsText: {
    color: Colors.warning,
    fontSize: 16,
    fontWeight: '600',
  },
  centerButtonsContainer: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
  finishAllButton: {
    backgroundColor: Colors.error,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  finishAllButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  restCompleteBanner: {
    position: 'absolute',
    top: 100,
    left: 20,
    right: 20,
    backgroundColor: Colors.success,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 8,
    zIndex: 1000,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  restCompleteText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: Colors.textSecondary,
  },
});
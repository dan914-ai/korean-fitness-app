import React, { useState, useRef } from 'react';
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
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Colors } from '../../constants/colors';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { HomeStackParamList } from '../../navigation/types';
import MuscleVisualization from '../../components/exercise/MuscleVisualization';

type ExerciseTrackScreenProps = {
  navigation: StackNavigationProp<HomeStackParamList, 'ExerciseTrack'>;
  route: RouteProp<HomeStackParamList, 'ExerciseTrack'>;
};

const { width, height } = Dimensions.get('window');

interface WorkoutSet {
  id: string;
  weight: string;
  reps: string;
  completed: boolean;
  restTime?: number;
}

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

  // Mock data - replace with actual data fetching
  const exerciseData = {
    id: exerciseId,
    name: exerciseName,
    description: '가슴과 어깨 근육을 강화하는 대표적인 상체 운동입니다.',
    targetMuscles: ['가슴', '어깨', '삼두'],
    secondaryMuscles: ['복근'],
    instructions: [
      '벤치에 등을 대고 눕습니다',
      '바벨을 어깨 너비보다 약간 넓게 잡습니다',
      '가슴까지 천천히 내립니다',
      '힘차게 밀어 올립니다',
    ],
    videoId: 'dQw4w9WgXcQ', // YouTube video ID
    tips: [
      '어깨 날개를 아래로 모아주세요',
      '발은 바닥에 단단히 고정하세요',
      '호흡은 내릴 때 마시고 밀 때 내쉬세요',
    ],
  };

  const previousSession: PreviousSession = {
    date: '2024-12-20',
    sets: [
      { weight: '60', reps: '12' },
      { weight: '60', reps: '10' },
      { weight: '60', reps: '8' },
      { weight: '55', reps: '10' },
    ],
    maxWeight: '60kg',
    totalVolume: '2,280kg',
  };

  const [currentExercise] = useState(1);
  const totalExercises = 5; // Mock total from routine
  const [showExtendedInfo, setShowExtendedInfo] = useState(false);
  const [sets, setSets] = useState<WorkoutSet[]>([
    { id: '1', weight: '60', reps: '12', completed: false },
    { id: '2', weight: '60', reps: '10', completed: false },
    { id: '3', weight: '60', reps: '8', completed: false },
    { id: '4', weight: '55', reps: '10', completed: false },
  ]);

  const [restTimer, setRestTimer] = useState<number | null>(null);
  const [isResting, setIsResting] = useState(false);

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
          Alert.alert('휴식 완료', '다음 세트를 시작하세요!');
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
    }]);
  };

  const removeSet = (setId: string) => {
    if (sets.length > 1) {
      setSets(prev => prev.filter(set => set.id !== setId));
    }
  };

  const handleNext = () => {
    // Navigate to next exercise or complete workout
    navigation.goBack(); // For now, go back to routine detail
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

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Icon name="close" size={24} color={Colors.text} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>{exerciseData.name}</Text>
          <Text style={styles.headerSubtitle}>{currentExercise}/{totalExercises}</Text>
        </View>
        <TouchableOpacity style={styles.helpButton}>
          <Icon name="help-outline" size={24} color={Colors.text} />
        </TouchableOpacity>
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
            <Text style={styles.tableHeaderText}>이전</Text>
            <Text style={styles.tableHeaderText}>중량(kg)</Text>
            <Text style={styles.tableHeaderText}>횟수</Text>
            <Text style={styles.tableHeaderText}>완료</Text>
          </View>

          {/* Sets */}
          {sets.map((set, index) => {
            const previousSet = previousSession.sets[index];
            return (
              <View key={set.id} style={styles.setRow}>
                <Text style={styles.setNumber}>{index + 1}</Text>
                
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

          <TouchableOpacity style={styles.addSetButton} onPress={addSet}>
            <Icon name="add" size={20} color={Colors.primary} />
            <Text style={styles.addSetText}>세트 추가</Text>
          </TouchableOpacity>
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
          style={styles.navButton}
          onPress={handlePrevious}
        >
          <Icon name="chevron-left" size={24} color={Colors.text} />
          <Text style={styles.navButtonText}>이전</Text>
        </TouchableOpacity>

        <View style={styles.navCenter}>
          <Text style={styles.navCenterText}>
            {sets.filter(s => s.completed).length}/{sets.length} 세트 완료
          </Text>
        </View>

        <TouchableOpacity 
          style={styles.navButton}
          onPress={handleNext}
        >
          <Text style={styles.navButtonText}>다음</Text>
          <Icon name="chevron-right" size={24} color={Colors.text} />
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
});
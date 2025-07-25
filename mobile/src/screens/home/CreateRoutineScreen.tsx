import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Colors } from '../../constants/colors';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { HomeStackParamList } from '../../navigation/types';

type CreateRoutineScreenProps = {
  navigation: StackNavigationProp<HomeStackParamList, 'CreateRoutine'>;
};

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

const availableExercises: Exercise[] = [
  {
    id: '1',
    name: '벤치프레스',
    targetMuscles: ['가슴', '어깨'],
    sets: 3,
    reps: '8-12',
    restTime: '2-3분',
    difficulty: 'intermediate',
  },
  {
    id: '2',
    name: '스쿼트',
    targetMuscles: ['허벅지', '엉덩이'],
    sets: 3,
    reps: '10-15',
    restTime: '2-3분',
    difficulty: 'beginner',
  },
  {
    id: '3',
    name: '데드리프트',
    targetMuscles: ['등', '허벅지', '엉덩이'],
    sets: 3,
    reps: '5-8',
    restTime: '3-4분',
    difficulty: 'advanced',
  },
  {
    id: '4',
    name: '풀업',
    targetMuscles: ['등', '이두'],
    sets: 3,
    reps: '5-10',
    restTime: '2분',
    difficulty: 'advanced',
  },
  {
    id: '5',
    name: '숄더프레스',
    targetMuscles: ['어깨'],
    sets: 3,
    reps: '10-15',
    restTime: '90초',
    difficulty: 'beginner',
  },
  {
    id: '6',
    name: '바벨 로우',
    targetMuscles: ['등'],
    sets: 3,
    reps: '8-12',
    restTime: '2분',
    difficulty: 'intermediate',
  },
];

export default function CreateRoutineScreen() {
  const navigation = useNavigation<StackNavigationProp<HomeStackParamList>>();
  const [routineName, setRoutineName] = useState('');
  const [routineDescription, setRoutineDescription] = useState('');
  const [selectedExercises, setSelectedExercises] = useState<Exercise[]>([]);
  const [showExerciseList, setShowExerciseList] = useState(false);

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

  const handleAddExercise = (exercise: Exercise) => {
    if (!selectedExercises.find(e => e.id === exercise.id)) {
      setSelectedExercises([...selectedExercises, exercise]);
    }
    setShowExerciseList(false);
  };

  const handleRemoveExercise = (exerciseId: string) => {
    setSelectedExercises(selectedExercises.filter(e => e.id !== exerciseId));
  };

  const handleSaveRoutine = () => {
    if (!routineName.trim()) {
      Alert.alert('오류', '루틴 이름을 입력해주세요.');
      return;
    }

    if (selectedExercises.length === 0) {
      Alert.alert('오류', '최소 1개의 운동을 선택해주세요.');
      return;
    }

    // Here you would typically save the routine to your backend/database
    // For now, we'll just show a success message and navigate back
    Alert.alert(
      '성공',
      '루틴이 저장되었습니다!',
      [
        { 
          text: '확인', 
          onPress: () => navigation.goBack()
        }
      ]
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
        <Text style={styles.headerTitle}>새 루틴 만들기</Text>
        <TouchableOpacity 
          style={styles.saveButton}
          onPress={handleSaveRoutine}
        >
          <Text style={styles.saveButtonText}>저장</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Routine Basic Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>기본 정보</Text>
          
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>루틴 이름 *</Text>
            <TextInput
              style={styles.textInput}
              value={routineName}
              onChangeText={setRoutineName}
              placeholder="예: 상체 루틴, 하체 집중 운동"
              placeholderTextColor={Colors.textSecondary}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>설명</Text>
            <TextInput
              style={[styles.textInput, styles.multilineInput]}
              value={routineDescription}
              onChangeText={setRoutineDescription}
              placeholder="루틴에 대한 설명을 입력하세요 (선택사항)"
              placeholderTextColor={Colors.textSecondary}
              multiline
              numberOfLines={3}
            />
          </View>
        </View>

        {/* Selected Exercises */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>운동 목록 ({selectedExercises.length})</Text>
            <TouchableOpacity 
              style={styles.addExerciseButton}
              onPress={() => setShowExerciseList(true)}
            >
              <Icon name="add" size={20} color={Colors.primary} />
              <Text style={styles.addExerciseText}>운동 추가</Text>
            </TouchableOpacity>
          </View>

          {selectedExercises.length === 0 ? (
            <View style={styles.emptyExerciseList}>
              <Icon name="fitness-center" size={48} color={Colors.textSecondary} />
              <Text style={styles.emptyExerciseText}>선택된 운동이 없습니다</Text>
              <Text style={styles.emptyExerciseSubtext}>운동 추가 버튼을 눌러 운동을 선택하세요</Text>
            </View>
          ) : (
            selectedExercises.map((exercise, index) => (
              <View key={exercise.id} style={styles.exerciseCard}>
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

                <TouchableOpacity 
                  style={styles.removeButton}
                  onPress={() => handleRemoveExercise(exercise.id)}
                >
                  <Icon name="close" size={20} color={Colors.error} />
                </TouchableOpacity>
              </View>
            ))
          )}
        </View>

        {/* Exercise Selection Modal */}
        {showExerciseList && (
          <View style={styles.modal}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>운동 선택</Text>
                <TouchableOpacity 
                  style={styles.modalCloseButton}
                  onPress={() => setShowExerciseList(false)}
                >
                  <Icon name="close" size={24} color={Colors.text} />
                </TouchableOpacity>
              </View>

              <ScrollView style={styles.exerciseList}>
                {availableExercises.map((exercise) => {
                  const isSelected = selectedExercises.find(e => e.id === exercise.id);
                  return (
                    <TouchableOpacity
                      key={exercise.id}
                      style={[styles.exerciseListItem, isSelected && styles.exerciseListItemSelected]}
                      onPress={() => handleAddExercise(exercise)}
                      disabled={!!isSelected}
                    >
                      <View style={styles.exerciseListInfo}>
                        <Text style={[styles.exerciseListName, isSelected && styles.exerciseListNameSelected]}>
                          {exercise.name}
                        </Text>
                        <View style={styles.exerciseListDetails}>
                          <Text style={styles.exerciseListDetailText}>
                            {exercise.targetMuscles.join(', ')}
                          </Text>
                          <View style={[styles.difficultyBadge, { backgroundColor: getDifficultyColor(exercise.difficulty) + '20' }]}>
                            <Text style={[styles.difficultyText, { color: getDifficultyColor(exercise.difficulty) }]}>
                              {getDifficultyText(exercise.difficulty)}
                            </Text>
                          </View>
                        </View>
                      </View>
                      {isSelected ? (
                        <Icon name="check-circle" size={24} color={Colors.success} />
                      ) : (
                        <Icon name="add-circle-outline" size={24} color={Colors.primary} />
                      )}
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </View>
          </View>
        )}

        <View style={{ height: 100 }} />
      </ScrollView>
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
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
    flex: 1,
    textAlign: 'center',
  },
  saveButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: Colors.primary,
    borderRadius: 8,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  section: {
    backgroundColor: Colors.surface,
    marginTop: 8,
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
  inputContainer: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 8,
  },
  textInput: {
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: Colors.text,
  },
  multilineInput: {
    height: 80,
    textAlignVertical: 'top',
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
  emptyExerciseList: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptyExerciseText: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginTop: 12,
  },
  emptyExerciseSubtext: {
    fontSize: 14,
    color: Colors.textLight,
    marginTop: 4,
    textAlign: 'center',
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
  removeButton: {
    padding: 4,
    marginLeft: 8,
  },
  modal: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  modalContent: {
    backgroundColor: Colors.surface,
    width: '90%',
    maxHeight: '80%',
    borderRadius: 16,
    overflow: 'hidden',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
  },
  modalCloseButton: {
    padding: 4,
  },
  exerciseList: {
    padding: 20,
  },
  exerciseListItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: Colors.background,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  exerciseListItemSelected: {
    backgroundColor: Colors.primaryLight,
    borderColor: Colors.primary,
  },
  exerciseListInfo: {
    flex: 1,
  },
  exerciseListName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 4,
  },
  exerciseListNameSelected: {
    color: Colors.primary,
  },
  exerciseListDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  exerciseListDetailText: {
    fontSize: 14,
    color: Colors.textSecondary,
    flex: 1,
  },
});
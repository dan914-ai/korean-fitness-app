import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Colors } from '../../constants/colors';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { HomeStackParamList } from '../../navigation/types';

type RoutineManagementScreenProps = {
  navigation: StackNavigationProp<HomeStackParamList, 'RoutineManagement'>;
};

interface Routine {
  id: string;
  name: string;
  description: string;
  exerciseCount: number;
  lastUsed: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: string;
  isFavorite: boolean;
}

// Mock data - replace with actual data fetching
const mockRoutines: Routine[] = [
  {
    id: 'routine-1',
    name: '상체 루틴',
    description: '가슴, 어깨, 등 운동으로 구성된 상체 집중 루틴',
    exerciseCount: 5,
    lastUsed: '2일 전',
    difficulty: 'intermediate',
    duration: '45-60분',
    isFavorite: true,
  },
  {
    id: 'routine-2',
    name: '하체 루틴',
    description: '허벅지와 엉덩이 강화를 위한 하체 운동',
    exerciseCount: 4,
    lastUsed: '4일 전',
    difficulty: 'beginner',
    duration: '40-50분',
    isFavorite: false,
  },
  {
    id: 'routine-3',
    name: '전신 루틴',
    description: '전신 근육을 골고루 발달시키는 종합 운동',
    exerciseCount: 8,
    lastUsed: '1주일 전',
    difficulty: 'advanced',
    duration: '60-75분',
    isFavorite: true,
  },
  {
    id: 'routine-4',
    name: '홈 트레이닝',
    description: '집에서 할 수 있는 맨몸 운동 루틴',
    exerciseCount: 6,
    lastUsed: '3일 전',
    difficulty: 'beginner',
    duration: '30-40분',
    isFavorite: false,
  },
];

export default function RoutineManagementScreen() {
  const navigation = useNavigation<StackNavigationProp<HomeStackParamList>>();
  const [routines, setRoutines] = useState<Routine[]>(mockRoutines);
  const [sortBy, setSortBy] = useState<'name' | 'lastUsed' | 'difficulty'>('lastUsed');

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

  const handleToggleFavorite = (routineId: string) => {
    setRoutines(routines.map(routine => 
      routine.id === routineId 
        ? { ...routine, isFavorite: !routine.isFavorite }
        : routine
    ));
  };

  const handleDeleteRoutine = (routineId: string, routineName: string) => {
    Alert.alert(
      '루틴 삭제',
      `"${routineName}" 루틴을 삭제하시겠습니까?`,
      [
        { text: '취소', style: 'cancel' },
        { 
          text: '삭제', 
          style: 'destructive',
          onPress: () => {
            setRoutines(routines.filter(routine => routine.id !== routineId));
          }
        }
      ]
    );
  };

  const handleEditRoutine = (routineId: string) => {
    // Navigate to edit screen (would be implemented similar to CreateRoutine)
    Alert.alert('알림', '루틴 편집 기능은 곧 추가됩니다.');
  };

  const handleDuplicateRoutine = (routine: Routine) => {
    const newRoutine: Routine = {
      ...routine,
      id: `routine-${Date.now()}`,
      name: `${routine.name} (복사본)`,
      lastUsed: '방금',
      isFavorite: false,
    };
    setRoutines([newRoutine, ...routines]);
    Alert.alert('성공', '루틴이 복사되었습니다.');
  };

  const sortedRoutines = [...routines].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'difficulty':
        const difficultyOrder = { 'beginner': 0, 'intermediate': 1, 'advanced': 2 };
        return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
      case 'lastUsed':
      default:
        // For simplicity, just sort favorites first, then by name
        if (a.isFavorite && !b.isFavorite) return -1;
        if (!a.isFavorite && b.isFavorite) return 1;
        return a.name.localeCompare(b.name);
    }
  });

  const showRoutineOptions = (routine: Routine) => {
    Alert.alert(
      routine.name,
      '어떤 작업을 하시겠습니까?',
      [
        { text: '취소', style: 'cancel' },
        { 
          text: '상세보기', 
          onPress: () => navigation.navigate('RoutineDetail', { 
            routineId: routine.id, 
            routineName: routine.name 
          })
        },
        { text: '편집', onPress: () => handleEditRoutine(routine.id) },
        { text: '복사', onPress: () => handleDuplicateRoutine(routine) },
        { 
          text: '삭제', 
          style: 'destructive',
          onPress: () => handleDeleteRoutine(routine.id, routine.name)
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
        <Text style={styles.headerTitle}>루틴 관리</Text>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => navigation.navigate('CreateRoutine')}
        >
          <Icon name="add" size={24} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Sort Options */}
      <View style={styles.sortContainer}>
        <Text style={styles.sortLabel}>정렬:</Text>
        <TouchableOpacity 
          style={[styles.sortButton, sortBy === 'lastUsed' && styles.sortButtonActive]}
          onPress={() => setSortBy('lastUsed')}
        >
          <Text style={[styles.sortButtonText, sortBy === 'lastUsed' && styles.sortButtonTextActive]}>
            최근 사용순
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.sortButton, sortBy === 'name' && styles.sortButtonActive]}
          onPress={() => setSortBy('name')}
        >
          <Text style={[styles.sortButtonText, sortBy === 'name' && styles.sortButtonTextActive]}>
            이름순
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.sortButton, sortBy === 'difficulty' && styles.sortButtonActive]}
          onPress={() => setSortBy('difficulty')}
        >
          <Text style={[styles.sortButtonText, sortBy === 'difficulty' && styles.sortButtonTextActive]}>
            난이도순
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Statistics */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{routines.length}</Text>
            <Text style={styles.statLabel}>총 루틴</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{routines.filter(r => r.isFavorite).length}</Text>
            <Text style={styles.statLabel}>즐겨찾기</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>
              {Math.round(routines.reduce((sum, r) => sum + r.exerciseCount, 0) / routines.length)}
            </Text>
            <Text style={styles.statLabel}>평균 운동수</Text>
          </View>
        </View>

        {/* Routine List */}
        <View style={styles.routineList}>
          {sortedRoutines.map((routine) => (
            <TouchableOpacity 
              key={routine.id} 
              style={styles.routineCard}
              onPress={() => navigation.navigate('RoutineDetail', { 
                routineId: routine.id, 
                routineName: routine.name 
              })}
            >
              <View style={styles.routineCardHeader}>
                <View style={styles.routineInfo}>
                  <View style={styles.routineNameRow}>
                    <Text style={styles.routineName}>{routine.name}</Text>
                    {routine.isFavorite && (
                      <Icon name="star" size={20} color={Colors.warning} />
                    )}
                  </View>
                  <Text style={styles.routineDescription} numberOfLines={2}>
                    {routine.description}
                  </Text>
                </View>
                <TouchableOpacity 
                  style={styles.menuButton}
                  onPress={() => showRoutineOptions(routine)}
                >
                  <Icon name="more-vert" size={24} color={Colors.textSecondary} />
                </TouchableOpacity>
              </View>

              <View style={styles.routineStats}>
                <View style={styles.routineStatItem}>
                  <Icon name="fitness-center" size={16} color={Colors.textSecondary} />
                  <Text style={styles.routineStatText}>{routine.exerciseCount}개 운동</Text>
                </View>
                <View style={styles.routineStatItem}>
                  <Icon name="schedule" size={16} color={Colors.textSecondary} />
                  <Text style={styles.routineStatText}>{routine.duration}</Text>
                </View>
                <View style={styles.routineStatItem}>
                  <View style={[styles.difficultyBadge, { backgroundColor: getDifficultyColor(routine.difficulty) + '20' }]}>
                    <Text style={[styles.difficultyText, { color: getDifficultyColor(routine.difficulty) }]}>
                      {getDifficultyText(routine.difficulty)}
                    </Text>
                  </View>
                </View>
              </View>

              <View style={styles.routineActions}>
                <Text style={styles.lastUsedText}>마지막 사용: {routine.lastUsed}</Text>
                <View style={styles.actionButtons}>
                  <TouchableOpacity 
                    style={styles.favoriteButton}
                    onPress={() => handleToggleFavorite(routine.id)}
                  >
                    <Icon 
                      name={routine.isFavorite ? "star" : "star-border"} 
                      size={20} 
                      color={routine.isFavorite ? Colors.warning : Colors.textSecondary} 
                    />
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={styles.startButton}
                    onPress={() => navigation.navigate('RoutineDetail', { 
                      routineId: routine.id, 
                      routineName: routine.name 
                    })}
                  >
                    <Icon name="play-arrow" size={16} color="#FFFFFF" />
                    <Text style={styles.startButtonText}>시작</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableOpacity>
          ))}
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
  addButton: {
    padding: 8,
  },
  sortContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  sortLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginRight: 12,
  },
  sortButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    backgroundColor: Colors.background,
  },
  sortButtonActive: {
    backgroundColor: Colors.primary,
  },
  sortButtonText: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  sortButtonTextActive: {
    color: '#FFFFFF',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  routineList: {
    paddingHorizontal: 20,
  },
  routineCard: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  routineCardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  routineInfo: {
    flex: 1,
  },
  routineNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  routineName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
  },
  routineDescription: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  menuButton: {
    padding: 4,
  },
  routineStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 12,
  },
  routineStatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  routineStatText: {
    fontSize: 14,
    color: Colors.textSecondary,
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
  routineActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  lastUsedText: {
    fontSize: 12,
    color: Colors.textLight,
  },
  actionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  favoriteButton: {
    padding: 8,
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 4,
  },
  startButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});
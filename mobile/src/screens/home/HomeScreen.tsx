import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Image, Dimensions } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Colors } from '../../constants/colors';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { CompositeNavigationProp } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { MainTabParamList, HomeStackParamList } from '../../navigation/types';
import { Routine, mockRoutines } from '../../data/mockRoutines';
import storageService from '../../services/storage.service';
import { useLoading } from '../../components/common/LoadingIndicator';
import { HomeScreenSkeleton } from '../../components/common/SkeletonLoaders';
import { LOADING_IDS } from '../../services/loading.service';

const { width } = Dimensions.get('window');

type NavigationProp = CompositeNavigationProp<
  StackNavigationProp<HomeStackParamList>,
  BottomTabNavigationProp<MainTabParamList>
>;

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProp>();
  const [currentDate, setCurrentDate] = useState('');
  const [userTier, setUserTier] = useState('브론즈');
  const [userRoutines, setUserRoutines] = useState<Routine[]>([]);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const { isLoadingId, withLoading } = useLoading();
  const [weeklyProgress, setWeeklyProgress] = useState([
    { day: '월', completed: true },
    { day: '화', completed: true },
    { day: '수', completed: false },
    { day: '목', completed: false },
    { day: '금', completed: false },
    { day: '토', completed: false },
    { day: '일', completed: false },
  ]);

  useEffect(() => {
    const date = new Date();
    const koreanDate = `${date.getMonth() + 1}월 ${date.getDate()}일`;
    setCurrentDate(koreanDate);
  }, []);

  // Load user routines when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      loadUserRoutines();
    }, [])
  );

  const loadUserRoutines = async () => {
    try {
      await withLoading(
        async () => {
          const userRoutinesData = await storageService.getUserRoutines();
          
          // Simulate network delay for demo purposes
          await new Promise(resolve => setTimeout(resolve, 1000));
          
          // Combine mock routines with user routines
          const allRoutines = [
            ...Object.values(mockRoutines),
            ...Object.values(userRoutinesData),
          ] as Routine[];
          
          setUserRoutines(allRoutines);
          setIsInitialLoading(false);
        },
        {
          id: LOADING_IDS.LOAD_ROUTINES,
          message: '루틴을 불러오는 중...',
          type: 'skeleton'
        }
      );
    } catch (error) {
      console.error('Error loading routines:', error);
      setIsInitialLoading(false);
    }
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case '브론즈': return Colors.bronze;
      case '실버': return Colors.silver;
      case '골드': return Colors.gold;
      case '플래티넘': return Colors.platinum;
      case '다이아몬드': return Colors.diamond;
      case '챌린저': return Colors.challenger;
      default: return Colors.bronze;
    }
  };

  // Show skeleton loader during initial load
  if (isInitialLoading || isLoadingId(LOADING_IDS.LOAD_ROUTINES)) {
    return (
      <SafeAreaView style={styles.container}>
        <HomeScreenSkeleton />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.greeting}>안녕하세요! 💪</Text>
            <Text style={styles.date}>{currentDate}</Text>
          </View>
          <TouchableOpacity 
            style={styles.notificationButton}
            onPress={() => navigation.navigate('소셜' as any, { screen: 'Notifications' })}
          >
            <Icon name="notifications" size={24} color={Colors.text} />
            <View style={styles.notificationBadge} />
          </TouchableOpacity>
        </View>

        {/* User Tier Card */}
        <View style={[styles.tierCard, { borderColor: getTierColor(userTier) }]}>
          <View style={styles.tierInfo}>
            <Text style={styles.tierLabel}>현재 등급</Text>
            <Text style={[styles.tierName, { color: getTierColor(userTier) }]}>{userTier}</Text>
            <Text style={styles.tierPoints}>1,250 포인트</Text>
          </View>
          <View style={styles.tierProgress}>
            <Text style={styles.tierProgressText}>다음 등급까지 750 포인트</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '62%', backgroundColor: getTierColor(userTier) }]} />
            </View>
          </View>
        </View>

        {/* My Routine Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>내 루틴</Text>
            <View style={styles.routineHeaderActions}>
              <TouchableOpacity onPress={() => navigation.navigate('RoutineManagement')}>
                <Text style={styles.seeAllText}>관리</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.addRoutineButton}
                onPress={() => navigation.navigate('CreateRoutine')}
              >
                <Icon name="add" size={20} color={Colors.primary} />
                <Text style={styles.addRoutineText}>루틴 추가</Text>
              </TouchableOpacity>
            </View>
          </View>
          
          {/* Saved Routines */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {userRoutines.map((routine) => (
              <TouchableOpacity 
                key={routine.id}
                style={styles.routineCard}
                onPress={() => navigation.navigate('RoutineDetail', { routineId: routine.id, routineName: routine.name })}
              >
                <View style={styles.routineIcon}>
                  <Icon name="fitness-center" size={24} color={Colors.primary} />
                </View>
                <Text style={styles.routineTitle}>{routine.name}</Text>
                <Text style={styles.routineExercises}>
                  {routine.exercises.length > 0 
                    ? `${routine.exercises[0].name} 외 ${routine.exercises.length - 1}개`
                    : '운동 없음'
                  }
                </Text>
                <Text style={styles.routineLastUsed}>{routine.duration}</Text>
                <TouchableOpacity 
                  style={styles.routineStartButton}
                  onPress={() => navigation.navigate('RoutineDetail', { routineId: routine.id, routineName: routine.name })}
                >
                  <Text style={styles.routineStartText}>시작</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
            
            <TouchableOpacity 
              style={styles.addRoutineCard}
              onPress={() => navigation.navigate('CreateRoutine')}
            >
              <Icon name="add-circle-outline" size={48} color={Colors.textSecondary} />
              <Text style={styles.addRoutineCardText}>새 루틴 만들기</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActionsContainer}>
          <TouchableOpacity 
            style={styles.quickActionButton}
            onPress={() => navigation.navigate('기록' as any)}
          >
            <Icon name="play-arrow" size={24} color="#FFFFFF" />
            <Text style={styles.quickActionText}>빠른기록</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.quickActionButton}
            onPress={() => navigation.navigate('메뉴' as any, { screen: 'WorkoutPrograms' })}
          >
            <Icon name="school" size={24} color="#FFFFFF" />
            <Text style={styles.quickActionText}>프로그램</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.quickActionButton}
            onPress={() => navigation.navigate('메뉴' as any, { screen: 'OneRMCalculator' })}
          >
            <Icon name="smart-toy" size={24} color="#FFFFFF" />
            <Text style={styles.quickActionText}>플릭AI</Text>
          </TouchableOpacity>
        </View>

        {/* Weekly Progress */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>이번 주 운동</Text>
          <View style={styles.weeklyProgress}>
            {weeklyProgress.map((day, index) => (
              <View key={index} style={styles.dayColumn}>
                <View style={[styles.dayCircle, day.completed && styles.dayCompleted]}>
                  {day.completed && <Icon name="check" size={16} color="#FFFFFF" />}
                </View>
                <Text style={styles.dayText}>{day.day}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsGrid}>
          <TouchableOpacity style={styles.statCard}>
            <Icon name="fitness-center" size={24} color={Colors.primary} />
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>총 운동 횟수</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.statCard}>
            <Icon name="local-fire-department" size={24} color="#FF6B6B" />
            <Text style={styles.statValue}>2</Text>
            <Text style={styles.statLabel}>연속 운동일</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.statCard}>
            <Icon name="timer" size={24} color="#4ECDC4" />
            <Text style={styles.statValue}>45분</Text>
            <Text style={styles.statLabel}>평균 운동시간</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.statCard}>
            <Icon name="trending-up" size={24} color="#95E1D3" />
            <Text style={styles.statValue}>85%</Text>
            <Text style={styles.statLabel}>목표 달성률</Text>
          </TouchableOpacity>
        </View>

        {/* Recent Workouts */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>최근 운동</Text>
            <TouchableOpacity onPress={() => navigation.navigate('기록' as any)}>
              <Text style={styles.seeAllText}>모두 보기</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.recentWorkouts}>
            <TouchableOpacity style={styles.workoutCard}>
              <View style={styles.workoutIcon}>
                <Icon name="fitness-center" size={20} color={Colors.primary} />
              </View>
              <View style={styles.workoutInfo}>
                <Text style={styles.workoutTitle}>상체 운동</Text>
                <Text style={styles.workoutDate}>12월 23일 • 45분</Text>
                <View style={styles.workoutExercises}>
                  <Text style={styles.exerciseText}>벤치프레스 3세트</Text>
                  <Text style={styles.exerciseText}>숄더프레스 3세트</Text>
                </View>
              </View>
              <TouchableOpacity style={styles.repeatButton}>
                <Icon name="refresh" size={20} color={Colors.primary} />
              </TouchableOpacity>
            </TouchableOpacity>
            <TouchableOpacity style={styles.workoutCard}>
              <View style={styles.workoutIcon}>
                <Icon name="directions-run" size={20} color={Colors.primary} />
              </View>
              <View style={styles.workoutInfo}>
                <Text style={styles.workoutTitle}>하체 운동</Text>
                <Text style={styles.workoutDate}>12월 21일 • 50분</Text>
                <View style={styles.workoutExercises}>
                  <Text style={styles.exerciseText}>스쿼트 4세트</Text>
                  <Text style={styles.exerciseText}>데드리프트 3세트</Text>
                </View>
              </View>
              <TouchableOpacity style={styles.repeatButton}>
                <Icon name="refresh" size={20} color={Colors.primary} />
              </TouchableOpacity>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recommended Programs */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>추천 프로그램</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <TouchableOpacity style={styles.programCard}>
              <View style={styles.programImage}>
                <Icon name="accessibility" size={40} color={Colors.primary} />
              </View>
              <Text style={styles.programTitle}>초보자 전신 운동</Text>
              <Text style={styles.programDuration}>8주 프로그램</Text>
              <Text style={styles.programFrequency}>주 3회 • 30-45분</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.programCard}>
              <View style={styles.programImage}>
                <Icon name="fitness-center" size={40} color={Colors.primary} />
              </View>
              <Text style={styles.programTitle}>근력 향상 프로그램</Text>
              <Text style={styles.programDuration}>12주 프로그램</Text>
              <Text style={styles.programFrequency}>주 4회 • 45-60분</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.programCard}>
              <View style={styles.programImage}>
                <Icon name="directions-run" size={40} color={Colors.primary} />
              </View>
              <Text style={styles.programTitle}>체지방 감량</Text>
              <Text style={styles.programDuration}>6주 프로그램</Text>
              <Text style={styles.programFrequency}>주 5회 • 30-40분</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>

        {/* Challenges */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>진행 중인 챌린지</Text>
            <TouchableOpacity onPress={() => navigation.navigate('소셜' as any)}>
              <Text style={styles.seeAllText}>더 보기</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.challengeCard}>
            <View style={styles.challengeIcon}>
              <Icon name="emoji-events" size={24} color="#FFD700" />
            </View>
            <View style={styles.challengeInfo}>
              <Text style={styles.challengeTitle}>12월 운동왕 챌린지</Text>
              <Text style={styles.challengeProgress}>현재 5위 • 참가자 128명</Text>
              <View style={styles.challengeProgressBar}>
                <View style={[styles.progressFill, { width: '70%', backgroundColor: '#FFD700' }]} />
              </View>
            </View>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  headerLeft: {
    flex: 1,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text,
  },
  date: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  notificationButton: {
    position: 'relative',
    padding: 8,
  },
  notificationBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.error,
  },
  tierCard: {
    backgroundColor: Colors.surface,
    marginHorizontal: 20,
    marginTop: 10,
    padding: 20,
    borderRadius: 16,
    borderWidth: 2,
  },
  tierInfo: {
    marginBottom: 15,
  },
  tierLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  tierName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 4,
  },
  tierPoints: {
    fontSize: 16,
    color: Colors.text,
    marginTop: 4,
  },
  tierProgress: {
    marginTop: 10,
  },
  tierProgressText: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  progressBar: {
    height: 8,
    backgroundColor: Colors.border,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  startButton: {
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 20,
    marginTop: 20,
    paddingVertical: 18,
    borderRadius: 12,
    gap: 12,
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
  section: {
    marginTop: 25,
    paddingHorizontal: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
  },
  seeAllText: {
    fontSize: 14,
    color: Colors.primary,
  },
  weeklyProgress: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  dayColumn: {
    alignItems: 'center',
    flex: 1,
  },
  dayCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  dayCompleted: {
    backgroundColor: Colors.primary,
  },
  dayText: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    marginTop: 20,
    gap: 12,
  },
  statCard: {
    flex: 1,
    minWidth: (width - 52) / 2,
    backgroundColor: Colors.surface,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  recentWorkouts: {
    gap: 12,
  },
  workoutCard: {
    backgroundColor: Colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
  },
  workoutIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  workoutInfo: {
    flex: 1,
  },
  workoutTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
  },
  workoutDate: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  programCard: {
    width: 150,
    backgroundColor: Colors.surface,
    padding: 16,
    borderRadius: 12,
    marginRight: 12,
  },
  programImage: {
    width: '100%',
    height: 80,
    backgroundColor: Colors.primaryLight,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  programTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 4,
  },
  programDuration: {
    fontSize: 12,
    color: Colors.primary,
    marginBottom: 2,
  },
  programFrequency: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  challengeCard: {
    backgroundColor: Colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
  },
  challengeIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFF9E6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  challengeInfo: {
    flex: 1,
  },
  challengeTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
  },
  challengeProgress: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 2,
    marginBottom: 8,
  },
  challengeProgressBar: {
    height: 6,
    backgroundColor: Colors.border,
    borderRadius: 3,
    overflow: 'hidden',
  },
  addRoutineButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  addRoutineText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
  },
  routineHeaderActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  routineCard: {
    width: 160,
    backgroundColor: Colors.surface,
    padding: 16,
    borderRadius: 12,
    marginRight: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  routineIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  routineTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 4,
  },
  routineExercises: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  routineLastUsed: {
    fontSize: 11,
    color: Colors.textLight,
    marginBottom: 12,
  },
  routineStartButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  routineStartText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  addRoutineCard: {
    width: 160,
    backgroundColor: Colors.surface,
    padding: 16,
    borderRadius: 12,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.border,
    borderStyle: 'dashed',
  },
  addRoutineCardText: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 8,
  },
  quickActionsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: 20,
    gap: 12,
  },
  quickActionButton: {
    flex: 1,
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
    elevation: 2,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  quickActionText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  workoutExercises: {
    marginTop: 4,
  },
  exerciseText: {
    fontSize: 12,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  repeatButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: Colors.primaryLight,
  },
});
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Colors } from '../../constants/colors';
import { OverallStats, WorkoutAnalytics } from '../../types';
import analyticsService from '../../services/analytics.service';
import StatCard from '../../components/analytics/StatCard';
import ProgressCircle from '../../components/analytics/ProgressCircle';
import LineChart from '../../components/charts/LineChart';
import BarChart from '../../components/charts/BarChart';
import PieChart from '../../components/charts/PieChart';

const screenWidth = Dimensions.get('window').width;

export default function StatsScreen({ navigation }: any) {
  const [overallStats, setOverallStats] = useState<OverallStats | null>(null);
  const [workoutAnalytics, setWorkoutAnalytics] = useState<WorkoutAnalytics | null>(null);
  const [selectedPeriod, setSelectedPeriod] = useState<number>(30);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const periods = [
    { label: '7일', value: 7 },
    { label: '30일', value: 30 },
    { label: '90일', value: 90 },
    { label: '1년', value: 365 },
  ];

  useEffect(() => {
    loadData();
  }, [selectedPeriod]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [overallData, workoutData] = await Promise.all([
        analyticsService.getOverallStats(),
        analyticsService.getWorkoutAnalytics(selectedPeriod),
      ]);
      
      // Ensure data is valid before setting state
      if (overallData && overallData.stats) {
        setOverallStats(overallData);
      } else {
        console.error('Invalid overall stats data:', overallData);
      }
      
      if (workoutData && workoutData.summary) {
        setWorkoutAnalytics(workoutData);
      } else {
        console.error('Invalid workout analytics data:', workoutData);
      }
    } catch (error) {
      console.error('Error loading stats:', error);
      // Set default data to prevent crashes
      setOverallStats(null);
      setWorkoutAnalytics(null);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const navigateToDetail = (screen: string) => {
    navigation.navigate(screen);
  };

  if (loading && !overallStats) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>통계를 불러오는 중...</Text>
      </View>
    );
  }

  const renderPeriodSelector = () => (
    <View style={styles.periodSelector}>
      {periods.map((period) => (
        <TouchableOpacity
          key={period.value}
          style={[
            styles.periodButton,
            selectedPeriod === period.value && styles.periodButtonActive,
          ]}
          onPress={() => setSelectedPeriod(period.value)}
        >
          <Text
            style={[
              styles.periodButtonText,
              selectedPeriod === period.value && styles.periodButtonTextActive,
            ]}
          >
            {period.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderOverviewCards = () => {
    if (!overallStats) return null;

    const { stats } = overallStats;
    
    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>운동 개요</Text>
        <View style={styles.cardGrid}>
          <View style={styles.cardRow}>
            <StatCard
              title="총 운동"
              value={stats.workouts.total}
              subtitle="회"
              icon="fitness-center"
              onPress={() => navigateToDetail('WorkoutAnalytics')}
            />
            <StatCard
              title="이번 주"
              value={stats.workouts.thisWeek}
              subtitle="회 운동"
              icon="today"
              trend={{
                value: 12.5,
                isPositive: true,
              }}
            />
          </View>
          <View style={styles.cardRow}>
            <StatCard
              title="총 시간"
              value={analyticsService.formatDuration(stats.workouts.totalDuration)}
              subtitle="누적 운동 시간"
              icon="schedule"
            />
            <StatCard
              title="칼로리"
              value={analyticsService.formatCalories(stats.workouts.totalCalories)}
              subtitle="총 소모량"
              icon="local-fire-department"
            />
          </View>
        </View>
      </View>
    );
  };

  const renderProgressCircles = () => {
    if (!overallStats) return null;

    const { stats } = overallStats;
    
    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>진행 상황</Text>
        <View style={styles.circlesContainer}>
          <ProgressCircle
            progress={Math.min(100, (stats.consistency.currentStreak / 7) * 100)}
            text={`${stats.consistency.currentStreak}`}
            subText="연속 일수"
            color={Colors.success}
          />
          <ProgressCircle
            progress={Math.min(100, (stats.workouts.thisWeek / 5) * 100)}
            text={`${stats.workouts.thisWeek}/5`}
            subText="주간 목표"
            color={Colors.primary}
          />
          <ProgressCircle
            progress={Math.min(100, (stats.achievements.totalEarned / 50) * 100)}
            text={`${stats.achievements.totalEarned}`}
            subText="업적"
            color={Colors.warning}
          />
        </View>
      </View>
    );
  };

  const renderWorkoutChart = () => {
    if (!workoutAnalytics) return null;

    const chartData = analyticsService.processWorkoutChartData(
      workoutAnalytics.charts.dailyData
    );

    return (
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>운동 빈도</Text>
          <TouchableOpacity onPress={() => navigateToDetail('WorkoutAnalytics')}>
            <Icon name="arrow-forward" size={20} color={Colors.primary} />
          </TouchableOpacity>
        </View>
        <LineChart
          data={chartData}
          height={200}
          yAxisSuffix="회"
        />
      </View>
    );
  };

  const renderWeeklyFrequency = () => {
    if (!workoutAnalytics) return null;

    const chartData = analyticsService.processWeeklyFrequencyData(
      workoutAnalytics.charts.weeklyFrequency
    );

    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>요일별 운동 빈도</Text>
        <BarChart
          data={chartData}
          height={200}
          yAxisSuffix="회"
        />
      </View>
    );
  };

  const renderMuscleGroupDistribution = () => {
    if (!workoutAnalytics || workoutAnalytics.charts.muscleGroupData.length === 0) return null;

    const pieData = analyticsService.processMuscleGroupData(
      workoutAnalytics.charts.muscleGroupData
    );

    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>운동 부위 분포</Text>
        <PieChart
          data={pieData}
          height={200}
          accessor="count"
        />
      </View>
    );
  };

  const renderQuickActions = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>빠른 메뉴</Text>
      <View style={styles.actionGrid}>
        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => navigateToDetail('StrengthProgress')}
        >
          <Icon name="trending-up" size={32} color={Colors.primary} />
          <Text style={styles.actionTitle}>근력 진행</Text>
          <Text style={styles.actionSubtitle}>운동별 발전</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => navigateToDetail('BodyMeasurements')}
        >
          <Icon name="straighten" size={32} color={Colors.secondary} />
          <Text style={styles.actionTitle}>신체 측정</Text>
          <Text style={styles.actionSubtitle}>체중, 둘레</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => navigateToDetail('ProgressPhotos')}
        >
          <Icon name="camera-alt" size={32} color={Colors.accent} />
          <Text style={styles.actionTitle}>진행 사진</Text>
          <Text style={styles.actionSubtitle}>변화 기록</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => navigateToDetail('Achievements')}
        >
          <Icon name="emoji-events" size={32} color={Colors.warning} />
          <Text style={styles.actionTitle}>업적</Text>
          <Text style={styles.actionSubtitle}>목표 달성</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View style={styles.header}>
        <Text style={styles.title}>통계</Text>
        <TouchableOpacity onPress={() => navigateToDetail('DataExport')}>
          <Icon name="file-download" size={24} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      {renderPeriodSelector()}
      {renderOverviewCards()}
      {renderProgressCircles()}
      {renderWorkoutChart()}
      {renderWeeklyFrequency()}
      {renderMuscleGroupDistribution()}
      {renderQuickActions()}
    </ScrollView>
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
    color: Colors.textSecondary,
    fontSize: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.text,
  },
  periodSelector: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginHorizontal: 4,
    borderRadius: 20,
    backgroundColor: Colors.surface,
    alignItems: 'center',
  },
  periodButtonActive: {
    backgroundColor: Colors.primary,
  },
  periodButtonText: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  periodButtonTextActive: {
    color: Colors.surface,
    fontWeight: 'bold',
  },
  section: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 16,
  },
  cardGrid: {
    gap: 12,
  },
  cardRow: {
    flexDirection: 'row',
    gap: 12,
  },
  circlesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 16,
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionCard: {
    width: (screenWidth - 48) / 2,
    backgroundColor: Colors.surface,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
    marginTop: 8,
  },
  actionSubtitle: {
    fontSize: 12,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: 4,
  },
});
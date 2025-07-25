import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Colors } from '../../constants/colors';
import { WorkoutAnalytics } from '../../types';
import analyticsService from '../../services/analytics.service';
import StatCard from '../../components/analytics/StatCard';
import LineChart from '../../components/charts/LineChart';
import BarChart from '../../components/charts/BarChart';
import PieChart from '../../components/charts/PieChart';

export default function WorkoutAnalyticsScreen({ navigation }: any) {
  const [analytics, setAnalytics] = useState<WorkoutAnalytics | null>(null);
  const [selectedPeriod, setSelectedPeriod] = useState<number>(30);
  const [selectedMetric, setSelectedMetric] = useState<'workouts' | 'duration' | 'calories'>('workouts');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const periods = [
    { label: '7일', value: 7 },
    { label: '30일', value: 30 },
    { label: '90일', value: 90 },
    { label: '1년', value: 365 },
  ];

  const metrics = [
    { label: '운동 횟수', value: 'workouts' as const, unit: '회' },
    { label: '운동 시간', value: 'duration' as const, unit: '분' },
    { label: '칼로리', value: 'calories' as const, unit: 'kcal' },
  ];

  useEffect(() => {
    loadData();
  }, [selectedPeriod]);

  const loadData = async () => {
    try {
      setLoading(true);
      const data = await analyticsService.getWorkoutAnalytics(selectedPeriod);
      setAnalytics(data);
    } catch (error) {
      console.error('Error loading workout analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  if (loading && !analytics) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>운동 분석을 불러오는 중...</Text>
      </View>
    );
  }

  const renderHeader = () => (
    <View style={styles.header}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Icon name="arrow-back" size={24} color={Colors.text} />
      </TouchableOpacity>
      <Text style={styles.title}>운동 분석</Text>
      <View style={styles.placeholder} />
    </View>
  );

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

  const renderSummaryCards = () => {
    if (!analytics) return null;

    const { summary } = analytics;

    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>운동 요약</Text>
        <View style={styles.cardGrid}>
          <View style={styles.cardRow}>
            <StatCard
              title="총 운동"
              value={summary.totalWorkouts}
              subtitle="회"
              icon="fitness-center"
            />
            <StatCard
              title="평균 시간"
              value={analyticsService.formatDuration(summary.avgDuration)}
              subtitle="운동당"
              icon="schedule"
            />
          </View>
          <View style={styles.cardRow}>
            <StatCard
              title="총 칼로리"
              value={analyticsService.formatCalories(summary.totalCalories)}
              subtitle="소모량"
              icon="local-fire-department"
            />
            <StatCard
              title="운동 빈도"
              value={`${summary.workoutFrequency}회`}
              subtitle="주당"
              icon="repeat"
            />
          </View>
          <View style={styles.cardRow}>
            <StatCard
              title="현재 연속"
              value={summary.currentStreak}
              subtitle="일"
              icon="local-fire-department"
              trend={{
                value: 25,
                isPositive: true,
              }}
            />
            <StatCard
              title="최고 연속"
              value={summary.maxStreak}
              subtitle="일"
              icon="emoji-events"
            />
          </View>
          <View style={styles.cardRow}>
            <StatCard
              title="평균 평점"
              value={summary.avgRating.toFixed(1)}
              subtitle="/ 5.0"
              icon="star"
            />
            <StatCard
              title="평균 칼로리"
              value={summary.avgCalories}
              subtitle="운동당"
              icon="whatshot"
            />
          </View>
        </View>
      </View>
    );
  };

  const renderMetricSelector = () => (
    <View style={styles.metricSelector}>
      {metrics.map((metric) => (
        <TouchableOpacity
          key={metric.value}
          style={[
            styles.metricButton,
            selectedMetric === metric.value && styles.metricButtonActive,
          ]}
          onPress={() => setSelectedMetric(metric.value)}
        >
          <Text
            style={[
              styles.metricButtonText,
              selectedMetric === metric.value && styles.metricButtonTextActive,
            ]}
          >
            {metric.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderTrendChart = () => {
    if (!analytics) return null;

    const selectedMetricData = metrics.find(m => m.value === selectedMetric);
    if (!selectedMetricData) return null;

    const chartData = {
      labels: analytics.charts.dailyData.map(d => 
        analyticsService.formatDate(d.date)
      ),
      datasets: [
        {
          data: analytics.charts.dailyData.map(d => d[selectedMetric]),
          color: (opacity = 1) => Colors.primary + Math.floor(opacity * 255).toString(16).padStart(2, '0'),
          strokeWidth: 2,
        }
      ],
    };

    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>추세 분석</Text>
        {renderMetricSelector()}
        <LineChart
          data={chartData}
          height={220}
          yAxisSuffix={selectedMetricData.unit}
        />
      </View>
    );
  };

  const renderWeeklyPattern = () => {
    if (!analytics) return null;

    const chartData = analyticsService.processWeeklyFrequencyData(
      analytics.charts.weeklyFrequency
    );

    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>요일별 운동 패턴</Text>
        <BarChart
          data={chartData}
          height={220}
          yAxisSuffix="회"
        />
        <View style={styles.patternInsights}>
          <Text style={styles.insightTitle}>패턴 분석</Text>
          <Text style={styles.insightText}>
            • 가장 활발한 요일: {['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'][analytics.charts.weeklyFrequency.indexOf(Math.max(...analytics.charts.weeklyFrequency))]}
          </Text>
          <Text style={styles.insightText}>
            • 평균 주간 운동: {(analytics.charts.weeklyFrequency.reduce((a, b) => a + b, 0) / 7).toFixed(1)}회
          </Text>
        </View>
      </View>
    );
  };

  const renderMuscleGroupAnalysis = () => {
    if (!analytics || analytics.charts.muscleGroupData.length === 0) return null;

    const pieData = analyticsService.processMuscleGroupData(
      analytics.charts.muscleGroupData
    );

    const totalSets = analytics.charts.muscleGroupData.reduce((sum, item) => sum + item.count, 0);

    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>운동 부위 분석</Text>
        <PieChart
          data={pieData}
          height={220}
          accessor="count"
        />
        <View style={styles.muscleGroupList}>
          {analytics.charts.muscleGroupData.map((item, index) => (
            <View key={item.name} style={styles.muscleGroupItem}>
              <View
                style={[
                  styles.colorIndicator,
                  { backgroundColor: pieData[index]?.color || Colors.primary }
                ]}
              />
              <Text style={styles.muscleGroupName}>{item.name}</Text>
              <Text style={styles.muscleGroupCount}>
                {item.count}세트 ({((item.count / totalSets) * 100).toFixed(1)}%)
              </Text>
            </View>
          ))}
        </View>
      </View>
    );
  };

  const renderInsights = () => {
    if (!analytics) return null;

    const { summary } = analytics;
    const insights = [];

    if (summary.currentStreak >= 7) {
      insights.push({
        icon: 'local-fire-department',
        title: '훌륭한 일관성!',
        description: `${summary.currentStreak}일 연속 운동을 유지하고 있습니다.`,
        color: Colors.success,
      });
    }

    if (summary.avgRating >= 4.0) {
      insights.push({
        icon: 'star',
        title: '높은 운동 만족도',
        description: `평균 ${summary.avgRating.toFixed(1)}점의 높은 운동 만족도를 보이고 있습니다.`,
        color: Colors.warning,
      });
    }

    if (parseFloat(summary.workoutFrequency) >= 4) {
      insights.push({
        icon: 'trending-up',
        title: '활발한 운동',
        description: `주당 ${summary.workoutFrequency}회의 규칙적인 운동을 하고 있습니다.`,
        color: Colors.primary,
      });
    }

    if (insights.length === 0) {
      insights.push({
        icon: 'lightbulb',
        title: '운동 팁',
        description: '꾸준한 운동을 위해 주 3-4회 운동을 목표로 해보세요.',
        color: Colors.accent,
      });
    }

    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>인사이트</Text>
        {insights.map((insight, index) => (
          <View key={index} style={styles.insightCard}>
            <Icon name={insight.icon} size={24} color={insight.color} />
            <View style={styles.insightContent}>
              <Text style={styles.insightCardTitle}>{insight.title}</Text>
              <Text style={styles.insightCardDescription}>{insight.description}</Text>
            </View>
          </View>
        ))}
      </View>
    );
  };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {renderHeader()}
      {renderPeriodSelector()}
      {renderSummaryCards()}
      {renderTrendChart()}
      {renderWeeklyPattern()}
      {renderMuscleGroupAnalysis()}
      {renderInsights()}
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
  backButton: {
    padding: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
    flex: 1,
    textAlign: 'center',
  },
  placeholder: {
    width: 40,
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
  metricSelector: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  metricButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginHorizontal: 4,
    borderRadius: 20,
    backgroundColor: Colors.surface,
    alignItems: 'center',
  },
  metricButtonActive: {
    backgroundColor: Colors.primary,
  },
  metricButtonText: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  metricButtonTextActive: {
    color: Colors.surface,
    fontWeight: 'bold',
  },
  patternInsights: {
    backgroundColor: Colors.surface,
    padding: 16,
    borderRadius: 12,
    marginTop: 16,
  },
  insightTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 8,
  },
  insightText: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  muscleGroupList: {
    marginTop: 16,
  },
  muscleGroupItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  colorIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  muscleGroupName: {
    flex: 1,
    fontSize: 14,
    color: Colors.text,
    fontWeight: '500',
  },
  muscleGroupCount: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  insightCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  insightContent: {
    flex: 1,
    marginLeft: 12,
  },
  insightCardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 4,
  },
  insightCardDescription: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
});
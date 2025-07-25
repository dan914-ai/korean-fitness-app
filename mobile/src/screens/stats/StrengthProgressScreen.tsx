import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
  FlatList,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Colors } from '../../constants/colors';
import { StrengthProgress, ExerciseProgress } from '../../types';
import analyticsService from '../../services/analytics.service';
import StatCard from '../../components/analytics/StatCard';
import LineChart from '../../components/charts/LineChart';

export default function StrengthProgressScreen({ navigation }: any) {
  const [strengthData, setStrengthData] = useState<StrengthProgress | null>(null);
  const [selectedExercise, setSelectedExercise] = useState<ExerciseProgress | null>(null);
  const [selectedPeriod, setSelectedPeriod] = useState<number>(90);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const periods = [
    { label: '30일', value: 30 },
    { label: '90일', value: 90 },
    { label: '6개월', value: 180 },
    { label: '1년', value: 365 },
  ];

  useEffect(() => {
    loadData();
  }, [selectedPeriod]);

  const loadData = async () => {
    try {
      setLoading(true);
      const data = await analyticsService.getStrengthProgress(undefined, selectedPeriod);
      setStrengthData(data);
      if (data.exercises.length > 0 && !selectedExercise) {
        setSelectedExercise(data.exercises[0]);
      }
    } catch (error) {
      console.error('Error loading strength progress:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  if (loading && !strengthData) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>근력 진행을 불러오는 중...</Text>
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
      <Text style={styles.title}>근력 진행</Text>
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
    if (!strengthData) return null;

    const { summary } = strengthData;

    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>근력 개요</Text>
        <View style={styles.cardGrid}>
          <View style={styles.cardRow}>
            <StatCard
              title="추적 운동"
              value={summary.exercisesTracked}
              subtitle="개"
              icon="fitness-center"
            />
            <StatCard
              title="평균 중량 증가"
              value={`${summary.avgWeightImprovement.toFixed(1)}%`}
              subtitle="개선율"
              icon="trending-up"
              trend={{
                value: summary.avgWeightImprovement,
                isPositive: summary.avgWeightImprovement >= 0,
              }}
            />
          </View>
          <View style={styles.cardRow}>
            <StatCard
              title="평균 볼륨 증가"
              value={`${summary.avgVolumeImprovement.toFixed(1)}%`}
              subtitle="개선율"
              icon="bar-chart"
              trend={{
                value: summary.avgVolumeImprovement,
                isPositive: summary.avgVolumeImprovement >= 0,
              }}
            />
            <StatCard
              title="최고 개선"
              value={strengthData.exercises.length > 0 
                ? `${Math.max(...strengthData.exercises.map(e => e.improvements.weight)).toFixed(1)}%`
                : '0%'
              }
              subtitle="중량 증가"
              icon="emoji-events"
            />
          </View>
        </View>
      </View>
    );
  };

  const renderExerciseList = () => {
    if (!strengthData || strengthData.exercises.length === 0) {
      return (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>운동별 진행</Text>
          <View style={styles.emptyState}>
            <Icon name="fitness-center" size={48} color={Colors.textLight} />
            <Text style={styles.emptyText}>아직 추적할 운동이 없습니다.</Text>
            <Text style={styles.emptySubtext}>운동을 시작하면 진행 상황을 확인할 수 있습니다.</Text>
          </View>
        </View>
      );
    }

    const renderExerciseItem = ({ item }: { item: ExerciseProgress }) => (
      <TouchableOpacity
        style={[
          styles.exerciseItem,
          selectedExercise?.exerciseId === item.exerciseId && styles.exerciseItemSelected,
        ]}
        onPress={() => setSelectedExercise(item)}
      >
        <View style={styles.exerciseInfo}>
          <Text style={styles.exerciseName}>{item.exerciseName}</Text>
          <Text style={styles.muscleGroup}>{item.muscleGroup}</Text>
        </View>
        <View style={styles.exerciseProgress}>
          <View style={styles.progressItem}>
            <Text style={styles.progressLabel}>중량</Text>
            <Text
              style={[
                styles.progressValue,
                { color: item.improvements.weight >= 0 ? Colors.success : Colors.error }
              ]}
            >
              {item.improvements.weight >= 0 ? '+' : ''}{item.improvements.weight.toFixed(1)}%
            </Text>
          </View>
          <View style={styles.progressItem}>
            <Text style={styles.progressLabel}>볼륨</Text>
            <Text
              style={[
                styles.progressValue,
                { color: item.improvements.volume >= 0 ? Colors.success : Colors.error }
              ]}
            >
              {item.improvements.volume >= 0 ? '+' : ''}{item.improvements.volume.toFixed(1)}%
            </Text>
          </View>
        </View>
        <Icon
          name={selectedExercise?.exerciseId === item.exerciseId ? 'keyboard-arrow-up' : 'keyboard-arrow-down'}
          size={24}
          color={Colors.textSecondary}
        />
      </TouchableOpacity>
    );

    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>운동별 진행</Text>
        <FlatList
          data={strengthData.exercises}
          renderItem={renderExerciseItem}
          keyExtractor={(item) => item.exerciseId}
          scrollEnabled={false}
          showsVerticalScrollIndicator={false}
        />
      </View>
    );
  };

  const renderExerciseChart = () => {
    if (!selectedExercise || selectedExercise.data.length === 0) return null;

    const weightChartData = {
      labels: selectedExercise.data.map(d => analyticsService.formatDate(d.date)),
      datasets: [
        {
          data: selectedExercise.data.map(d => d.maxWeight),
          color: (opacity = 1) => Colors.primary + Math.floor(opacity * 255).toString(16).padStart(2, '0'),
          strokeWidth: 2,
        }
      ],
    };

    const volumeChartData = {
      labels: selectedExercise.data.map(d => analyticsService.formatDate(d.date)),
      datasets: [
        {
          data: selectedExercise.data.map(d => d.totalVolume),
          color: (opacity = 1) => Colors.secondary + Math.floor(opacity * 255).toString(16).padStart(2, '0'),
          strokeWidth: 2,
        }
      ],
    };

    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{selectedExercise.exerciseName} 진행</Text>
        
        <View style={styles.chartContainer}>
          <Text style={styles.chartTitle}>최대 중량 변화</Text>
          <LineChart
            data={weightChartData}
            height={200}
            yAxisSuffix="kg"
          />
        </View>

        <View style={styles.chartContainer}>
          <Text style={styles.chartTitle}>총 볼륨 변화</Text>
          <LineChart
            data={volumeChartData}
            height={200}
            yAxisSuffix="kg"
          />
        </View>

        <View style={styles.exerciseStats}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>최대 중량</Text>
            <Text style={styles.statValue}>
              {Math.max(...selectedExercise.data.map(d => d.maxWeight)).toFixed(1)}kg
            </Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>최대 볼륨</Text>
            <Text style={styles.statValue}>
              {analyticsService.formatVolume(Math.max(...selectedExercise.data.map(d => d.totalVolume)))}
            </Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>총 세션</Text>
            <Text style={styles.statValue}>{selectedExercise.data.length}회</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>평균 세트</Text>
            <Text style={styles.statValue}>
              {(selectedExercise.data.reduce((sum, d) => sum + d.sets, 0) / selectedExercise.data.length).toFixed(1)}세트
            </Text>
          </View>
        </View>
      </View>
    );
  };

  const renderProgressTips = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>진행 팁</Text>
      <View style={styles.tipCard}>
        <Icon name="lightbulb" size={24} color={Colors.warning} />
        <View style={styles.tipContent}>
          <Text style={styles.tipTitle}>점진적 과부하</Text>
          <Text style={styles.tipDescription}>
            매주 5-10% 정도의 중량 또는 반복 횟수를 늘려보세요.
          </Text>
        </View>
      </View>
      <View style={styles.tipCard}>
        <Icon name="schedule" size={24} color={Colors.accent} />
        <View style={styles.tipContent}>
          <Text style={styles.tipTitle}>휴식의 중요성</Text>
          <Text style={styles.tipDescription}>
            같은 근육군은 48-72시간의 휴식을 주어 회복시간을 확보하세요.
          </Text>
        </View>
      </View>
      <View style={styles.tipCard}>
        <Icon name="trending-up" size={24} color={Colors.success} />
        <View style={styles.tipContent}>
          <Text style={styles.tipTitle}>꾸준한 기록</Text>
          <Text style={styles.tipDescription}>
            모든 운동을 기록하여 진행 상황을 정확히 파악하세요.
          </Text>
        </View>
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
      {renderHeader()}
      {renderPeriodSelector()}
      {renderSummaryCards()}
      {renderExerciseList()}
      {renderExerciseChart()}
      {renderProgressTips()}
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
  emptyState: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginTop: 16,
    fontWeight: '500',
  },
  emptySubtext: {
    fontSize: 14,
    color: Colors.textLight,
    marginTop: 8,
    textAlign: 'center',
  },
  exerciseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    paddingVertical: 16,
    paddingHorizontal: 16,
    marginBottom: 8,
    borderRadius: 12,
  },
  exerciseItemSelected: {
    borderColor: Colors.primary,
    borderWidth: 2,
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 4,
  },
  muscleGroup: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  exerciseProgress: {
    flexDirection: 'row',
    marginRight: 8,
  },
  progressItem: {
    alignItems: 'center',
    marginHorizontal: 8,
  },
  progressLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 2,
  },
  progressValue: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  chartContainer: {
    marginBottom: 24,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 8,
  },
  exerciseStats: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statItem: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: Colors.surface,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  tipContent: {
    flex: 1,
    marginLeft: 12,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 4,
  },
  tipDescription: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
});
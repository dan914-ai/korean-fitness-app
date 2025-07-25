import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
  TextInput,
  Modal,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Calendar } from 'react-native-calendars';
import { Colors } from '../../constants/colors';
import { BodyMeasurements, BodyMeasurementData } from '../../types';
import analyticsService from '../../services/analytics.service';
import StatCard from '../../components/analytics/StatCard';
import LineChart from '../../components/charts/LineChart';

const measurementFields = [
  { key: 'weight', label: '체중', unit: 'kg', icon: 'monitor-weight' },
  { key: 'bodyFatPercentage', label: '체지방률', unit: '%', icon: 'fitness-center' },
  { key: 'muscleMass', label: '근육량', unit: 'kg', icon: 'accessibility' },
  { key: 'chest', label: '가슴둘레', unit: 'cm', icon: 'straighten' },
  { key: 'waist', label: '허리둘레', unit: 'cm', icon: 'straighten' },
  { key: 'hips', label: '엉덩이둘레', unit: 'cm', icon: 'straighten' },
  { key: 'thigh', label: '허벅지둘레', unit: 'cm', icon: 'straighten' },
  { key: 'bicep', label: '팔둘레', unit: 'cm', icon: 'straighten' },
];

export default function BodyMeasurementsScreen({ navigation }: any) {
  const [measurementsData, setMeasurementsData] = useState<BodyMeasurements | null>(null);
  const [selectedField, setSelectedField] = useState<string>('weight');
  const [selectedPeriod, setSelectedPeriod] = useState<number>(365);
  const [showAddModal, setShowAddModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Add measurement form state
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [formData, setFormData] = useState<{ [key: string]: string }>({});

  const periods = [
    { label: '3개월', value: 90 },
    { label: '6개월', value: 180 },
    { label: '1년', value: 365 },
    { label: '전체', value: 1000 },
  ];

  useEffect(() => {
    loadData();
  }, [selectedPeriod]);

  const loadData = async () => {
    try {
      setLoading(true);
      const data = await analyticsService.getBodyMeasurements(selectedPeriod);
      setMeasurementsData(data);
    } catch (error) {
      console.error('Error loading body measurements:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const handleAddMeasurement = async () => {
    try {
      const measurementData: BodyMeasurementData = {
        date: selectedDate,
        ...Object.keys(formData).reduce((acc, key) => {
          const value = parseFloat(formData[key]);
          if (!isNaN(value) && value > 0) {
            acc[key] = value;
          }
          return acc;
        }, {} as any),
      };

      await analyticsService.addBodyMeasurement(measurementData);
      setShowAddModal(false);
      setFormData({});
      loadData();
      Alert.alert('성공', '신체 측정 데이터가 추가되었습니다.');
    } catch (error) {
      console.error('Error adding measurement:', error);
      Alert.alert('오류', '측정 데이터 추가에 실패했습니다.');
    }
  };

  if (loading && !measurementsData) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>신체 측정을 불러오는 중...</Text>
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
      <Text style={styles.title}>신체 측정</Text>
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => setShowAddModal(true)}
      >
        <Icon name="add" size={24} color={Colors.primary} />
      </TouchableOpacity>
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
    if (!measurementsData) return null;

    const { summary, trends } = measurementsData;
    const latest = summary.latestMeasurement;

    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>측정 개요</Text>
        <View style={styles.cardGrid}>
          <View style={styles.cardRow}>
            <StatCard
              title="총 측정"
              value={summary.totalMeasurements}
              subtitle="회"
              icon="straighten"
            />
            <StatCard
              title="측정 주기"
              value={`${summary.measurementFrequency.toFixed(0)}일`}
              subtitle="평균 간격"
              icon="schedule"
            />
          </View>
          {latest && (
            <View style={styles.cardRow}>
              <StatCard
                title="최근 체중"
                value={latest.weight ? `${latest.weight}kg` : '미측정'}
                subtitle={analyticsService.formatDate(latest.date)}
                icon="monitor-weight"
                trend={trends.weight.change !== 0 ? {
                  value: Math.abs(trends.weight.percentage),
                  isPositive: trends.weight.change < 0, // 체중 감소가 긍정적
                } : undefined}
              />
              <StatCard
                title="최근 체지방률"
                value={latest.bodyFatPercentage ? `${latest.bodyFatPercentage}%` : '미측정'}
                subtitle={analyticsService.formatDate(latest.date)}
                icon="fitness-center"
                trend={trends.bodyFatPercentage.change !== 0 ? {
                  value: Math.abs(trends.bodyFatPercentage.percentage),
                  isPositive: trends.bodyFatPercentage.change < 0, // 체지방 감소가 긍정적
                } : undefined}
              />
            </View>
          )}
        </View>
      </View>
    );
  };

  const renderFieldSelector = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>측정 항목</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.fieldSelector}>
          {measurementFields.map((field) => (
            <TouchableOpacity
              key={field.key}
              style={[
                styles.fieldButton,
                selectedField === field.key && styles.fieldButtonActive,
              ]}
              onPress={() => setSelectedField(field.key)}
            >
              <Icon
                name={field.icon}
                size={20}
                color={selectedField === field.key ? Colors.surface : Colors.textSecondary}
              />
              <Text
                style={[
                  styles.fieldButtonText,
                  selectedField === field.key && styles.fieldButtonTextActive,
                ]}
              >
                {field.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );

  const renderChart = () => {
    if (!measurementsData || measurementsData.measurements.length === 0) return null;

    const selectedFieldData = measurementFields.find(f => f.key === selectedField);
    if (!selectedFieldData) return null;

    const chartData = analyticsService.processBodyMeasurementChartData(
      measurementsData.measurements,
      selectedField as keyof BodyMeasurementData
    );

    if (chartData.datasets[0].data.length === 0) {
      return (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{selectedFieldData.label} 변화</Text>
          <View style={styles.emptyChart}>
            <Icon name="show-chart" size={48} color={Colors.textLight} />
            <Text style={styles.emptyText}>
              {selectedFieldData.label} 데이터가 없습니다.
            </Text>
          </View>
        </View>
      );
    }

    const trend = measurementsData.trends[selectedField as keyof typeof measurementsData.trends];

    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{selectedFieldData.label} 변화</Text>
        <LineChart
          data={chartData}
          height={220}
          yAxisSuffix={selectedFieldData.unit}
        />
        <View style={styles.trendInfo}>
          <View style={styles.trendItem}>
            <Text style={styles.trendLabel}>변화량</Text>
            <Text
              style={[
                styles.trendValue,
                { color: trend.change >= 0 ? Colors.primary : Colors.error }
              ]}
            >
              {analyticsService.formatTrend(trend.change, selectedFieldData.unit)}
            </Text>
          </View>
          <View style={styles.trendItem}>
            <Text style={styles.trendLabel}>변화율</Text>
            <Text
              style={[
                styles.trendValue,
                { color: trend.percentage >= 0 ? Colors.primary : Colors.error }
              ]}
            >
              {analyticsService.formatTrend(trend.percentage, '%')}
            </Text>
          </View>
        </View>
      </View>
    );
  };

  const renderProgressGoals = () => {
    if (!measurementsData) return null;

    const latest = measurementsData.summary.latestMeasurement;
    if (!latest) return null;

    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>목표 진행</Text>
        <View style={styles.goalCard}>
          <Icon name="flag" size={24} color={Colors.warning} />
          <View style={styles.goalContent}>
            <Text style={styles.goalTitle}>체중 관리 목표</Text>
            <Text style={styles.goalDescription}>
              현재 체중: {latest.weight ? `${latest.weight}kg` : '미측정'}
            </Text>
            <Text style={styles.goalTip}>
              건강한 체중 감량은 주당 0.5-1kg이 적당합니다.
            </Text>
          </View>
        </View>
        <View style={styles.goalCard}>
          <Icon name="fitness-center" size={24} color={Colors.success} />
          <View style={styles.goalContent}>
            <Text style={styles.goalTitle}>체지방률 목표</Text>
            <Text style={styles.goalDescription}>
              현재 체지방률: {latest.bodyFatPercentage ? `${latest.bodyFatPercentage}%` : '미측정'}
            </Text>
            <Text style={styles.goalTip}>
              남성: 10-15%, 여성: 16-24%가 건강한 범위입니다.
            </Text>
          </View>
        </View>
      </View>
    );
  };

  const renderAddModal = () => (
    <Modal
      visible={showAddModal}
      animationType="slide"
      presentationStyle="pageSheet"
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalHeader}>
          <TouchableOpacity onPress={() => setShowAddModal(false)}>
            <Text style={styles.modalCancel}>취소</Text>
          </TouchableOpacity>
          <Text style={styles.modalTitle}>신체 측정 추가</Text>
          <TouchableOpacity onPress={handleAddMeasurement}>
            <Text style={styles.modalSave}>저장</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.modalContent}>
          <View style={styles.dateSection}>
            <Text style={styles.inputLabel}>측정 날짜</Text>
            <Calendar
              current={selectedDate}
              onDayPress={(day) => setSelectedDate(day.dateString)}
              maxDate={new Date().toISOString().split('T')[0]}
              theme={{
                selectedDayBackgroundColor: Colors.primary,
                selectedDayTextColor: Colors.surface,
                todayTextColor: Colors.primary,
                dayTextColor: Colors.text,
                textDisabledColor: Colors.textLight,
                monthTextColor: Colors.text,
                arrowColor: Colors.primary,
              }}
            />
          </View>

          <View style={styles.measurementSection}>
            <Text style={styles.sectionLabel}>측정 항목</Text>
            {measurementFields.map((field) => (
              <View key={field.key} style={styles.inputGroup}>
                <Text style={styles.inputLabel}>
                  {field.label} ({field.unit})
                </Text>
                <TextInput
                  style={styles.input}
                  value={formData[field.key] || ''}
                  onChangeText={(text) => setFormData(prev => ({
                    ...prev,
                    [field.key]: text,
                  }))}
                  placeholder={`${field.label} 입력`}
                  keyboardType="decimal-pad"
                  placeholderTextColor={Colors.textLight}
                />
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
    </Modal>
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
      {renderFieldSelector()}
      {renderChart()}
      {renderProgressGoals()}
      {renderAddModal()}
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
  addButton: {
    padding: 8,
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
  fieldSelector: {
    flexDirection: 'row',
    paddingHorizontal: 4,
  },
  fieldButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginHorizontal: 4,
    borderRadius: 20,
    backgroundColor: Colors.surface,
  },
  fieldButtonActive: {
    backgroundColor: Colors.primary,
  },
  fieldButtonText: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '500',
    marginLeft: 6,
  },
  fieldButtonTextActive: {
    color: Colors.surface,
    fontWeight: 'bold',
  },
  emptyChart: {
    alignItems: 'center',
    paddingVertical: 40,
    backgroundColor: Colors.surface,
    borderRadius: 12,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginTop: 16,
  },
  trendInfo: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: Colors.surface,
    padding: 16,
    borderRadius: 12,
    marginTop: 16,
  },
  trendItem: {
    alignItems: 'center',
  },
  trendLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  trendValue: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  goalCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  goalContent: {
    flex: 1,
    marginLeft: 12,
  },
  goalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 4,
  },
  goalDescription: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  goalTip: {
    fontSize: 12,
    color: Colors.textLight,
    fontStyle: 'italic',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  modalCancel: {
    fontSize: 16,
    color: Colors.textSecondary,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
  },
  modalSave: {
    fontSize: 16,
    color: Colors.primary,
    fontWeight: 'bold',
  },
  modalContent: {
    flex: 1,
    paddingHorizontal: 16,
  },
  dateSection: {
    marginVertical: 16,
  },
  measurementSection: {
    marginBottom: 32,
  },
  sectionLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.text,
    marginBottom: 8,
  },
  input: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: Colors.text,
  },
});
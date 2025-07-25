import {
  WorkoutAnalytics,
  StrengthProgress,
  BodyMeasurements,
  BodyMeasurementData,
  ProgressPhotos,
  ProgressPhotoData,
  UserAchievements,
  OverallStats,
} from '../types';
import api from './api';

class AnalyticsService {
  async getWorkoutAnalytics(period: number = 30): Promise<WorkoutAnalytics> {
    try {
      const response = await api.get(`/analytics/workout-analytics?period=${period}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching workout analytics:', error);
      throw error;
    }
  }

  async getStrengthProgress(exerciseId?: string, period: number = 90): Promise<StrengthProgress> {
    try {
      let url = `/analytics/strength-progress?period=${period}`;
      if (exerciseId) {
        url += `&exerciseId=${exerciseId}`;
      }
      const response = await api.get(url);
      return response.data;
    } catch (error) {
      console.error('Error fetching strength progress:', error);
      throw error;
    }
  }

  async getBodyMeasurements(period: number = 365): Promise<BodyMeasurements> {
    try {
      const response = await api.get(`/analytics/body-measurements?period=${period}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching body measurements:', error);
      throw error;
    }
  }

  async addBodyMeasurement(measurementData: BodyMeasurementData): Promise<any> {
    try {
      const response = await api.post('/analytics/body-measurements', measurementData);
      return response.data;
    } catch (error) {
      console.error('Error adding body measurement:', error);
      throw error;
    }
  }

  async getProgressPhotos(period: number = 365): Promise<ProgressPhotos> {
    try {
      const response = await api.get(`/analytics/progress-photos?period=${period}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching progress photos:', error);
      throw error;
    }
  }

  async addProgressPhoto(photoData: ProgressPhotoData): Promise<any> {
    try {
      const response = await api.post('/analytics/progress-photos', photoData);
      return response.data;
    } catch (error) {
      console.error('Error adding progress photo:', error);
      throw error;
    }
  }

  async getUserAchievements(): Promise<UserAchievements> {
    try {
      const response = await api.get('/analytics/achievements');
      return response.data;
    } catch (error) {
      console.error('Error fetching user achievements:', error);
      throw error;
    }
  }

  async getOverallStats(): Promise<OverallStats> {
    try {
      const response = await api.get('/analytics/overall-stats');
      return response.data;
    } catch (error) {
      console.error('Error fetching overall stats:', error);
      throw error;
    }
  }

  // Utility functions for data processing
  formatDuration(minutes: number): string {
    if (minutes < 60) {
      return `${minutes}분`;
    }
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return remainingMinutes > 0 ? `${hours}시간 ${remainingMinutes}분` : `${hours}시간`;
  }

  formatWeight(weight: number): string {
    return `${weight.toFixed(1)}kg`;
  }

  formatCalories(calories: number): string {
    return `${calories.toLocaleString()}kcal`;
  }

  formatVolume(volume: number): string {
    if (volume >= 1000) {
      return `${(volume / 1000).toFixed(1)}k kg`;
    }
    return `${Math.round(volume)} kg`;
  }

  formatDate(dateString: string, format: 'short' | 'long' = 'short'): string {
    const date = new Date(dateString);
    const options: Intl.DateTimeFormatOptions = format === 'long' 
      ? { year: 'numeric', month: 'long', day: 'numeric' }
      : { month: 'short', day: 'numeric' };
    
    return date.toLocaleDateString('ko-KR', options);
  }

  formatPercentage(value: number, decimals: number = 1): string {
    return `${value.toFixed(decimals)}%`;
  }

  formatTrend(value: number, unit: string = ''): string {
    const sign = value >= 0 ? '+' : '';
    return `${sign}${value.toFixed(1)}${unit}`;
  }

  // Chart data processing utilities
  processWorkoutChartData(data: any[]) {
    return {
      labels: data.map(d => this.formatDate(d.date)),
      datasets: [
        {
          data: data.map(d => d.workouts),
          color: (opacity = 1) => `rgba(255, 107, 107, ${opacity})`,
          strokeWidth: 2,
        }
      ],
    };
  }

  processVolumeChartData(data: any[]) {
    return {
      labels: data.map(d => this.formatDate(d.date)),
      datasets: [
        {
          data: data.map(d => d.totalVolume),
          color: (opacity = 1) => `rgba(78, 205, 196, ${opacity})`,
          strokeWidth: 2,
        }
      ],
    };
  }

  processBodyMeasurementChartData(measurements: BodyMeasurementData[], field: keyof BodyMeasurementData) {
    const validData = measurements.filter(m => m[field] != null);
    return {
      labels: validData.map(d => this.formatDate(d.date)),
      datasets: [
        {
          data: validData.map(d => Number(d[field])),
          color: (opacity = 1) => `rgba(69, 183, 209, ${opacity})`,
          strokeWidth: 2,
        }
      ],
    };
  }

  processWeeklyFrequencyData(weeklyData: number[]) {
    const dayLabels = ['일', '월', '화', '수', '목', '금', '토'];
    return {
      labels: dayLabels,
      datasets: [
        {
          data: weeklyData,
          color: (opacity = 1) => `rgba(255, 107, 107, ${opacity})`,
        }
      ],
    };
  }

  processMuscleGroupData(muscleData: any[]) {
    return muscleData.map((item, index) => ({
      name: item.name,
      count: item.count,
      color: this.getMuscleGroupColor(index),
      legendFontColor: '#7F7F7F',
      legendFontSize: 12,
    }));
  }

  private getMuscleGroupColor(index: number): string {
    const colors = [
      '#FF6B6B', // Primary red
      '#4ECDC4', // Secondary teal
      '#45B7D1', // Accent blue
      '#96CEB4', // Green
      '#FECA57', // Yellow
      '#FF9FF3', // Pink
      '#54A0FF', // Light blue
      '#5F27CD', // Purple
      '#00D2D3', // Cyan
      '#FF9F43', // Orange
    ];
    return colors[index % colors.length];
  }

  // Export functionality
  async exportData(type: 'workout' | 'body' | 'all', format: 'csv' | 'json' = 'csv'): Promise<string> {
    try {
      // This would typically call a backend endpoint that generates the export
      // For now, we'll create a simple CSV format client-side
      let data: any[] = [];
      
      switch (type) {
        case 'workout':
          const workoutData = await this.getWorkoutAnalytics(365);
          data = workoutData.charts.dailyData;
          break;
        case 'body':
          const bodyData = await this.getBodyMeasurements(365);
          data = bodyData.measurements;
          break;
        case 'all':
          // Combine all data types
          break;
      }

      if (format === 'csv') {
        return this.convertToCSV(data);
      } else {
        return JSON.stringify(data, null, 2);
      }
    } catch (error) {
      console.error('Error exporting data:', error);
      throw error;
    }
  }

  private convertToCSV(data: any[]): string {
    if (data.length === 0) return '';
    
    const headers = Object.keys(data[0]);
    const csvContent = [
      headers.join(','),
      ...data.map(row => headers.map(header => row[header] || '').join(','))
    ].join('\n');
    
    return csvContent;
  }
}

export default new AnalyticsService();
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Colors } from '../../constants/colors';

interface Props {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  onPress?: () => void;
  backgroundColor?: string;
  textColor?: string;
}

export default function StatCard({
  title,
  value,
  subtitle,
  icon,
  trend,
  onPress,
  backgroundColor = Colors.surface,
  textColor = Colors.text,
}: Props) {
  const Container = onPress ? TouchableOpacity : View;

  return (
    <Container
      style={[styles.container, { backgroundColor }]}
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
    >
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          {icon && (
            <Icon name={icon} size={20} color={Colors.primary} style={styles.icon} />
          )}
          <Text style={[styles.title, { color: textColor }]}>{title}</Text>
        </View>
        {trend && (
          <View style={styles.trendContainer}>
            <Icon
              name={trend.isPositive ? 'trending-up' : 'trending-down'}
              size={16}
              color={trend.isPositive ? Colors.success : Colors.error}
            />
            <Text
              style={[
                styles.trendText,
                { color: trend.isPositive ? Colors.success : Colors.error }
              ]}
            >
              {Math.abs(trend.value).toFixed(1)}%
            </Text>
          </View>
        )}
      </View>
      
      <Text style={[styles.value, { color: textColor }]}>{value}</Text>
      
      {subtitle && (
        <Text style={[styles.subtitle, { color: Colors.textSecondary }]}>
          {subtitle}
        </Text>
      )}
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  icon: {
    marginRight: 8,
  },
  title: {
    fontSize: 14,
    fontWeight: '500',
    flex: 1,
  },
  trendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trendText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 2,
  },
  value: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 12,
    fontWeight: '400',
  },
});
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../../constants/colors';
import { RecordStackScreenProps } from '../../navigation/types';

type BodyMeasurementsScreenProps = RecordStackScreenProps<'BodyMeasurements'>;

export default function BodyMeasurementsScreen({ navigation }: BodyMeasurementsScreenProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>신체 측정</Text>
      <Text style={styles.subtitle}>신체 측정 기능은 곧 출시됩니다</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
});
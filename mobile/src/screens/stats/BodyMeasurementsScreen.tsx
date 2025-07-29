import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Colors } from '../../constants/colors';
import { StatsStackScreenProps } from '../../navigation/types';

type BodyMeasurementsScreenProps = StatsStackScreenProps<'BodyMeasurements'>;

export default function BodyMeasurementsScreen({ navigation }: BodyMeasurementsScreenProps) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Icon name="arrow-left" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.title}>신체 측정</Text>
        <View style={styles.placeholder} />
      </View>
      
      <View style={styles.content}>
        <Icon name="human" size={64} color={Colors.textLight} />
        <Text style={styles.comingSoonText}>곧 출시 예정</Text>
        <Text style={styles.description}>신체 측정 기록 기능이 곧 추가됩니다</Text>
      </View>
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
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  backButton: {
    padding: 8,
  },
  title: {
    flex: 1,
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
    textAlign: 'center',
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  comingSoonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.textSecondary,
    marginTop: 16,
  },
  description: {
    fontSize: 16,
    color: Colors.textLight,
    marginTop: 8,
    textAlign: 'center',
  },
});
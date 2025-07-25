import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Svg, { Path, G, Circle } from 'react-native-svg';
import { Colors } from '../../constants/colors';

interface MuscleVisualizationProps {
  targetMuscles: string[];
  secondaryMuscles?: string[];
  showLabels?: boolean;
}

const { width: screenWidth } = Dimensions.get('window');
const svgWidth = screenWidth * 0.8;
const svgHeight = svgWidth * 1.5;

interface MuscleGroup {
  id: string;
  name: string;
  path: string;
  labelPosition: { x: number; y: number };
}

const frontMuscleGroups: MuscleGroup[] = [
  {
    id: 'chest',
    name: '가슴',
    path: 'M 150 120 Q 180 110 210 120 L 210 160 Q 180 170 150 160 Z',
    labelPosition: { x: 180, y: 140 },
  },
  {
    id: 'shoulders',
    name: '어깨',
    path: 'M 120 100 Q 130 90 140 100 L 140 130 Q 130 135 120 130 Z M 220 100 Q 230 90 240 100 L 240 130 Q 230 135 220 130 Z',
    labelPosition: { x: 130, y: 115 },
  },
  {
    id: 'biceps',
    name: '이두근',
    path: 'M 125 140 Q 130 135 135 140 L 135 200 Q 130 205 125 200 Z M 225 140 Q 230 135 235 140 L 235 200 Q 230 205 225 200 Z',
    labelPosition: { x: 130, y: 170 },
  },
  {
    id: 'abs',
    name: '복근',
    path: 'M 165 170 L 195 170 L 195 250 L 165 250 Z',
    labelPosition: { x: 180, y: 210 },
  },
  {
    id: 'quadriceps',
    name: '대퇴사두근',
    path: 'M 155 260 L 175 260 L 170 340 L 160 340 Z M 185 260 L 205 260 L 200 340 L 190 340 Z',
    labelPosition: { x: 180, y: 300 },
  },
  {
    id: 'forearms',
    name: '전완근',
    path: 'M 125 210 Q 128 205 131 210 L 128 250 Q 125 253 122 250 Z M 229 210 Q 232 205 235 210 L 232 250 Q 229 253 226 250 Z',
    labelPosition: { x: 125, y: 230 },
  },
];

const backMuscleGroups: MuscleGroup[] = [
  {
    id: 'traps',
    name: '승모근',
    path: 'M 140 80 Q 180 70 220 80 L 210 120 Q 180 110 150 120 Z',
    labelPosition: { x: 180, y: 95 },
  },
  {
    id: 'lats',
    name: '광배근',
    path: 'M 130 130 Q 150 120 170 130 L 160 200 Q 145 190 140 200 Z M 190 130 Q 210 120 230 130 L 220 200 Q 215 190 200 200 Z',
    labelPosition: { x: 150, y: 165 },
  },
  {
    id: 'triceps',
    name: '삼두근',
    path: 'M 120 140 Q 125 135 130 140 L 128 200 Q 123 205 118 200 Z M 230 140 Q 235 135 240 140 L 232 200 Q 227 205 222 200 Z',
    labelPosition: { x: 124, y: 170 },
  },
  {
    id: 'lower-back',
    name: '허리',
    path: 'M 165 200 L 195 200 L 195 250 L 165 250 Z',
    labelPosition: { x: 180, y: 225 },
  },
  {
    id: 'glutes',
    name: '둔근',
    path: 'M 150 250 Q 180 240 210 250 L 205 280 Q 180 275 155 280 Z',
    labelPosition: { x: 180, y: 265 },
  },
  {
    id: 'hamstrings',
    name: '햄스트링',
    path: 'M 155 285 L 175 285 L 170 340 L 160 340 Z M 185 285 L 205 285 L 200 340 L 190 340 Z',
    labelPosition: { x: 180, y: 312 },
  },
  {
    id: 'calves',
    name: '종아리',
    path: 'M 162 345 L 173 345 L 171 380 L 164 380 Z M 187 345 L 198 345 L 196 380 L 189 380 Z',
    labelPosition: { x: 180, y: 362 },
  },
];

const muscleGroupMap: { [key: string]: string[] } = {
  '가슴': ['chest'],
  '어깨': ['shoulders'],
  '등': ['lats', 'traps'],
  '하체': ['quadriceps', 'hamstrings', 'glutes', 'calves'],
  '이두': ['biceps'],
  '삼두': ['triceps'],
  '복근': ['abs'],
  '전완': ['forearms'],
  '허리': ['lower-back'],
};

export default function MuscleVisualization({ 
  targetMuscles, 
  secondaryMuscles = [], 
  showLabels = false 
}: MuscleVisualizationProps) {
  const [viewSide, setViewSide] = useState<'front' | 'back'>('front');

  const getHighlightedMuscles = (muscleGroups: string[]): string[] => {
    const highlighted: string[] = [];
    muscleGroups.forEach(group => {
      const mappedMuscles = muscleGroupMap[group] || [];
      highlighted.push(...mappedMuscles);
    });
    return highlighted;
  };

  const primaryHighlighted = getHighlightedMuscles(targetMuscles);
  const secondaryHighlighted = getHighlightedMuscles(secondaryMuscles);

  const getMuscleColor = (muscleId: string): string => {
    if (primaryHighlighted.includes(muscleId)) return Colors.error;
    if (secondaryHighlighted.includes(muscleId)) return Colors.warning;
    return Colors.border;
  };

  const getMuscleOpacity = (muscleId: string): number => {
    if (primaryHighlighted.includes(muscleId)) return 0.8;
    if (secondaryHighlighted.includes(muscleId)) return 0.5;
    return 0.2;
  };

  const renderBody = () => {
    const muscleGroups = viewSide === 'front' ? frontMuscleGroups : backMuscleGroups;
    
    return (
      <Svg width={svgWidth} height={svgHeight} viewBox="0 0 360 400">
        {/* Body outline */}
        <Path
          d="M 180 40 Q 140 50 130 80 L 120 100 Q 110 110 115 140 L 120 250 Q 130 260 140 260 L 150 340 Q 155 380 160 380 L 165 380 Q 170 380 175 340 L 180 280 L 185 340 Q 190 380 195 380 L 200 380 Q 205 380 210 340 L 220 260 Q 230 260 240 250 L 245 140 Q 250 110 240 100 L 230 80 Q 220 50 180 40 Z"
          fill={Colors.surface}
          stroke={Colors.textSecondary}
          strokeWidth="2"
        />
        
        {/* Head */}
        <Circle cx="180" cy="35" r="25" fill={Colors.surface} stroke={Colors.textSecondary} strokeWidth="2" />
        
        {/* Muscle groups */}
        {muscleGroups.map((muscle) => (
          <G key={muscle.id}>
            <Path
              d={muscle.path}
              fill={getMuscleColor(muscle.id)}
              fillOpacity={getMuscleOpacity(muscle.id)}
              stroke={getMuscleColor(muscle.id)}
              strokeWidth="1"
            />
            {showLabels && (primaryHighlighted.includes(muscle.id) || secondaryHighlighted.includes(muscle.id)) && (
              <Text
                x={muscle.labelPosition.x}
                y={muscle.labelPosition.y}
                fill={Colors.text}
                fontSize="12"
                textAnchor="middle"
              >
                {muscle.name}
              </Text>
            )}
          </G>
        ))}
      </Svg>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.toggleContainer}>
        <TouchableOpacity
          style={[styles.toggleButton, viewSide === 'front' && styles.toggleButtonActive]}
          onPress={() => setViewSide('front')}
        >
          <Text style={[styles.toggleText, viewSide === 'front' && styles.toggleTextActive]}>
            앞면
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.toggleButton, viewSide === 'back' && styles.toggleButtonActive]}
          onPress={() => setViewSide('back')}
        >
          <Text style={[styles.toggleText, viewSide === 'back' && styles.toggleTextActive]}>
            뒷면
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bodyContainer}>
        {renderBody()}
      </View>

      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendColor, { backgroundColor: Colors.error }]} />
          <Text style={styles.legendText}>주요 근육</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendColor, { backgroundColor: Colors.warning }]} />
          <Text style={styles.legendText}>보조 근육</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  toggleContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    backgroundColor: Colors.surface,
    borderRadius: 8,
    padding: 4,
  },
  toggleButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 6,
  },
  toggleButtonActive: {
    backgroundColor: Colors.primary,
  },
  toggleText: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  toggleTextActive: {
    color: '#FFFFFF',
  },
  bodyContainer: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  legend: {
    flexDirection: 'row',
    marginTop: 20,
    gap: 20,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  legendColor: {
    width: 16,
    height: 16,
    borderRadius: 4,
  },
  legendText: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
});
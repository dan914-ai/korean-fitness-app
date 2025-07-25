import React from 'react';
import { View, Dimensions } from 'react-native';
import { PieChart as RNPieChart } from 'react-native-chart-kit';
import { Colors } from '../../constants/colors';

interface Props {
  data: any[];
  height?: number;
  accessor?: string;
  backgroundColor?: string;
  paddingLeft?: string;
  center?: number[];
  absolute?: boolean;
  hasLegend?: boolean;
}

const screenWidth = Dimensions.get('window').width;

export default function PieChart({
  data,
  height = 220,
  accessor = 'count',
  backgroundColor = 'transparent',
  paddingLeft = '15',
  center = [10, 50],
  absolute = false,
  hasLegend = true,
}: Props) {
  const chartConfig = {
    backgroundGradientFrom: Colors.surface,
    backgroundGradientFromOpacity: 1,
    backgroundGradientTo: Colors.surface,
    backgroundGradientToOpacity: 1,
    color: (opacity = 1) => Colors.text + Math.floor(opacity * 255).toString(16).padStart(2, '0'),
    strokeWidth: 2,
    barPercentage: 0.5,
    useShadowColorFromDataset: false,
  };

  return (
    <View>
      <RNPieChart
        data={data}
        width={screenWidth - 32}
        height={height}
        chartConfig={chartConfig}
        accessor={accessor}
        backgroundColor={backgroundColor}
        paddingLeft={paddingLeft}
        center={center}
        absolute={absolute}
        hasLegend={hasLegend}
        style={{
          marginVertical: 8,
          borderRadius: 16,
        }}
      />
    </View>
  );
}
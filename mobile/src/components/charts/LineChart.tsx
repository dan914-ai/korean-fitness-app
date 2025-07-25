import React from 'react';
import { View, Dimensions } from 'react-native';
import { LineChart as RNLineChart } from 'react-native-chart-kit';
import { Colors } from '../../constants/colors';
import { ChartConfig } from '../../types';

interface Props {
  data: any;
  title?: string;
  yAxisSuffix?: string;
  chartConfig?: Partial<ChartConfig>;
  height?: number;
  withDots?: boolean;
  withInnerLines?: boolean;
  withOuterLines?: boolean;
  withVerticalLines?: boolean;
  withHorizontalLines?: boolean;
}

const screenWidth = Dimensions.get('window').width;

export default function LineChart({
  data,
  yAxisSuffix = '',
  chartConfig,
  height = 220,
  withDots = true,
  withInnerLines = true,
  withOuterLines = true,
  withVerticalLines = true,
  withHorizontalLines = true,
}: Props) {
  const defaultChartConfig: ChartConfig = {
    backgroundGradientFrom: Colors.surface,
    backgroundGradientFromOpacity: 1,
    backgroundGradientTo: Colors.surface,
    backgroundGradientToOpacity: 1,
    color: (opacity = 1) => Colors.primary + Math.floor(opacity * 255).toString(16).padStart(2, '0'),
    strokeWidth: 2,
    barPercentage: 0.7,
    useShadowColorFromDataset: false,
    decimalPlaces: 0,
    ...chartConfig,
  };

  return (
    <View>
      <RNLineChart
        data={data}
        width={screenWidth - 32}
        height={height}
        yAxisSuffix={yAxisSuffix}
        chartConfig={defaultChartConfig}
        style={{
          marginVertical: 8,
          borderRadius: 16,
        }}
        withDots={withDots}
        withInnerLines={withInnerLines}
        withOuterLines={withOuterLines}
        withVerticalLines={withVerticalLines}
        withHorizontalLines={withHorizontalLines}
        bezier
      />
    </View>
  );
}
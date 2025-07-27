import React from 'react';
import { View, Dimensions } from 'react-native';
import { BarChart as RNBarChart } from 'react-native-chart-kit';
import { Colors } from '../../constants/colors';
import { ChartConfig } from '../../types';

interface Props {
  data: any;
  yAxisSuffix?: string;
  yAxisLabel?: string;
  chartConfig?: Partial<ChartConfig>;
  height?: number;
  showBarTops?: boolean;
  showValuesOnTopOfBars?: boolean;
  withHorizontalLabels?: boolean;
  withVerticalLabels?: boolean;
}

const screenWidth = Dimensions.get('window').width;

export default function BarChart({
  data,
  yAxisSuffix = '',
  yAxisLabel = '',
  chartConfig,
  height = 220,
  showBarTops = true,
  showValuesOnTopOfBars = false,
  withHorizontalLabels = true,
  withVerticalLabels = true,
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
      <RNBarChart
        data={data}
        width={screenWidth - 32}
        height={height}
        yAxisSuffix={yAxisSuffix}
        yAxisLabel={yAxisLabel}
        chartConfig={defaultChartConfig}
        style={{
          marginVertical: 8,
          borderRadius: 16,
        }}
        showBarTops={showBarTops}
        showValuesOnTopOfBars={showValuesOnTopOfBars}
        withHorizontalLabels={withHorizontalLabels}
        withVerticalLabels={withVerticalLabels}
      />
    </View>
  );
}
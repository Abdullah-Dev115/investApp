import * as React from 'react';
import { useEffect, useState } from 'react';
import { Dimensions, Text, TouchableOpacity, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import LineChart from 'react-native-simple-line-chart';

const AnimatedLineChart = Animated.createAnimatedComponent(LineChart);

type TimePeriod = '24H' | '1W' | '1M' | '3M' | '6M' | '1Y' | 'All';

interface ChartDataPoint {
  y: number;
  x: number;
  extraData: {
    formattedValue: string;
    formattedTime: string;
    date?: number;
  };
}

const ChartPeriodButton = ({
  title,
  isActive,
  onPress,
}: {
  title: string;
  isActive: boolean;
  onPress: () => void;
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      className={`rounded-3xl border px-4 py-1 ${
        isActive ? 'border-white bg-white/20' : 'border-white/20 bg-white/5'
      }`}>
      <Text
        className={`font-IBM-Medium text-sm ${
          isActive ? 'text-white' : 'text-white/70'
        }`}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

// Mock Data by AI
const chartDataSets: Record<TimePeriod, ChartDataPoint[]> = {
  '24H': [
    {
      y: 24,
      x: new Date('2024-01-01T00:00').getTime(),
      extraData: { formattedValue: '519,200 ﷼', formattedTime: '00:00' },
    },
    {
      y: 25,
      x: new Date('2024-01-01T04:00').getTime(),
      extraData: { formattedValue: '520,100 ﷼', formattedTime: '04:00' },
    },
    {
      y: 23,
      x: new Date('2024-01-01T08:00').getTime(),
      extraData: { formattedValue: '518,500 ﷼', formattedTime: '08:00' },
    },
    {
      y: 26,
      x: new Date('2024-01-01T12:00').getTime(),
      extraData: { formattedValue: '521,300 ﷼', formattedTime: '12:00' },
    },
    {
      y: 28,
      x: new Date('2024-01-01T16:00').getTime(),
      extraData: { formattedValue: '523,100 ﷼', formattedTime: '16:00' },
    },
    {
      y: 27,
      x: new Date('2024-01-01T20:00').getTime(),
      extraData: { formattedValue: '522,400 ﷼', formattedTime: '20:00' },
    },
    {
      y: 26,
      x: new Date('2024-01-01T23:59').getTime(),
      extraData: { formattedValue: '550,800 ﷼', formattedTime: '23:59' },
    },
  ],
  '1W': [
    {
      y: 20,
      x: new Date('2024-01-01').getTime(),
      extraData: { formattedValue: '515,000 ﷼', formattedTime: 'Mon' },
    },
    {
      y: 22,
      x: new Date('2024-01-02').getTime(),
      extraData: { formattedValue: '517,200 ﷼', formattedTime: 'Tue' },
    },
    {
      y: 25,
      x: new Date('2024-01-03').getTime(),
      extraData: { formattedValue: '520,100 ﷼', formattedTime: 'Wed' },
    },
    {
      y: 23,
      x: new Date('2024-01-04').getTime(),
      extraData: { formattedValue: '518,500 ﷼', formattedTime: 'Thu' },
    },
    {
      y: 27,
      x: new Date('2024-01-05').getTime(),
      extraData: { formattedValue: '522,300 ﷼', formattedTime: 'Fri' },
    },
    {
      y: 29,
      x: new Date('2024-01-06').getTime(),
      extraData: { formattedValue: '524,800 ﷼', formattedTime: 'Sat' },
    },
    {
      y: 26,
      x: new Date('2024-01-07').getTime(),
      extraData: { formattedValue: '521,600 ﷼', formattedTime: 'Sun' },
    },
  ],
  '1M': [
    {
      y: 15,
      x: new Date('2024-01-01').getTime(),
      extraData: { formattedValue: '510,000 ﷼', formattedTime: 'Jan 1' },
    },
    {
      y: 18,
      x: new Date('2024-01-08').getTime(),
      extraData: { formattedValue: '513,200 ﷼', formattedTime: 'Jan 8' },
    },
    {
      y: 22,
      x: new Date('2024-01-15').getTime(),
      extraData: { formattedValue: '517,500 ﷼', formattedTime: 'Jan 15' },
    },
    {
      y: 25,
      x: new Date('2024-01-22').getTime(),
      extraData: { formattedValue: '520,800 ﷼', formattedTime: 'Jan 22' },
    },
    {
      y: 26,
      x: new Date('2024-01-29').getTime(),
      extraData: { formattedValue: '521,900 ﷼', formattedTime: 'Jan 29' },
    },
  ],
  '3M': [
    {
      y: 10,
      x: new Date('2023-11-01').getTime(),
      extraData: { formattedValue: '495,000 ﷼', formattedTime: 'Nov' },
    },
    {
      y: 15,
      x: new Date('2023-12-01').getTime(),
      extraData: { formattedValue: '508,500 ﷼', formattedTime: 'Dec' },
    },
    {
      y: 32,
      x: new Date('2023-12-15').getTime(),
      extraData: { formattedValue: '532,500 ﷼', formattedTime: 'Dec 15' },
    },
    {
      y: 26,
      x: new Date('2024-01-01').getTime(),
      extraData: { formattedValue: '521,300 ﷼', formattedTime: 'Jan' },
    },
  ],
  '6M': [
    {
      y: 5,
      x: new Date('2023-08-01').getTime(),
      extraData: { formattedValue: '475,000 ﷼', formattedTime: 'Aug' },
    },
    {
      y: 8,
      x: new Date('2023-09-01').getTime(),
      extraData: { formattedValue: '485,200 ﷼', formattedTime: 'Sep' },
    },
    {
      y: 12,
      x: new Date('2023-10-01').getTime(),
      extraData: { formattedValue: '492,800 ﷼', formattedTime: 'Oct' },
    },
    {
      y: 10,
      x: new Date('2023-11-01').getTime(),
      extraData: { formattedValue: '490,100 ﷼', formattedTime: 'Nov' },
    },
    {
      y: 15,
      x: new Date('2023-12-01').getTime(),
      extraData: { formattedValue: '505,600 ﷼', formattedTime: 'Dec' },
    },
    {
      y: 26,
      x: new Date('2024-01-01').getTime(),
      extraData: { formattedValue: '521,300 ﷼', formattedTime: 'Jan' },
    },
  ],
  '1Y': [
    {
      y: 3,
      x: new Date('2023-02-01').getTime(),
      extraData: { formattedValue: '450,000 ﷼', formattedTime: 'Feb 23' },
    },
    {
      y: 5,
      x: new Date('2023-05-01').getTime(),
      extraData: { formattedValue: '465,500 ﷼', formattedTime: 'May 23' },
    },
    {
      y: 8,
      x: new Date('2023-08-01').getTime(),
      extraData: { formattedValue: '480,200 ﷼', formattedTime: 'Aug 23' },
    },
    {
      y: 12,
      x: new Date('2023-11-01').getTime(),
      extraData: { formattedValue: '495,800 ﷼', formattedTime: 'Nov 23' },
    },
    {
      y: 26,
      x: new Date('2024-01-01').getTime(),
      extraData: { formattedValue: '521,300 ﷼', formattedTime: 'Jan 24' },
    },
  ],
  All: [
    {
      y: 1,
      x: new Date('2020-01-01').getTime(),
      extraData: { formattedValue: '100,000 ﷼', formattedTime: '2020' },
    },
    {
      y: 3,
      x: new Date('2021-01-01').getTime(),
      extraData: { formattedValue: '250,000 ﷼', formattedTime: '2021' },
    },
    {
      y: 8,
      x: new Date('2022-01-01').getTime(),
      extraData: { formattedValue: '380,000 ﷼', formattedTime: '2022' },
    },
    {
      y: 15,
      x: new Date('2023-01-01').getTime(),
      extraData: { formattedValue: '465,000 ﷼', formattedTime: '2023' },
    },
    {
      y: 26,
      x: new Date('2024-01-01').getTime(),
      extraData: { formattedValue: '521,300 ﷼', formattedTime: '2024' },
    },
  ],
};

export default function MainChart() {
  const [selectedPeriod, setSelectedPeriod] = useState<TimePeriod>('1M');
  const [chartData, setChartData] = useState<ChartDataPoint[]>(
    chartDataSets['1M'],
  );

  const opacity = useSharedValue(0);
  const translateY = useSharedValue(50);
  const scaleY = useSharedValue(0);

  const handlePeriodChange = (period: TimePeriod) => {
    setSelectedPeriod(period);
    setChartData(chartDataSets[period]);
  };

  useEffect(() => {
    const startAnimation = () => {
      opacity.value = withTiming(1, {
        duration: 600,
        easing: Easing.out(Easing.quad),
      });

      translateY.value = withTiming(0, {
        duration: 600,
        easing: Easing.out(Easing.quad),
      });

      scaleY.value = withDelay(
        200,
        withTiming(1, {
          duration: 1200,
          easing: Easing.out(Easing.cubic),
        }),
      );
    };

    const timer = setTimeout(startAnimation, 100);
    return () => clearTimeout(timer);
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
      transform: [{ translateY: translateY.value }, { scaleY: scaleY.value }],
    };
  });

  const containerStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
      transform: [{ translateY: translateY.value }],
    };
  });

  const periods: TimePeriod[] = ['24H', '1W', '1M', '3M', '6M', '1Y', 'All'];

  return (
    <GestureHandlerRootView style={{ direction: 'ltr' }}>
      <Animated.View style={containerStyle}>
        <View style={{ overflow: 'hidden' }}>
          <Animated.View
            style={[
              {
                transformOrigin: 'bottom',
              },
              animatedStyle,
            ]}>
            <LineChart
              lines={[
                {
                  data: chartData,
                  leadingOpacity: '1',
                  activePointConfig: {
                    animateTransition: true,
                    color: 'white',
                    showVerticalLine: true,
                    verticalLineOpacity: 0.5,
                    borderColor: '#344382',
                  },
                  lineColor: 'white',
                  curve: 'linear',
                  lineWidth: 1.5,
                  endPointConfig: {
                    color: 'white',
                    radius: 5,
                    animated: true,
                  },
                  activePointComponent: point => {
                    return (
                      <View className="rounded-xl border border-primary-200/25 bg-primary-200/20 p-2">
                        <Text className="font-IBM-Medium text-sm text-white">
                          {point?.extraData?.formattedValue}
                        </Text>
                        <Text className="font-IBM-Medium text-sm text-white/80">
                          {point?.extraData?.formattedTime}
                        </Text>
                      </View>
                    );
                  },
                },
              ]}
              backgroundColor={undefined}
              height={200}
              width={Dimensions.get('screen').width}
              extraConfig={{
                animationConfig: {
                  duration: 800,
                  animationType: 'transitionUniform',
                },
              }}
            />
            <View className="mb-2 mt-4 flex flex-row flex-wrap items-center justify-center gap-1">
              {periods.map(period => (
                <ChartPeriodButton
                  key={period}
                  title={period}
                  isActive={selectedPeriod === period}
                  onPress={() => handlePeriodChange(period)}
                />
              ))}
            </View>
          </Animated.View>
        </View>
      </Animated.View>
    </GestureHandlerRootView>
  );
}

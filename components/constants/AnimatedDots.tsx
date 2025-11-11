import { Dimensions } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedStyle,
} from 'react-native-reanimated';

const { width: screenWidth } = Dimensions.get('window');

export const AnimatedDots = ({
  index,
  scrollX,
  totalDots,
}: {
  index: number;
  scrollX: Animated.SharedValue<number>;
  totalDots: number;
}) => {
  const animatedStyle = useAnimatedStyle(() => {
    const inputRange = [
      (index - 1) * (screenWidth - 32),
      index * (screenWidth - 32),
      (index + 1) * (screenWidth - 32),
    ];

    const width = interpolate(scrollX.value, inputRange, [12, 24, 12], 'clamp');

    const opacity = interpolate(
      scrollX.value,
      inputRange,
      [0.4, 1, 0.4],
      'clamp',
    );

    const scale = interpolate(
      scrollX.value,
      inputRange,
      [0.8, 1, 0.8],
      'clamp',
    );

    const colorProgress = interpolate(
      scrollX.value,
      inputRange,
      [0, 1, 0],
      'clamp',
    );

    return {
      width,
      opacity,
      backgroundColor: colorProgress > 0.5 ? '#4e64c3' : '#e6e9f9',
      transform: [{ scale }],
    };
  });

  return (
    <Animated.View
      style={[
        {
          height: 9,
          borderRadius: 6,
          marginHorizontal: 1,
        },
        animatedStyle,
      ]}
    />
  );
};

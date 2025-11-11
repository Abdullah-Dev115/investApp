import { LightGradiant, onBoard1, onBoard2 } from '@/constants/images';
import {
  Dimensions,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import LanguageSwitcher from '@/components/constants/LanguageSwitcher';
import { useLanguage } from '@/lib/useLanguageContext';
import { router } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Animated, {
  interpolate,
  SharedValue,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/constants/Colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const AnimatedDot = ({
  index,
  scrollX,
}: {
  index: number;
  scrollX: SharedValue<number>;
}) => {
  const animatedStyle = useAnimatedStyle(() => {
    const inputRange = [
      (index - 1) * SCREEN_WIDTH,
      index * SCREEN_WIDTH,
      (index + 1) * SCREEN_WIDTH,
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
      backgroundColor: colorProgress > 0.5 ? Colors.primary[500] : '#737373',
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

export default function HomeScreen() {
  const { t } = useTranslation();
  const { language } = useLanguage();

  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollX = useSharedValue(0);

  const handleScroll = useAnimatedScrollHandler({
    onScroll: event => {
      scrollX.value = event.contentOffset.x;
    },
  });

  const handleMomentumScrollEnd = (
    e: NativeSyntheticEvent<NativeScrollEvent>,
  ) => {
    const newIndex = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
    setCurrentIndex(newIndex);
  };

  const onboardingData = [
    {
      id: 1,
      image: (
        <View className="w-full flex-1 items-center justify-start pt-1">
          <View className="aspect-square w-full items-center justify-center">
            <Image
              source={onBoard1}
              className="h-[350px] w-[100%]"
              resizeMode="contain"
            />
          </View>
          <Text className="mt-6 py-4 text-center font-IBM-Bold text-4xl text-primary-500">
            {t('onboarding.stage1.title')}
          </Text>
          <Text className="px-4 text-center font-IBM-Medium text-base text-gray-400">
            {t('onboarding.stage1.description')}
          </Text>
        </View>
      ),
    },
    {
      id: 2,
      image: (
        <View className="w-full flex-1 items-center justify-start pt-1">
          <View className="aspect-square w-full items-center justify-center">
            <Image
              source={onBoard2}
              className="h-[340px] w-[90%]"
              resizeMode="contain"
            />
          </View>
          <Text className="px-4 py-4 text-center font-IBM-Bold text-4xl text-primary-500">
            {t('onboarding.stage2.title')}
          </Text>
          <Text className="px-8 text-center font-IBM-Medium text-base text-gray-400">
            {t('onboarding.stage2.description')}
          </Text>
        </View>
      ),
    },
  ];

  return (
    <>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView className="relative flex-1">
        {/* Background Gradient */}
        <Image
          source={LightGradiant}
          className="absolute inset-0 left-0 right-0 top-0 opacity-30"
        />

        <View className="absolute left-0 right-0 top-0 z-10">
          <LanguageSwitcher />
        </View>

        <Animated.FlatList
          data={onboardingData}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          keyExtractor={item => item.id.toString()}
          onMomentumScrollEnd={handleMomentumScrollEnd}
          onScroll={handleScroll}
          scrollEventThrottle={16}
          renderItem={({ item }) => (
            <>
              <View
                style={{ width: SCREEN_WIDTH }}
                className="relative flex h-full flex-col items-center">
                <View className="mt-10 w-full flex-1 items-center justify-start">
                  {item.image}
                </View>
              </View>
            </>
          )}
        />

        <View className="absolute bottom-0 left-0 right-0 z-10 gap-2 px-8 pb-8">
          <View
            className={`flex-row items-center justify-center py-6 ${
              language === 'en' ? 'flex-row' : 'flex-row-reverse'
            }`}>
            {onboardingData.map((_, index) => (
              <AnimatedDot key={index} index={index} scrollX={scrollX} />
            ))}
          </View>

          {/* Register Button */}
          <TouchableOpacity
            onPress={() => {
              router.push('/register-individual');
            }}
            activeOpacity={0.5}
            className="w-full rounded-3xl bg-primary-200 py-4">
            <Text className="text-center font-IBM-SemiBold text-lg text-primary-600">
              {t('onboarding.iamNewtoInvestApp')}
            </Text>
          </TouchableOpacity>

          {/* Sign In Button */}
          <TouchableOpacity
            onPress={() => {
              router.push('/sign-in');
            }}
            activeOpacity={0.5}
            className="w-full rounded-3xl bg-primary-500 py-4">
            <Text className="text-center font-IBM-SemiBold text-lg text-white">
              {t('onboarding.alreadyHaveAccount')}
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </>
  );
}

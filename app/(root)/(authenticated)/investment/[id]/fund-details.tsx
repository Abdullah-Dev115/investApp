import { AnimatedDots } from '@/components/constants/AnimatedDots';
import Loader from '@/components/constants/Loader';
import { FundTabs } from '@/components/ui/FundTabs';
import { Button } from '@/components/ui/rnr/button';
import { Progress } from '@/components/ui/rnr/progress';
import { Colors } from '@/constants/Colors';
import { ChevronLeft, ChevronRight, FileChart, Riyal } from '@/constants/icons';
import { gradiantLogoLow850 } from '@/constants/images';
import { useAuthStore } from '@/lib/authStore';
import {
  WIDGET_CONTAINER_CLASS,
  WIDGET_CONTAINER_SHADOW,
} from '@/lib/constants';
import useOpportunitiesStore, {
  OpportunitiesData,
} from '@/lib/opportunitiesStore';
import { useLanguage } from '@/lib/useLanguageContext';
import { progressPercentage } from '@/lib/utils';
import { router, useLocalSearchParams } from 'expo-router';

import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Alert,
  Dimensions,
  FlatList,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { runOnJS, useSharedValue } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width: screenWidth } = Dimensions.get('window');

const FundDetails = () => {
  const { t } = useTranslation();
  const { id } = useLocalSearchParams();
  const { language } = useLanguage();
  const { isAuthenticated } = useAuthStore();
  const { getOpportunityById, isLoadingOpportunitiesData } =
    useOpportunitiesStore();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [fundData, setFundData] = useState<OpportunitiesData | null>(null);

  const scrollX = useSharedValue(0);

  useEffect(() => {
    if (id && typeof id === 'string') {
      const data = getOpportunityById(id);
      if (data) {
        setFundData(data);
      } else {
        Alert.alert(
          'Fund Not Found',
          'The requested fund could not be found.',
          [
            {
              text: 'OK',
              onPress: () => router.back(),
            },
          ],
        );
      }
    }
  }, [id, getOpportunityById]);

  const updateCurrentIndex = (newIndex: number) => {
    setCurrentIndex(newIndex);
  };

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = e.nativeEvent.contentOffset.x;
    scrollX.value = offsetX;

    const newIndex = Math.round(offsetX / (screenWidth - 32));
    runOnJS(updateCurrentIndex)(newIndex);
  };

  if (isLoadingOpportunitiesData || !fundData) {
    return (
      <SafeAreaView className="h-full flex-1 items-center justify-center bg-black/50">
        <Loader width={75} height={75} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="bg-primary-50/50 h-full flex-1">
      <Image
        source={gradiantLogoLow850}
        style={styles.upperGradient}
        className="w-full rounded-b-[30px]"
        resizeMode="cover"
      />

      <TouchableOpacity
        onPress={() => {
          router.back();
        }}
        style={{
          position: 'absolute',
          top: 70,
          ...(language === 'ar' ? { right: 25 } : { left: 25 }),
          zIndex: 3,
        }}
        className="flex size-10 items-center justify-center rounded-full border border-white/20 bg-gray-400/60 p-2">
        {language === 'ar' ? (
          <ChevronRight width={16} height={16} color="white" />
        ) : (
          <ChevronLeft width={16} height={16} color="white" />
        )}
      </TouchableOpacity>

      <View style={styles.fundImagesContainer}>
        <View className="relative aspect-video w-full overflow-hidden rounded-3xl border border-primary-300">
          <FlatList
            horizontal
            data={fundData.opportunityDetailsImages.map((image, index) => ({
              id: index + 1,
              image,
              title: `${fundData.opportunityTitle} ${index + 1}`,
            }))}
            onScroll={handleScroll}
            scrollEventThrottle={16}
            renderItem={({ item }) => (
              <View style={{ width: screenWidth - 32 }}>
                <Image
                  source={item.image}
                  className="h-full w-full object-cover"
                />
              </View>
            )}
            keyExtractor={item => item.id.toString()}
            showsHorizontalScrollIndicator={false}
            pagingEnabled={true}
            snapToInterval={screenWidth - 32}
            decelerationRate="fast"
            snapToAlignment="start"
          />

          <View className="absolute bottom-4 left-1/2 flex -translate-x-1/2 flex-row items-center justify-center">
            {fundData.opportunityDetailsImages.map((_, index) => (
              <AnimatedDots
                key={index}
                index={index}
                scrollX={scrollX}
                totalDots={fundData.opportunityDetailsImages.length}
              />
            ))}
          </View>
        </View>
      </View>

      <ScrollView
        style={{
          marginTop: 230,
        }}
        showsVerticalScrollIndicator={false}>
        <View
          style={WIDGET_CONTAINER_SHADOW}
          className={`mx-4 mt-2 flex flex-col gap-4 p-6 ${WIDGET_CONTAINER_CLASS}`}>
          {/* Fund Name */}
          <Text
            style={{ textAlign: 'left' }}
            className="font-IBM-SemiBold text-2xl">
            {fundData.opportunityTitle}
          </Text>

          {/* Fund Type */}
          <View className="flex flex-row gap-1.5">
            <View className="flex size-9 items-center justify-center rounded-xl bg-primary-500 p-2.5">
              <FileChart width={15} height={15} color="white" />
            </View>
            <View className="flex-1 items-start">
              <Text className="font-IBM-Medium text-xs text-gray-400">
                {fundData.opportunityType}
              </Text>
              <Text className="font-IBM-Medium text-lg/6 text-black">
                {fundData.opportunityTitle}
              </Text>
            </View>
          </View>

          <View className="mt-2 flex flex-col">
            <View className="flex flex-row justify-between">
              <View className="flex flex-row items-center gap-1">
                <Text className="font-IBM-Regular text-sm text-gray-500">
                  {t('investment.fundDetails.obtainedAmount')}
                </Text>
                <View className="flex flex-row items-center gap-1">
                  <Text className="font-IBM-SemiBold text-base text-primary-500">
                    {fundData.opportunityCurrentAmount.toLocaleString()}
                  </Text>
                  <Riyal width={12} height={12} color={Colors.primary[700]} />
                </View>
              </View>

              <Text className="font-IBM-Medium text-sm text-primary-500">
                {progressPercentage(
                  fundData.opportunityCurrentAmount,
                  fundData.unitsCount * fundData.unitPrice,
                )}
                %
              </Text>
            </View>
            <Progress
              value={progressPercentage(
                fundData.opportunityCurrentAmount,
                fundData.unitsCount * fundData.unitPrice,
              )}
              className="mt-2 h-2"
            />
          </View>
        </View>

        <View className="mt-4">
          <FundTabs fundData={fundData} />
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {isAuthenticated && (
        <View style={styles.investButtonContainer}>
          <Button
            variant={'investAppDefault'}
            disabled={fundData.opportunityStatus === 'Completed'}
            className="native:h-14 flex flex-row items-center justify-center rounded-2xl bg-primary-500"
            onPress={() => {
              router.push({
                pathname: '/investment/[id]/invest/invest',
                params: {
                  id: fundData.opportunityId,
                  expectedReturn: fundData.expectedReturn,
                  opportunityTitle: fundData.opportunityTitle,
                  opportunityType: fundData.opportunityType,
                  unitPrice: fundData.unitPrice,
                  minimumInvestmentAmount: fundData.minimumInvestmentAmount,
                  unitsRemaining: fundData.unitsRemaining,
                },
              });
            }}>
            <Text className="font-IBM-SemiBold text-base text-white">
              {fundData.opportunityStatus === 'Completed'
                ? t('investment.fundDetails.completed')
                : t('investment.fundDetails.invest')}
            </Text>
          </Button>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  upperGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    minHeight: 120,
    maxHeight: 280,
    zIndex: 1,
  },
  backButton: {
    position: 'absolute',
    top: 70,
    zIndex: 3,
  },
  fundImagesContainer: {
    position: 'absolute',
    top: 60,
    left: 16,
    right: 16,
    zIndex: 2,
  },
  investButtonContainer: {
    position: 'absolute',
    bottom: -10,
    left: 0,
    right: 0,
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    paddingBottom: 30,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
});

export default FundDetails;

import BannerSkeletion from '@/components/skeleton/BannerSkeletion';
import InvestmentCardSkeleton from '@/components/skeleton/InvestmentCardSkeleton';
import AnbFundBanner from '@/components/ui/InvestAppFundBanner';
import Card from '@/components/ui/card';
import { Button } from '@/components/ui/rnr/button';
import { NotificationBell, User } from '@/constants/icons';
import { useAuthStore } from '@/lib/authStore';
import useOpportunitiesStore from '@/lib/opportunitiesStore';
import { router } from 'expo-router';
import { Bookmark } from 'lucide-react-native';
import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
  FlatList,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const UserHeader = () => {
  const { t } = useTranslation();
  const { user } = useAuthStore();

  return (
    <View className="mx-4 flex flex-row items-center justify-between px-2 py-2">
      <TouchableOpacity
        onPress={() => router.push('/(root)/(authenticated)/settings')}
        className="flex flex-row items-center gap-2">
        <View className="size-14 items-center justify-center rounded-full bg-primary-700">
          <User width={26} height={26} color="white" />
        </View>
        <View>
          <Text className="font-IBM-SemiBold text-lg text-gray-900">
            {t('investment.card.welcome', {
              name: user?.firstName,
            })}
          </Text>
        </View>
      </TouchableOpacity>

      <View className="flex flex-row items-center gap-2 pe-4">
        <TouchableOpacity>
          <Bookmark width={20} height={20} color="black" />
        </TouchableOpacity>
        <TouchableOpacity>
          <NotificationBell width={20} height={20} color="black" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const InvestmentScreen = () => {
  const { t } = useTranslation();

  const {
    allOpportunitiesData,
    isLoadingOpportunitiesData,
    opportunitiesDataErrors,
    getOpportunitiesData,
  } = useOpportunitiesStore();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    getOpportunitiesData();
  }, [getOpportunitiesData]);

  const handleCardPress = (fundId: string) => {
    router.push(`/(root)/(authenticated)/investment/${fundId}/fund-details`);
  };

  if (isLoadingOpportunitiesData) {
    return (
      <SafeAreaView className="bg-primary-50/50 flex-1 px-4">
        {isAuthenticated && <BannerSkeletion />}

        <ScrollView showsVerticalScrollIndicator={false}>
          {Array.from({ length: 3 }).map((_, index) => (
            <InvestmentCardSkeleton key={index} />
          ))}
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (opportunitiesDataErrors && allOpportunitiesData.length === 0) {
    return (
      <SafeAreaView className="bg-primary-50/50 flex-1 items-center justify-center px-4">
        <Text className="text-center font-IBM-SemiBold text-lg text-gray-900">
          Error Loading Opportunities
        </Text>
        <Text className="mt-2 text-center font-IBM-Regular text-sm text-gray-600">
          {opportunitiesDataErrors}
        </Text>
        <Button
          className="mt-2"
          variant="investAppDefault"
          onPress={() => {
            getOpportunitiesData();
          }}>
          <Text className="font-IBM-SemiBold text-sm text-white">
            {t('investment.card.refresh')}
          </Text>
        </Button>
      </SafeAreaView>
    );
  }

  const banners = [
    {
      title: 'Anb Fund',
      content: <AnbFundBanner />,
    },
  ];

  return (
    <SafeAreaView className="bg-primary-50/50 flex-1">
      <ScrollView showsVerticalScrollIndicator={false}>
        {isAuthenticated && (
          <>
            <UserHeader />

            <FlatList
              data={banners}
              contentContainerStyle={{ paddingRight: 5 }}
              renderItem={({ item }) => (
                <View className="mx-4 mt-auto">{item.content}</View>
              )}
              keyExtractor={item => item.title}
              horizontal
              bounces={false}
              showsHorizontalScrollIndicator={false}
              contentContainerClassName="px-4 pe-4"
            />
          </>
        )}
        <View className="space-y-4 px-4 pt-4">
          <Text
            style={{ textAlign: 'left' }}
            className="font-IBM-Bold text-lg text-gray-900 ">
            {t('investment.card.title')}
          </Text>

          {allOpportunitiesData.map(opportunity => (
            <View key={opportunity.opportunityId} className="mt-2">
              <Card
                image={opportunity.opportunityImages[0]}
                status={opportunity.opportunityStatus}
                startInvestmentDate={opportunity.startInvestmentDate}
                startInvestmentTime={opportunity.startInvestmentTime}
                fundName={opportunity.opportunityTitle}
                city={opportunity.opportunityLocation}
                fundPeriod={opportunity.opportunityPeriod}
                unitPrice={opportunity.unitPrice}
                expectedReturn={opportunity.expectedReturn}
                unitCount={opportunity.unitsCount}
                onPress={() => handleCardPress(opportunity.opportunityId)}
              />
            </View>
          ))}

          <View style={{ height: 100 }} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default InvestmentScreen;

import MapMarker from '@/assets/icons/FiRrMarker';
import {
  Budget,
  CalendarClock,
  CheckCircle,
  Clock,
  Growth,
} from '@/constants/icons';
import { useAuthStore } from '@/lib/authStore';
import { useLanguage } from '@/lib/useLanguageContext';
import { Bookmark } from 'lucide-react-native';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Image, ImageSourcePropType, View } from 'react-native';
import { Badge } from './rnr/badge';
import { Button } from './rnr/button';
import { Text, TextClassContext } from './rnr/text';
import { Colors } from '@/constants/Colors';

interface CardInfoProps {
  icon: React.ReactNode | any;
  title: string;
  value: string;
}

interface CardProps {
  image: ImageSourcePropType;
  startInvestmentDate: string;
  startInvestmentTime: string;
  status: string;
  fundName: string;
  city: string;
  fundPeriod: number;
  unitPrice: number;
  expectedReturn: number;
  unitCount: number;
  onPress: () => void;
}

const CardInfo = ({ icon, title, value }: CardInfoProps) => {
  return (
    <View className="flex-row items-center gap-1.5 rounded-xl">
      <View className="flex items-center justify-center rounded-xl bg-primary-500 p-2.5">
        {icon}
      </View>
      <View className="flex flex-1 flex-col items-start justify-center">
        <Text className="text-xs text-gray-700">{title}</Text>
        <Text className="font-IBM-Bold text-sm text-primary-700">{value}</Text>
      </View>
    </View>
  );
};

const Card = ({
  image,
  startInvestmentDate,
  startInvestmentTime,
  status,
  fundName,
  city,
  fundPeriod,
  unitPrice,
  expectedReturn,
  unitCount,
  onPress,
}: CardProps) => {
  const { language } = useLanguage();
  const { t } = useTranslation();
  const { isAuthenticated } = useAuthStore();

  const getCardBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed':
        return (
          <Badge
            variant="completed"
            className="flex flex-row gap-1.5 rounded-lg">
            <CheckCircle width={14} height={14} color="white" />
            <Text className="font-IBM-Medium text-sm text-white">
              {t('investment.card.cardBadges.successfullyClosed')}
            </Text>
          </Badge>
        );
      case 'active':
        return (
          <Badge
            variant="investment"
            className="flex flex-row gap-1.5 rounded-lg">
            <Growth width={14} height={14} color="white" />
            <Text className="font-IBM-Medium text-sm text-white">
              {t('investment.card.cardBadges.available')}
            </Text>
          </Badge>
        );

      default:
        return (
          <Badge
            variant="settlement"
            className="flex flex-row gap-1.5 rounded-lg">
            <CheckCircle width={14} height={14} color="white" />
            <Text className="font-IBM-Medium text-sm text-white">
              {t('investment.card.cardBadges.closed')}
            </Text>
          </Badge>
        );
    }
  };

  return (
    <View className="mx-auto w-full rounded-3xl border-2 border-gray-300 bg-white p-1">
      <TextClassContext.Provider value="font-IBM-Medium">
        <View className="relative aspect-video w-full rounded-2xl border border-gray-200">
          <Image
            source={image}
            className="absolute inset-0 h-full w-full rounded-2xl object-cover"
          />
          <View
            className={`absolute ${
              language === 'ar' ? 'right-2' : 'left-2'
            } top-2 flex-row items-center justify-center gap-2 rounded-xl border border-white/20 bg-gray-400/40 px-2 py-2`}>
            <MapMarker width={14} height={14} color="white" />
            <Text className="font-IBM-Medium text-sm text-white">{city}</Text>
          </View>
        </View>

        <View className="flex flex-col items-center gap-2 p-2 pt-3">
          {/* Fund Name */}
          <Text className="text-center font-IBM-Bold text-2xl text-gray-900">
            {fundName}
          </Text>

          <View className="flex flex-row flex-wrap items-center justify-center gap-2">
            <Badge
              variant="investmentCard"
              className="flex flex-row gap-1.5 rounded-xl">
              <CalendarClock
                width={14}
                height={14}
                color={Colors.primary[700]}
              />
              <Text className="text-sm text-primary-700">
                {startInvestmentDate}
              </Text>
            </Badge>
            <Badge
              variant="investmentCard"
              className="flex flex-row gap-1.5 rounded-xl">
              <Clock width={14} height={14} color={Colors.primary[700]} />
              <Text className="text-sm text-primary-700">
                {startInvestmentTime}
              </Text>
            </Badge>
            {getCardBadge(status)}
          </View>

          <View className="mt-4 w-full flex-row gap-2 px-6">
            <View className="flex-1 gap-6">
              <CardInfo
                icon={<CalendarClock width={16} height={16} color="white" />}
                title={t('investment.card.cardInfo.fundPeriod')}
                value={`${fundPeriod} ${t('investment.card.cardInfo.months')}`}
              />
              <CardInfo
                icon={<Budget width={16} height={16} color="white" />}
                title={t('investment.card.cardInfo.unitPrice')}
                value={`${unitPrice} ${t('investment.card.cardInfo.riyal')}`}
              />
            </View>

            <View className="flex-1 gap-6">
              <CardInfo
                icon={<Growth width={16} height={16} color="white" />}
                title={t('investment.card.cardInfo.expectedReturn')}
                value={`${expectedReturn}%`}
              />
              <CardInfo
                icon={<Budget width={16} height={16} color="white" />}
                title={t('investment.card.cardInfo.unitCount')}
                value={`${unitCount} ${t('investment.card.cardInfo.unit')}`}
              />
            </View>
          </View>

          <View className="mt-6 flex flex-row items-center justify-center gap-1 ">
            {isAuthenticated ? (
              <>
                <Button
                  onPress={onPress}
                  className="w-[15%] items-center justify-center rounded-2xl bg-primary-500 p-2">
                  <Bookmark
                    width={20}
                    height={20}
                    strokeWidth={2.5}
                    color="white"
                  />
                </Button>
                <Button
                  onPress={onPress}
                  className="w-[85%] items-center justify-center rounded-2xl bg-primary-500 p-2">
                  <Text className="font-IBM-SemiBold text-lg text-white">
                    {t('investment.card.cardInfo.fundDetails')}
                  </Text>
                </Button>
              </>
            ) : (
              <Button
                onPress={onPress}
                className="w-full items-center justify-center rounded-2xl bg-primary-500 p-2">
                <Text className="font-IBM-SemiBold text-lg text-white">
                  {t('investment.card.cardInfo.fundDetails')}
                </Text>
              </Button>
            )}
          </View>
        </View>
      </TextClassContext.Provider>
    </View>
  );
};

export default Card;

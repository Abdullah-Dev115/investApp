import {
  ArrowUp,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Growth,
  Riyal,
  WalletArrowFillPng,
  WalletIncomeFillPng,
} from '@/constants/icons';
import { grayGraph } from '@/constants/images';
import {
  WIDGET_CONTAINER_CLASS,
  WIDGET_CONTAINER_SHADOW,
} from '@/lib/constants';
import { useLanguage } from '@/lib/useLanguageContext';
import { formatDate, formatDateWithTime } from '@/lib/utils';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import {
  Image,
  ImageBackground,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Badge } from '../ui/rnr/badge';
import { Separator } from '../ui/rnr/separator';

interface TransactionItemProps {
  transactionType: string;
  transactionId: string;
  transactionDate: string;
  transactionStatus: string;
  transactionAmount: number;
  transactionFee: number;
}

type Item = {
  label: string;
  value: string | number | React.ReactNode;
};

const getTransactionIcon = (transactionType: string) => {
  switch (transactionType.toLowerCase()) {
    case 'topup':
    case 'top-up':
      return (
        <Image
          source={WalletIncomeFillPng}
          className="size-6"
          tintColor="white"
        />
      );
    case 'investment':
      return <Growth width={22} height={22} color="white" />;
    case 'cashout':
    case 'cash-out':
    case 'withdraw':
      return (
        <Image
          source={WalletArrowFillPng}
          className="size-6"
          tintColor="white"
        />
      );
    default:
      return <ArrowUp width={22} height={22} color="white" />;
  }
};

export default function TransactionItem({
  transactionType,
  transactionId,
  transactionDate,
  transactionStatus,
  transactionAmount,
  transactionFee,
}: TransactionItemProps) {
  const { t } = useTranslation();
  const { language } = useLanguage();

  const Item = ({ label, value }: Item) => (
    <View className="flex w-full flex-row items-start justify-between">
      <Text className="font-IBM-Regular text-gray-700">{label}</Text>
      <Text className="font-IBM-Regular">{value}</Text>
    </View>
  );

  return (
    <TouchableOpacity
      onPress={() =>
        router.push({
          pathname: '/userWallet/transactions/[id]/transactionDetail',
          params: {
            id: transactionId,
            transactionType: transactionType,
            transactionDate: transactionDate,
            transactionStatus: transactionStatus,
            transactionAmount: transactionAmount,
            transactionFee: transactionFee,
          },
        })
      }
      style={WIDGET_CONTAINER_SHADOW}
      className={`flex flex-col items-center justify-between gap-1 ${WIDGET_CONTAINER_CLASS} px-6 py-6`}>
      <View className="size-14 items-center justify-center rounded-3xl bg-primary-600">
        {getTransactionIcon(transactionType)}
      </View>
      <Text className="font-IBM-Bold text-primary-600">
        {t(`userWallet.transactionItem.${transactionType}`)}
      </Text>

      <Separator className="mt-2 bg-primary-300" />

      <View className="mt-1 flex flex-col gap-1.5">
        <Item
          label={t('userWallet.transactionItem.transactionId')}
          value={transactionId}
        />
        <Item
          label={t('userWallet.transactionItem.transactionDate')}
          value={formatDateWithTime(transactionDate, language)}
        />
        <Item
          label={t('userWallet.transactionItem.transactionStatus')}
          value={
            <Badge variant={'completed'} className="flex flex-row gap-1 py-0.5">
              <CheckCircle width={12} height={12} color="white" />
              <Text className="font-IBM-Medium text-white">
                {t(
                  `userWallet.transactionItem.${transactionStatus.toLowerCase()}`,
                )}
              </Text>
            </Badge>
          }
        />
        <Item
          label={t('userWallet.transactionItem.transactionAmount')}
          value={
            <View className="flex flex-row items-center gap-1 py-0.5">
              <Text className="font-IBM-Medium text-black">
                {transactionAmount}
              </Text>
              <Riyal width={12} height={12} color="black" />
            </View>
          }
        />
        <Item
          label={t('userWallet.transactionItem.transactionFee')}
          value={transactionFee}
        />
      </View>
    </TouchableOpacity>
  );
}

export const TransactionItemSmall = ({
  transactionType,
  transactionId,
  transactionDate,
  transactionAmount,
  transactionStatus,
  transactionFee,
}: TransactionItemProps) => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  return (
    <>
      <TouchableOpacity
        onPress={() =>
          router.push({
            pathname: '/userWallet/transactions/[id]/transactionDetail',
            params: {
              id: transactionId,
              transactionType: transactionType,
              transactionDate: transactionDate,
              transactionStatus: transactionStatus,
              transactionAmount: transactionAmount,
              transactionFee: transactionFee,
            },
          })
        }
        className="overflow-hidden rounded-[25px] border border-primary-400/10">
        <ImageBackground
          source={grayGraph}
          style={{ flex: 1 }}
          imageStyle={{ opacity: 0.4, resizeMode: 'cover' }}>
          <View
            style={WIDGET_CONTAINER_SHADOW}
            className="flex flex-row justify-between bg-white/60 px-4 py-3">
            <View className="flex flex-row items-center gap-2.5">
              <View className="size-14 items-center justify-center rounded-3xl bg-primary-600">
                {getTransactionIcon(transactionType)}
              </View>
              <View className="flex flex-col gap-0.5">
                <Text
                  style={{ textAlign: 'left' }}
                  className="font-IBM-Bold text-black">
                  {t(`userWallet.transactionItem.${transactionType}`)}
                </Text>
                <Text className="font-IBM-Regular text-sm text-gray-700">
                  {formatDate(transactionDate)}
                </Text>
              </View>
            </View>

            <View className="flex flex-row items-center gap-4">
              <View className="flex flex-col items-center gap-1">
                <View className="flex flex-row items-center justify-center gap-1">
                  <Text className="text-2xl font-bold text-black">
                    {transactionAmount}
                  </Text>
                  <Riyal width={16} height={16} color="#000" />
                </View>
              </View>
              <View className="flex flex-row items-center justify-center">
                {language === 'ar' ? (
                  <ChevronLeft width={12} height={12} color="black" />
                ) : (
                  <ChevronRight width={12} height={12} color="black" />
                )}
              </View>
            </View>
          </View>
        </ImageBackground>
      </TouchableOpacity>
    </>
  );
};

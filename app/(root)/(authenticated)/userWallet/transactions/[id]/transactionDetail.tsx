import HeaderWithBackButton from '@/components/constants/HeaderWithBackButton';
import { Badge } from '@/components/ui/rnr/badge';
import { Separator } from '@/components/ui/rnr/separator';
import { Colors } from '@/constants/Colors';
import {
  ApplePay,
  CheckCircle,
  Growth,
  Investment,
  Riyal,
  WalletIncomeFillPng,
} from '@/constants/icons';
import {
  WIDGET_CONTAINER_CLASS,
  WIDGET_CONTAINER_SHADOW,
} from '@/lib/constants';
import { useLanguage } from '@/lib/useLanguageContext';
import { formatDateWithTime } from '@/lib/utils';
import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Image, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Item = {
  label: string;
  value: string | number | React.ReactNode;
};

const Item = ({ label, value }: Item) => (
  <View className="flex w-full flex-row items-center justify-between">
    <Text className="font-IBM-Regular text-sm text-gray-700">{label}</Text>
    <Text className="font-IBM-Regular text-sm text-black">{value}</Text>
  </View>
);

const TransactionDetailScreen = () => {
  const { t } = useTranslation();
  const params = useLocalSearchParams();
  const { language } = useLanguage();
  const transactionId = params.id as string;
  const transactionType = params.transactionType as string;
  const transactionDate = params.transactionDate as string;
  const transactionStatus = params.transactionStatus as string;
  const transactionAmount = params.transactionAmount as string;
  const transactionFee = params.transactionFee as string;

  return (
    <SafeAreaView className="bg-primary-50/50 flex-1 px-5">
      <HeaderWithBackButton title={t('userWallet.transactionDetails.title')} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="mt-12 flex flex-col items-center">
          <View className="relative">
            <View className="flex size-32 flex-row items-center justify-center rounded-full bg-primary-600 p-2">
              {transactionType.toLocaleLowerCase() === 'topup' ? (
                <Image
                  source={WalletIncomeFillPng}
                  className="size-10"
                  tintColor="white"
                />
              ) : (
                <Growth width={40} height={40} color="white" />
              )}
            </View>
            <View className="absolute -bottom-1 right-0 flex size-10 flex-row items-center justify-center rounded-full border-2 border-primary-100 bg-primary-600 p-2">
              {transactionType.toLocaleLowerCase() === 'topup' ? (
                <Image source={ApplePay} className="size-6" tintColor="white" />
              ) : (
                <Investment width={15} height={15} color="white" />
              )}
            </View>
          </View>

          <View className="mt-8 flex flex-row items-center gap-1">
            <Text className="-mb-2 py-1 font-IBM-Bold text-4xl text-black">
              {transactionType.toLocaleLowerCase() === 'topup' ? '+' : '-'}
              {transactionAmount}
            </Text>
            <Riyal width={20} height={20} color="black" />
          </View>

          <Text className="font-IBM-Regular text-lg text-black">
            {transactionType.toLocaleLowerCase() === 'topup'
              ? t('userWallet.transactionDetails.topupViaApplePay')
              : t('userWallet.transactionDetails.investment')}
          </Text>

          <Badge
            variant={'completed'}
            className="mt-2 flex flex-row gap-1 rounded-xl py-0.5">
            <CheckCircle width={12} height={12} color="white" />
            <Text className="font-IBM-Medium text-white">
              {t('userWallet.transactionItem.completed')}
            </Text>
          </Badge>

          <View
            style={WIDGET_CONTAINER_SHADOW}
            className={`mt-6 flex flex-row items-center justify-between gap-4 px-5 py-6 ${WIDGET_CONTAINER_CLASS}`}>
            <View className="flex w-full flex-col gap-4">
              <View className="mt-1 flex flex-col gap-2.5">
                <Item
                  label={t('userWallet.transactionItem.transactionId')}
                  value={transactionId}
                />
                <Separator className="bg-primary-200" />

                <View className="flex w-full flex-col items-start justify-between gap-1">
                  <Text className="font-IBM-Regular text-sm text-gray-700">
                    {t('userWallet.transactionItem.transactionDescription')}
                  </Text>
                  <Text
                    style={{ textAlign: 'left' }}
                    className="font-IBM-Regular text-sm text-black">
                    {t('userWallet.transactionItem.transactionDetail', {
                      amount: transactionAmount,
                      units: 100,
                      expectedReturn: 10,
                    })}
                  </Text>
                </View>
                <Separator className="bg-primary-200" />
                <Item
                  label={t('userWallet.transactionItem.transactionDate')}
                  value={formatDateWithTime(transactionDate, language)}
                />
              </View>
            </View>
          </View>

          <View
            style={WIDGET_CONTAINER_SHADOW}
            className="mb-6 mt-4 w-full rounded-2xl bg-white p-4">
            <View className="mb-2 flex-row justify-between rounded-lg px-2">
              <Text className="font-IBM-Regular text-sm text-black">
                {t('userWallet.transactionItem.transactionAmount')}
              </Text>
              <Text className="font-IBM-SemiBold text-sm text-primary-500">
                {transactionAmount}
              </Text>
            </View>
            <View className="mb-2 mt-1 flex-row justify-between rounded-lg ps-2">
              <Text className="font-IBM-Regular text-sm text-black">
                {t('userWallet.investmentScreen.fees')}
              </Text>
              <View className="flex-row items-center gap-1 rounded-lg px-2">
                <Text className="font-IBM-SemiBold text-sm text-black">0%</Text>
              </View>
            </View>
            <Separator className="my-2" />
            <View className="mb-2 mt-2 flex-row justify-between rounded-xl bg-primary-100/80 p-2">
              <Text className="font-IBM-SemiBold text-base text-black">
                {t('userWallet.transactionItem.totalAmount')}
              </Text>
              <View className="flex-row items-center gap-1 rounded-lg px-2">
                <Text className="font-IBM-Bold text-base text-primary-500">
                  {parseFloat(transactionAmount) + parseFloat(transactionFee)}
                </Text>
                <Riyal width={14} height={14} color={Colors.primary[500]} />
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default TransactionDetailScreen;

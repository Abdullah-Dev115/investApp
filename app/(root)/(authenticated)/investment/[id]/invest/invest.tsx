import HeaderWithBackButton from '@/components/constants/HeaderWithBackButton';
import Loader from '@/components/constants/Loader';
import {
  FailedInvestmentDialog,
  SuccessfullInvestmentDialog,
} from '@/components/dialogs/investmentDialogs';
import { OpportunityItemDetail } from '@/components/opportunities/OpportunitiesInfo';
import { Button } from '@/components/ui/rnr/button';
import { Separator } from '@/components/ui/rnr/separator';
import TopupBottomSheet from '@/components/walletContent/TopupBottomSheet';
import { Colors } from '@/constants/Colors';
import {
  Exclamation,
  FileChart,
  Investment,
  MinimumToInvest,
  Riyal,
  Wallet,
} from '@/constants/icons';
import { useWalletStore } from '@/lib/walletStore';

import BottomSheet from '@gorhom/bottom-sheet';
import { useLocalSearchParams } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Alert,
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

const InvestScreen = () => {
  const { t } = useTranslation();
  const params = useLocalSearchParams();
  const [numberOfUnits, setNumberOfUnits] = useState('');

  const [openSuccessfullInvestmentDialog, setOpenSuccessfullInvestmentDialog] =
    useState(false);
  const [openFailedInvestmentDialog, setOpenFailedInvestmentDialog] =
    useState(false);
  const [showDetailsCards, setShowDetailsCards] = useState(false);

  const detailsHeight = useSharedValue(0);
  const detailsOpacity = useSharedValue(0);

  const {
    getWalletBalance,
    walletBalance,
    investError,
    investToProject,
    isLoadingInvestToProject,
  } = useWalletStore();

  const bottomSheetRef = useRef<BottomSheet>(null);

  const handleOpenPress = () => {
    bottomSheetRef.current?.expand();
  };

  useEffect(() => {
    getWalletBalance();
  }, [getWalletBalance]);

  const opportunityId = params.id as string;
  const expectedReturn = parseInt((params.expectedReturn as string) || '0');
  const opportunityTitle = (params.opportunityTitle as string) || '';
  const opportunityType = (params.opportunityType as string) || 'Closed Fund';
  const unitPrice = parseInt((params.unitPrice as string) || '0');
  const unitsRemaining = parseInt((params.unitsRemaining as string) || '0');
  const minimumInvestmentAmount = parseInt(
    (params.minimumInvestmentAmount as string) || '0',
  );

  const minimumUnits = Math.ceil(minimumInvestmentAmount / unitPrice);

  const handleUnitsChange = (text: string) => {
    const numericText = text.replace(/[^0-9]/g, '');
    setNumberOfUnits(numericText);
  };

  const totalInvestmentAmount = numberOfUnits
    ? parseInt(numberOfUnits) * unitPrice
    : 0;

  const expectedProfit = totalInvestmentAmount
    ? (totalInvestmentAmount * expectedReturn) / 100
    : 0;

  const handleInvest = async () => {
    const units = parseInt(numberOfUnits);
    const amount = units * unitPrice;

    if (!units || units < minimumUnits) {
      Alert.alert(
        'Invalid Number of Units',
        `Minimum required units: ${minimumUnits} (${minimumInvestmentAmount} SAR)`,
      );
      return;
    }

    if (amount > walletBalance) {
      Alert.alert(
        'Insufficient Balance',
        'Your wallet balance is not enough for this investment.',
      );
      return;
    }

    try {
      const success = await investToProject(units, opportunityId);

      if (success) {
        setOpenSuccessfullInvestmentDialog(true);
      } else {
        Alert.alert('Error', 'Failed to invest in project');
      }
    } catch (error) {
      Alert.alert(
        'Error',
        `An error occurred ${investError ? investError : ''}`,
      );
    }
  };

  const isNextButtonEnabled = () => {
    const units = parseInt(numberOfUnits);
    return (
      numberOfUnits &&
      units >= minimumUnits &&
      totalInvestmentAmount <= walletBalance &&
      units <= unitsRemaining
    );
  };

  const handleNext = () => {
    if (isNextButtonEnabled()) {
      setShowDetailsCards(true);

      detailsHeight.value = withTiming(1, { duration: 450 });
      detailsOpacity.value = withTiming(1, { duration: 200 });
    }
  };

  const animatedDetailsStyle = useAnimatedStyle(() => {
    return {
      height: detailsHeight.value === 0 ? 0 : 'auto',
      opacity: detailsOpacity.value,
      overflow: 'hidden',
      transform: [
        {
          scaleY: detailsHeight.value,
        },
      ],
    };
  });

  const animatedNextButtonStyle = useAnimatedStyle(() => {
    return {
      opacity: showDetailsCards ? withTiming(0, { duration: 150 }) : 1,
      transform: [
        {
          scale: showDetailsCards ? withTiming(0.8, { duration: 150 }) : 1,
        },
      ],
    };
  });

  return (
    <SafeAreaView className="bg-primary-50/50 flex-1 px-5">
      <HeaderWithBackButton title={t('userWallet.investmentScreen.invest')} />
      {isLoadingInvestToProject && (
        <View className="absolute inset-0 z-[100] flex-1 items-center justify-center bg-black/70">
          <Loader width={100} height={100} />
        </View>
      )}
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Content */}
        <View className="mt-8 flex-1">
          <View className="mb-4 flex flex-col gap-1.5 rounded-2xl bg-white p-4">
            <View className="flex flex-row gap-1.5 rounded-2xl">
              <View className="flex size-9 items-center justify-center rounded-xl bg-primary-500 p-2.5">
                <FileChart width={15} height={15} color="white" />
              </View>
              <View className="flex-1 items-start">
                <Text className="font-IBM-Medium text-xs text-black">
                  {opportunityType}
                </Text>
                <Text className="font-IBM-Medium text-lg/6 text-black">
                  {opportunityTitle}
                </Text>
              </View>
            </View>

            <View className="flex flex-row justify-between gap-2 pt-4">
              <OpportunityItemDetail
                title={t('investment.card.cardInfo.unitPrice')}
                value={unitPrice.toLocaleString()}
                icon={
                  <Riyal width={14} height={14} color={Colors.primary[600]} />
                }
              />
              <Separator orientation="vertical" />
              <OpportunityItemDetail
                title={t('investment.card.cardInfo.minimumToInvest')}
                value={minimumInvestmentAmount.toLocaleString()}
                icon={
                  <MinimumToInvest
                    width={14}
                    height={14}
                    color={Colors.primary[600]}
                  />
                }
              />
            </View>
          </View>

          <View className="mb-3 rounded-2xl bg-white py-3 pe-4 ps-3">
            <View className="flex-row items-center justify-between gap-1">
              <View className="flex flex-row items-center gap-1.5">
                <View className="flex size-8 items-center justify-center rounded-xl bg-primary-500 p-2">
                  <Image
                    source={Wallet}
                    className="size-4"
                    tintColor={'white'}
                  />
                </View>
                <Text className="font-IBM-SemiBold  text-primary-500">
                  {t('userWallet.investmentScreen.walletBalance')}
                </Text>
              </View>
              <View className="flex flex-row items-center gap-1">
                <Text className="font-IBM-SemiBold text-base text-primary-500">
                  {walletBalance.toLocaleString()}
                </Text>
                <Riyal width={16} height={16} color={Colors.primary[600]} />
              </View>
            </View>
          </View>

          {/* Units Input */}
          <View className="mb-3 rounded-2xl bg-white p-4">
            <Text className="mb-2 text-center font-IBM-SemiBold text-lg text-black">
              {t('userWallet.investmentScreen.numberOfUnits')}
            </Text>
            <View className="flex-row items-center justify-center gap-2 rounded-xl border border-primary-200 p-4">
              <TextInput
                keyboardType="numeric"
                value={numberOfUnits}
                onChangeText={handleUnitsChange}
                placeholder="0"
                maxLength={6}
                placeholderTextColor="#9CA3AF"
                className="flex-1 text-center font-IBM-SemiBold text-2xl text-black"
              />
              <Text className="font-IBM-Medium text-lg text-gray-500">
                {t('userWallet.investmentScreen.units')}
              </Text>
            </View>

            {numberOfUnits && (
              <View className="mt-2 rounded-xl bg-primary-100/50 py-2 pe-3 ps-2.5">
                <View className="flex-row items-center justify-between gap-1">
                  <View className="flex flex-row items-center gap-1.5">
                    <View className="flex size-8 items-center justify-center rounded-xl bg-primary-500 p-2">
                      <Investment width={14} height={14} color="white" />
                    </View>
                    <Text className="font-IBM-SemiBold  text-primary-500">
                      {t('userWallet.investmentScreen.investAmount')}
                    </Text>
                  </View>
                  <View className="flex flex-row items-center gap-1">
                    <Text className="font-IBM-SemiBold text-base text-primary-500">
                      {totalInvestmentAmount.toLocaleString()}
                    </Text>
                    <Riyal width={16} height={16} color={Colors.primary[600]} />
                  </View>
                </View>
              </View>
            )}
          </View>

          {totalInvestmentAmount > walletBalance && (
            <View className="mb-4 flex flex-row gap-1.5 rounded-2xl bg-white px-4 py-3">
              <View className="items-start gap-2.5">
                <View className="flex flex-row items-center justify-center gap-3">
                  <View className="flex size-9 items-center justify-center rounded-xl bg-red-500 p-2">
                    <Exclamation width={16} height={16} color="white" />
                  </View>
                  <View className="flex flex-col gap-0.5">
                    <Text className="font-IBM-Medium text-sm text-red-500">
                      {t(
                        'userWallet.investmentScreen.investmentAmountIsBiggerThanWalletBalance',
                      )}
                    </Text>

                    <View className="flex flex-row items-center justify-start gap-2">
                      <Text className="font-IBM-Regular text-sm text-black">
                        {t(
                          'userWallet.investmentScreen.doYouWantToTopupYourWallet',
                        )}
                      </Text>
                    </View>
                    <View className="flex flex-row items-center justify-start gap-2">
                      <TouchableOpacity
                        onPress={handleOpenPress}
                        className="items-center justify-center rounded-xl bg-primary-500 px-3 py-1">
                        <Text className="font-IBM-SemiBold text-sm text-white">
                          {t('userWallet.investmentScreen.topup')}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          )}

          {parseInt(numberOfUnits) > unitsRemaining && (
            <View className="mb-4 flex flex-row gap-1.5 rounded-2xl bg-white px-4 py-3">
              <View className="items-start gap-2.5">
                <View className="flex flex-row items-center justify-center gap-3">
                  <View className="flex size-9 items-center justify-center rounded-xl bg-red-500 p-2">
                    <Exclamation width={16} height={16} color="white" />
                  </View>
                  <View className="flex flex-col gap-0.5">
                    <Text className="font-IBM-Medium text-sm text-red-500">
                      {t('userWallet.investmentScreen.unitsRemaining')}
                    </Text>

                    <View className="flex flex-row items-center justify-start gap-2">
                      <Text className="font-IBM-Regular text-sm text-black">
                        {t(
                          'userWallet.investmentScreen.unitsRemainingDescription',
                          {
                            unitsRemaining,
                          },
                        )}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          )}

          {!showDetailsCards && (
            <Animated.View style={animatedNextButtonStyle}>
              <Button
                variant="investAppDefault"
                onPress={handleNext}
                disabled={!isNextButtonEnabled()}
                className="rounded-2xl bg-primary-500 py-4">
                <Text className="font-IBM-SemiBold text-base text-white">
                  {t('userWallet.investmentScreen.next')}
                </Text>
              </Button>
            </Animated.View>
          )}

          {showDetailsCards && (
            <Animated.View style={animatedDetailsStyle}>
              <View className="mb-6 mt-4 rounded-2xl bg-white p-4">
                <View className="mb-2 flex-row justify-between rounded-lg px-2">
                  <Text className="font-IBM-Regular text-sm text-black">
                    {t('userWallet.investmentScreen.unitPrice')}
                  </Text>
                  <View className="flex-row items-center gap-1 rounded-lg px-2">
                    <Text className="font-IBM-SemiBold text-sm text-black">
                      {unitPrice.toLocaleString()}
                    </Text>
                    <Riyal width={12} height={12} color="black" />
                  </View>
                </View>

                <View className="mb-2 flex-row justify-between rounded-lg bg-primary-100/80 px-2 py-1.5 pe-4">
                  <Text className="font-IBM-Regular text-sm text-black">
                    {t('userWallet.investmentScreen.expectedReturn')}
                  </Text>
                  <Text className="font-IBM-SemiBold text-sm text-primary-500">
                    {expectedReturn}%
                  </Text>
                </View>
                <View className="mb-2 flex-row justify-between rounded-lg px-2">
                  <Text className="font-IBM-Regular text-sm text-black">
                    {t('userWallet.investmentScreen.fees')}
                  </Text>
                  <View className="flex-row items-center gap-1 rounded-lg px-2">
                    <Text className="font-IBM-SemiBold text-sm text-black">
                      0%
                    </Text>
                  </View>
                </View>
                <Separator className="my-2" />
                <View className="mb-2 flex-row justify-between rounded-lg px-2">
                  <Text className="font-IBM-SemiBold text-base text-primary-500">
                    {t('userWallet.investmentScreen.expectedProfit')}
                  </Text>
                  <View className="flex-row items-center gap-1 rounded-lg px-2">
                    <Text className="font-IBM-Bold text-base text-primary-500">
                      {expectedProfit.toLocaleString()}
                    </Text>
                    <Riyal width={14} height={14} color={Colors.primary[600]} />
                  </View>
                </View>
              </View>

              <View className="mb-6 rounded-2xl bg-white p-4">
                <View className="mb-2 flex-row justify-between rounded-lg bg-primary-100/80 px-2 py-1.5 pe-4">
                  <Text className="font-IBM-Medium text-sm text-black">
                    {t('userWallet.investmentScreen.remainingBalance')}
                  </Text>
                  <View className="flex-row items-center gap-1 rounded-lg px-2">
                    <Text className="font-IBM-SemiBold text-sm text-black">
                      {(walletBalance - totalInvestmentAmount).toLocaleString()}
                    </Text>
                    <Riyal width={12} height={12} color="black" />
                  </View>
                </View>

                <Separator className="my-2" />

                <View className="mb-2 flex-row justify-between rounded-lg px-2 py-1.5 pe-4">
                  <Text className="font-IBM-SemiBold text-base text-black">
                    {t('userWallet.investmentScreen.totalInvestment')}
                  </Text>
                  <View className="flex-row items-center gap-1 rounded-lg px-2">
                    <Text className="font-IBM-SemiBold text-base text-black">
                      {totalInvestmentAmount.toLocaleString()}
                    </Text>
                    <Riyal width={12} height={12} color="black" />
                  </View>
                </View>
              </View>

              <Button
                variant="investAppDefault"
                onPress={handleInvest}
                disabled={
                  !numberOfUnits ||
                  parseFloat(numberOfUnits) < minimumUnits ||
                  totalInvestmentAmount > walletBalance
                }
                className="rounded-2xl bg-primary-500 py-4">
                <Text className="font-IBM-SemiBold text-base text-white">
                  {t('userWallet.investmentScreen.invest')}
                </Text>
              </Button>
            </Animated.View>
          )}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
      <TopupBottomSheet ref={bottomSheetRef} />

      {/* Dialogs */}
      <SuccessfullInvestmentDialog
        open={openSuccessfullInvestmentDialog}
        setOpen={setOpenSuccessfullInvestmentDialog}
      />
      <FailedInvestmentDialog
        open={openFailedInvestmentDialog}
        setOpen={setOpenFailedInvestmentDialog}
      />
    </SafeAreaView>
  );
};

export default InvestScreen;

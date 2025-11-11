import BottomSheet from '@gorhom/bottom-sheet';
import { router } from 'expo-router';
import { CheckIcon, ClockIcon, Gem } from 'lucide-react-native';
import React, { forwardRef, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, TouchableOpacity, View } from 'react-native';
import { Button } from '../ui/rnr/button';
import { Separator } from '../ui/rnr/separator';
import { Colors } from '@/constants/Colors';

interface PaymentMethodProps {
  title: string;
  description: string;
  icon: any;
  addition?: any;
}

const PaymentMethod = ({
  title,
  description,
  icon,
  addition,
}: PaymentMethodProps) => {
  return (
    <TouchableOpacity
      onPress={() =>
        router.push('/(root)/(authenticated)/userWallet/topup/topup')
      }
      className="flex flex-row justify-between rounded-2xl border border-gray-400/20 px-2.5 py-4">
      <View className="flex flex-row items-center gap-2.5 px-2">
        {icon}
        <Separator orientation="vertical" className="h-full" />
        <View className="flex flex-col">
          <Text
            style={{ textAlign: 'left' }}
            className="font-IBM-Medium text-black">
            {title}
          </Text>
          <Text className="font-IBM-Regular text-sm text-gray-400">
            {description}
          </Text>
        </View>
      </View>

      {addition && (
        <View className="flex flex-row items-center gap-2.5">{addition}</View>
      )}
    </TouchableOpacity>
  );
};

const UpgradeBottomSheet = forwardRef<BottomSheet>((props, ref) => {
  const { t } = useTranslation();
  const snapPoints = useMemo(() => ['82%'], []);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <BottomSheet
        ref={ref}
        index={isOpen ? 0 : -1}
        snapPoints={snapPoints}
        enablePanDownToClose={true}
        enableDynamicSizing={false}
        enableContentPanningGesture={false}
        enableHandlePanningGesture={true}>
        <View className="flex-1 items-center justify-center">
          <View className="w-[85%] flex-1 items-center gap-4 p-4 pt-8">
            <View className="flex size-24 flex-row items-center justify-center rounded-full bg-primary-600 p-2">
              <Gem width={40} height={40} color="white" />
            </View>
            <Text className="text-center font-IBM-SemiBold text-lg text-black">
              {t('settings.upgradeToQualifiedInvestorBottomSheet.title')}
            </Text>
            <Text className="w-[85%] text-center font-IBM-Regular text-sm text-gray-400">
              {t('settings.upgradeToQualifiedInvestorBottomSheet.description')}
            </Text>
            <View className="mt-4 flex flex-col gap-8">
              <View className="flex flex-row items-start justify-start gap-3">
                <View className="size-10 items-center justify-center rounded-full bg-primary-100">
                  <CheckIcon
                    width={16}
                    height={16}
                    color={Colors.primary[600]}
                  />
                </View>
                <View className="flex w-[85%] flex-col">
                  <Text
                    style={{ textAlign: 'left' }}
                    className="font-IBM-Medium text-sm text-black">
                    {t(
                      'settings.upgradeToQualifiedInvestorBottomSheet.investWithMoreThan200000SAR',
                    )}
                  </Text>
                  <Text
                    style={{ textAlign: 'left' }}
                    className="font-IBM-Regular text-xs text-gray-400">
                    {t(
                      'settings.upgradeToQualifiedInvestorBottomSheet.investWithMoreThan200000SARDescription',
                    )}
                  </Text>
                </View>
              </View>
              <View className="flex flex-row items-start justify-start gap-3">
                <View className="size-10 items-center justify-center rounded-full bg-primary-100">
                  <ClockIcon
                    width={16}
                    height={16}
                    color={Colors.primary[600]}
                  />
                </View>
                <View className="flex w-[85%] flex-col">
                  <Text
                    style={{ textAlign: 'left' }}
                    className="font-IBM-Medium text-sm text-black">
                    {t(
                      'settings.upgradeToQualifiedInvestorBottomSheet.quickAndSmoothInvestmentProcess',
                    )}
                  </Text>
                  <Text
                    style={{ textAlign: 'left' }}
                    className="font-IBM-Regular text-xs text-gray-400">
                    {t(
                      'settings.upgradeToQualifiedInvestorBottomSheet.quickAndSmoothInvestmentProcessDescription',
                    )}
                  </Text>
                </View>
              </View>
            </View>
            <Button
              variant="investAppDefault"
              className="mt-8 w-full rounded-3xl">
              <Text className="font-IBM-SemiBold text-base text-white">
                {t('settings.upgradeToQualifiedInvestorBottomSheet.upgrade')}
              </Text>
            </Button>
          </View>
        </View>
      </BottomSheet>
    </>
  );
});

UpgradeBottomSheet.displayName = 'UpgradeBottomSheet';

export default UpgradeBottomSheet;

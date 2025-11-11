import { ApplePay, Bank, BankCard, Sparkles } from '@/constants/icons';
import BottomSheet from '@gorhom/bottom-sheet';
import { router } from 'expo-router';
import React, { forwardRef, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Image,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import { Badge } from '../ui/rnr/badge';
import { Separator } from '../ui/rnr/separator';
import { Colors } from '@/constants/Colors';

interface PaymentMethodProps {
  title: string;
  description: string;
  icon: any;
  addition?: any;
  link?: string;
}

const PaymentMethod = ({
  title,
  description,
  icon,
  addition,
  link,
}: PaymentMethodProps) => {
  return (
    <TouchableOpacity
      onPress={() => router.push(link)}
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

const TopupBottomSheet = forwardRef<BottomSheet>((props, ref) => {
  const { t } = useTranslation();
  const { height } = useWindowDimensions();
  const snapPoints = useMemo(() => [height * 0.6], [height]);

  const paymentMethods = [
    {
      title: 'Apple Pay',
      description: t('userWallet.topup.applePayDescription'),
      icon: <Image source={ApplePay} className="size-8" />,
      link: '/(root)/(authenticated)/userWallet/topup/topup',
    },
    {
      title: t('userWallet.topup.bankTransfer'),
      description: t('userWallet.topup.bankTransferDescription'),
      icon: (
        <Image
          source={Bank}
          className="size-8"
          tintColor={Colors.primary[500]}
        />
      ),
      link: '',
      addition: (
        <Badge
          variant="completed"
          className="py2 flex flex-row items-center justify-center gap-1 bg-green-100 font-IBM-Regular text-sm text-gray-400">
          <Text className="font-IBM-Medium text-xs text-green-600">
            {t('userWallet.topup.bestChoice')}
          </Text>
          <Sparkles width={12} height={12} color="#16a34a" />
        </Badge>
      ),
    },
    {
      title: t('userWallet.topup.withCard'),
      description: t('userWallet.topup.withCardDescription'),
      icon: (
        <Image
          source={BankCard}
          className="size-8"
          tintColor={Colors.primary[500]}
        />
      ),
      link: '',
    },
  ];

  return (
    <>
      <BottomSheet
        ref={ref}
        index={-1}
        snapPoints={snapPoints}
        enablePanDownToClose={true}
        enableDynamicSizing={false}
        enableContentPanningGesture={false}
        enableHandlePanningGesture={true}
        style={{ zIndex: 100 }}>
        <View className="flex-1 gap-4 p-4">
          <View className="-mt-2 flex flex-row items-center justify-around">
            <Text className="text-center font-IBM-SemiBold text-lg text-black">
              {t('userWallet.topup.title')}
            </Text>
          </View>

          <View className="flex flex-col gap-4">
            {paymentMethods.map((method, index) => (
              <PaymentMethod key={index} {...method} link={method.link} />
            ))}
          </View>
        </View>
      </BottomSheet>
    </>
  );
});

TopupBottomSheet.displayName = 'TopupBottomSheet';

export default TopupBottomSheet;

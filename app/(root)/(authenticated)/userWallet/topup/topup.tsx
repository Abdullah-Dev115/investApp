import HeaderWithBackButton from '@/components/constants/HeaderWithBackButton';
import Loader from '@/components/constants/Loader';
import { ApplePay2, Riyal, Wallet } from '@/constants/icons';
import { useWalletStore } from '@/lib/walletStore';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Alert,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const WalletBalanceBadge = ({ walletBalance }: { walletBalance: number }) => {
  const { t } = useTranslation();
  return (
    <View className="mt-2 flex flex-row items-center justify-center gap-1.5 rounded-xl border border-primary-200 p-1 px-2">
      <Image
        source={Wallet}
        className="size-4"
        tintColor={'#000'}
        resizeMode="contain"
      />
      <View className="flex flex-row gap-1">
        <Text className="font-IBM-SemiBold text-sm text-black">
          {t('userWallet.topupScreen.walletBalance')}:
        </Text>
        <View className="flex flex-row items-center gap-0.5">
          <Text className="font-IBM-SemiBold text-sm text-black">
            {walletBalance.toLocaleString()}
          </Text>
          <Riyal width={12} height={12} color="#000" />
        </View>
      </View>
    </View>
  );
};

const TopupAmountButtons = ({
  onPress,
}: {
  onPress: (amount: string) => void;
}) => {
  const amounts = ['500', '1000', '2000', '5000'];

  return (
    <View className="mt-2 flex flex-row items-center justify-center gap-4">
      {amounts.map(amount => (
        <TouchableOpacity
          onPress={() => onPress(amount)}
          key={amount}
          className="mt-5 flex w-1/5 flex-row items-center justify-center gap-1 rounded-xl bg-primary-100 py-2">
          <Text className="font-IBM-SemiBold text-lg text-gray-500">
            {amount}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const TopupScreen = () => {
  const { t } = useTranslation();
  const [amount, setAmount] = useState('');
  const { walletBalance, isLoadingTopup, topupError, topupWallet } =
    useWalletStore();

  const handleAmountChange = (text: string) => {
    const numericText = text.replace(/[^0-9]/g, '');
    setAmount(numericText);
  };

  const handlePresetAmount = (presetAmount: string) => {
    setAmount(presetAmount);
  };

  const handleTopup = async () => {
    try {
      const success = await topupWallet(amount);

      if (success) {
        Alert.alert('Success', 'Money Added to the wallet successfully!', [
          {
            text: 'Ok',
            onPress: () => router.push('/(root)/(authenticated)/userWallet'),
          },
        ]);
      } else {
        Alert.alert(
          'Error',
          `An error occurred ${topupError ? topupError : ''}`,
        );
      }
    } catch (error) {
      Alert.alert('Error', `An error occurred ${topupError ? topupError : ''}`);
    }
  };

  const displayAmount = amount || '0';

  const { top } = useSafeAreaInsets();

  return (
    <View className="bg-primary-50/50 flex-1">
      <View className="flex-1 px-5">
        <View style={{ marginTop: top }}>
          <HeaderWithBackButton title={t('userWallet.topupScreen.title')} />
        </View>

        {isLoadingTopup && (
          <View className="absolute inset-0 z-[999] flex-1 items-center justify-center bg-black/70">
            <Loader width={75} height={75} />
          </View>
        )}

        <View className="flex-1 items-center">
          <View className="mt-20 flex-col items-center justify-between"></View>

          <View className="flex flex-row items-center justify-center gap-2">
            <Text className="mt-6 py-1.5 text-center font-IBM-Bold text-5xl text-black">
              {displayAmount}
            </Text>
            <Riyal width={28} height={28} color="#000" />
          </View>

          <TextInput
            keyboardType="numeric"
            value={amount}
            onChangeText={handleAmountChange}
            maxLength={6}
            className="pointer-events-none absolute opacity-0"
            autoFocus={true}
          />

          <WalletBalanceBadge walletBalance={walletBalance} />

          <TopupAmountButtons onPress={handlePresetAmount} />

          <TouchableOpacity
            onPress={handleTopup}
            className="mt-5 flex w-full flex-row items-center justify-center gap-2 rounded-2xl bg-black py-1">
            <Image source={ApplePay2} className="size-14" tintColor="white" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default TopupScreen;

import WalletBalanceSkeleton from '@/components/skeleton/WalletBalanceSkeleton';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/rnr/avatar';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
} from '@/components/ui/rnr/select';
import {
  ArrowUp,
  BankAccount,
  ChartHistogram,
  Riyal,
  WalletArrow,
  WalletIncome,
} from '@/constants/icons';
import { Logo, RowsFillGradient, Waves850 } from '@/constants/images';
import { useWalletStore } from '@/lib/walletStore';
import Entypo from '@expo/vector-icons/Entypo';
import { BlurView } from 'expo-blur';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/rnr/dropdown-menu';
import { Separator } from '@/components/ui/rnr/separator';
import LatestTransactions from '@/components/walletContent/LatestTransactions';
import TopupBottomSheet from '@/components/walletContent/TopupBottomSheet';
import { useLanguage } from '@/lib/useLanguageContext';
import BottomSheet from '@gorhom/bottom-sheet';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Pen,
  QrCode,
} from 'lucide-react-native';
import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import * as Clipboard from 'expo-clipboard';

import {
  Alert,
  Dimensions,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width: screenWidth } = Dimensions.get('window');

const WalletAction = ({
  icon,
  title,
  onPress,
}: {
  icon: any;
  title: string;
  onPress?: () => void;
}) => {
  return (
    <TouchableOpacity
      className=" flex flex-col items-center justify-center gap-1"
      onPress={onPress}>
      <View
        className="flex size-14 flex-row items-center justify-center gap-2 rounded-full
    border border-primary-800/80 bg-gray-100 p-3">
        {icon}
      </View>
      <Text className="font-IBM-Medium text-sm text-primary-100">{title}</Text>
    </TouchableOpacity>
  );
};

const WalletsDropdown = () => {
  const { t } = useTranslation();

  const insets = useSafeAreaInsets();
  const contentInsets = {
    top: insets.top,
    bottom: insets.bottom,
    left: 12,
    right: 12,
  };

  return (
    <Select defaultValue={{ value: 'main', label: 'Main Wallet' }}>
      <SelectTrigger className="w-[150px]">
        <View className="flex flex-row items-center gap-2 rounded-3xl border border-white/25 bg-white/20 px-1 py-1">
          <Avatar alt="Main Wallet" className="size-10">
            <AvatarImage
              source={{
                uri: 'https://cdn.pixabay.com/photo/2021/03/11/10/13/beautiful-6086616_1280.jpg',
              }}
            />
            <AvatarFallback>
              <Text>MW</Text>
            </AvatarFallback>
          </Avatar>
          <Text className="font-IBM-Medium  text-gray-200">
            {t('userWallet.mainWallet')}
          </Text>
          <ChevronDown width={16} height={16} color="white" />
        </View>
      </SelectTrigger>
      <SelectContent insets={contentInsets} className="w-[250px] rounded-2xl ">
        <View className="rounded-2xl border border-white/30">
          <BlurView
            intensity={40}
            style={{
              borderRadius: 12,
              overflow: 'hidden',
            }}
            tint="dark"
            className="rounded-2xl">
            <SelectGroup className="px-2 py-2">
              <SelectLabel className="font-IBM-SemiBold text-sm text-white">
                Wallets
              </SelectLabel>
              <SelectItem label="" value="main">
                <View className="flex flex-row items-center gap-2 rounded-3xl ">
                  <Avatar alt="Main Wallet" className="size-10">
                    <AvatarImage
                      source={{
                        uri: 'https://cdn.pixabay.com/photo/2021/03/11/10/13/beautiful-6086616_1280.jpg',
                      }}
                    />
                    <AvatarFallback>
                      <Text>MW</Text>
                    </AvatarFallback>
                  </Avatar>
                  <Text className="font-IBM-Medium  text-gray-200">
                    {t('userWallet.mainWallet')}
                  </Text>
                </View>
              </SelectItem>
            </SelectGroup>
          </BlurView>
        </View>
      </SelectContent>
    </Select>
  );
};

const DotsDropdown = () => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <TouchableOpacity className="pe-9">
          <Entypo name="dots-three-vertical" size={20} color="white" />
        </TouchableOpacity>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="native:w-44 mt-2 bg-black/30">
        <DropdownMenuItem>
          <QrCode width={16} height={16} color="white" />
          <Text className="font-IBM-Medium text-sm text-white">Scan QR</Text>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Pen width={16} height={16} color="white" />
          <Text className="font-IBM-Medium text-sm text-white">
            Rename Wallet
          </Text>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

const NumbersThisMonth = () => {
  const { isRTL } = useLanguage();
  const { t } = useTranslation();

  return (
    <View className="mt-2 flex flex-row justify-center gap-2">
      <TouchableOpacity
        onPress={() =>
          router.push(
            '/(root)/(authenticated)/userWallet/transactions/transactions',
          )
        }
        className="w-1/2 flex-col items-start justify-between gap-2 rounded-3xl border border-primary-400/10 bg-white p-4">
        <View>
          <View className="flex w-full flex-row items-center justify-between gap-1">
            <View className="flex flex-row items-center gap-1">
              <Text className="font-IBM-SemiBold text-xl text-black">
                10,000
              </Text>
              <Riyal width={14} height={14} color={'#000'} />
            </View>

            {isRTL ? (
              <ChevronLeft width={12} height={12} color="gray" />
            ) : (
              <ChevronRight width={12} height={12} color="gray" />
            )}
          </View>
          <Text
            style={{ textAlign: 'left' }}
            className="-mt-1 font-IBM-Regular text-sm text-black">
            {t('userWallet.investments')}
          </Text>
        </View>
        <View className="flex flex-row items-center gap-2 rounded-xl bg-primary-600 p-2">
          <ChartHistogram width={20} height={20} color="white" />
        </View>
      </TouchableOpacity>

      <View className=" flex w-1/2 flex-col gap-1">
        <TouchableOpacity
          onPress={() =>
            router.push(
              '/(root)/(authenticated)/userWallet/transactions/transactions',
            )
          }
          className="flex-col items-start justify-start rounded-3xl border border-primary-400/10 bg-white p-4">
          <View className="flex w-full flex-row items-center justify-between gap-1">
            <View className="flex flex-row items-center gap-1">
              <Text className="font-IBM-SemiBold text-xl text-black">
                15,000
              </Text>
              <Riyal width={14} height={14} color={'#000'} />
            </View>
            {isRTL ? (
              <ChevronLeft width={12} height={12} color="gray" />
            ) : (
              <ChevronRight width={12} height={12} color="gray" />
            )}
          </View>

          <Text
            style={{ textAlign: 'left' }}
            className="font-IBM-Regular text-sm text-black">
            {t('userWallet.topUp')}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() =>
            router.push(
              '/(root)/(authenticated)/userWallet/transactions/transactions',
            )
          }
          className="flex-col items-start justify-start rounded-3xl border border-primary-400/10 bg-white p-4">
          <View className="flex w-full flex-row items-center justify-between gap-1">
            <View className="flex flex-row items-center gap-1">
              <Text className="font-IBM-SemiBold text-xl text-black">
                15,000
              </Text>
              <Riyal width={14} height={14} color={'#000'} />
            </View>
            {isRTL ? (
              <ChevronLeft width={12} height={12} color="gray" />
            ) : (
              <ChevronRight width={12} height={12} color="gray" />
            )}
          </View>

          <Text
            style={{ textAlign: 'left' }}
            className="font-IBM-Regular text-sm text-black">
            {t('userWallet.cashOut')}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const UserWallet = () => {
  const { t } = useTranslation();

  const bottomSheetRef = useRef<BottomSheet>(null);

  const insets = useSafeAreaInsets();

  const handleOpenPress = () => {
    console.log('Opening bottom sheet...');
    bottomSheetRef.current?.expand();
  };

  const actions = [
    {
      icon: <WalletIncome width={20} height={20} color="#4e64c3" />,
      title: t('userWallet.topUp'),
      onPress: handleOpenPress,
    },
    {
      icon: <WalletArrow width={20} height={20} color="#4e64c3" />,
      title: t('userWallet.cashOut'),
      onPress: () => {},
    },
    {
      icon: (
        <Image source={BankAccount} className="size-6" tintColor="#4e64c3" />
      ),
      title: t('userWallet.myAccount'),
      onPress: () => {},
    },
  ];

  const {
    walletBalance,
    isLoadingWalletBalance,
    walletBalanceError,
    getWalletBalance,
    getAllTransactions,
  } = useWalletStore();

  useEffect(() => {
    getWalletBalance();
    getAllTransactions();
  }, [getWalletBalance, getAllTransactions, walletBalance]);

  if (walletBalanceError) {
    Alert.alert('Error', walletBalanceError);
  }

  return (
    <>
      <ScrollView className="bg-primary-50/50 h-full flex-1">
        <StatusBar style="light" />

        <View className="h-[48%] items-center justify-center">
          <Image
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
            }}
            source={RowsFillGradient}
            className="h-full w-full"
            resizeMode="cover"
          />

          <View
            style={{
              paddingTop: insets.top - 5,
            }}
            className="w-full px-4">
            <View className="relative z-20">
              <View className="relative flex h-64 w-full flex-col overflow-hidden rounded-3xl border border-primary-300/40">
                <View style={{ width: screenWidth }}>
                  <Image
                    source={Waves850}
                    className="h-full w-full object-cover"
                  />

                  <View className="absolute bottom-0 left-0 right-0 top-0 bg-black/25 p-4">
                    <View className="flex flex-row items-center justify-between gap-2">
                      <WalletsDropdown />

                      <DotsDropdown />
                    </View>
                    <View className="flex-1"></View>

                    <View className="flex flex-row items-center justify-between pe-8">
                      <View className="flex flex-col">
                        <Text
                          style={{ textAlign: 'left' }}
                          className="font-IBM-Regular text-sm text-white">
                          {t('userWallet.balance')}
                        </Text>
                        <View className="flex flex-row items-center justify-start gap-2">
                          {isLoadingWalletBalance ? (
                            <View className="-mt-2 w-20 opacity-25">
                              <WalletBalanceSkeleton height={27} width="100%" />
                            </View>
                          ) : (
                            <Text className="pt-4 font-IBM-SemiBold text-5xl text-white">
                              {walletBalance?.toLocaleString()}
                            </Text>
                          )}
                          <Riyal
                            style={{ marginBottom: 8 }}
                            width={28}
                            height={28}
                            color="#fff"
                          />
                        </View>
                        <View className="-mt-2 flex flex-row items-center justify-center self-start rounded-xl bg-green-500/50 px-2 py-1">
                          <Text className="font-IBM-Medium text-sm text-green-100">
                            +1.65%
                          </Text>
                          <ArrowUp width={14} height={14} color="#dcfce7" />
                        </View>
                      </View>

                      <View>
                        <Image
                          source={Logo}
                          className="mt-10 size-14"
                          resizeMode="contain"
                          tintColor="white"
                        />
                      </View>
                    </View>
                  </View>
                </View>
              </View>

              <View className="mt-3 flex flex-row items-center justify-between px-8">
                {actions.map(action => (
                  <WalletAction
                    key={action.title}
                    icon={action.icon}
                    title={action.title}
                    onPress={action.onPress}
                  />
                ))}
              </View>
            </View>
          </View>
        </View>

        <View className="bg-primary-50 -mt-2 rounded-lg">
          <View className="p-5">
            <View className="mb-2 flex flex-row items-center justify-between">
              <Text
                style={{ textAlign: 'left' }}
                className="ps-2 font-IBM-SemiBold text-lg text-black">
                {t('userWallet.latestTransactions')}
              </Text>
              <TouchableOpacity
                onPress={() =>
                  router.push('/userWallet/transactions/transactions')
                }>
                <Text className="font-IBM-SemiBold text-sm text-primary-400 underline">
                  {t('userWallet.viewAll')}
                </Text>
              </TouchableOpacity>
            </View>

            <LatestTransactions />

            <View className="mt-2 flex flex-row items-center justify-between px-2">
              <Text
                style={{ textAlign: 'left' }}
                className="font-IBM-SemiBold text-xl text-black">
                {t('userWallet.thisMonth')}
              </Text>
            </View>

            <View className="-mt-1 gap-2">
              <NumbersThisMonth />

              {/* <CapitalBankAccount /> */}
            </View>
          </View>
        </View>

        <View className="h-[150px] items-center justify-center"></View>
      </ScrollView>

      <TopupBottomSheet ref={bottomSheetRef} />
    </>
  );
};

export default UserWallet;

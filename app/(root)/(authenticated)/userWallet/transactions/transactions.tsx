import HeaderWithBackButton from '@/components/constants/HeaderWithBackButton';
import { WalletTabs } from '@/components/WalletTabs';
import { StatusBar } from 'expo-status-bar';

import React, { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, View } from 'react-native';

const TransactionsScreen = () => {
  const walletScrollRef = useRef<ScrollView | null>(null);
  const { t } = useTranslation();

  return (
    <>
      <ScrollView
        showsVerticalScrollIndicator={false}
        className="bg-primary-50/50 flex-1"
        contentContainerStyle={{ paddingTop: 60 }}>
        <View className="px-5">
          <HeaderWithBackButton
            title={t('userWallet.transactionsScreen.title')}
          />
        </View>
        <WalletTabs parentScrollRef={walletScrollRef} />

        <View style={{ height: 100 }} />
      </ScrollView>
      <StatusBar style="dark" />
    </>
  );
};

export default TransactionsScreen;

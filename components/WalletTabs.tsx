import { RefObject, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { PaginatedTransactionContent } from './walletContent/PaginatedTransactionContent';

interface TabContent {
  title: string;
  label: string;
  content: React.ReactNode;
}

interface WalletabsProps {
  parentScrollRef?: RefObject<ScrollView>;
}

export const WalletTabs = ({ parentScrollRef }: WalletabsProps) => {
  const { t } = useTranslation();

  const scrollToTop = () => {
    parentScrollRef?.current?.scrollTo({ y: 0, animated: true });
  };

  const tabs: TabContent[] = [
    {
      title: 'All',
      label: t('userWallet.tabs.all'),
      content: <PaginatedTransactionContent onPageChange={scrollToTop} />,
    },
    {
      title: 'Investments',
      label: t('userWallet.tabs.investments'),
      content: (
        <PaginatedTransactionContent
          transactionType="Investment"
          onPageChange={scrollToTop}
        />
      ),
    },
    {
      title: 'Top-Up',
      label: t('userWallet.tabs.topUp'),
      content: (
        <PaginatedTransactionContent
          transactionType="TopUp"
          onPageChange={scrollToTop}
        />
      ),
    },
    {
      title: 'Withdrawals',
      label: t('userWallet.tabs.withdrawals'),
      content: <View></View>,
    },
  ];

  const [selectedTab, setSelectedTab] = useState(tabs[0].label);

  const handleCategoryPress = (tab: string) => {
    if (selectedTab === tab) {
      setSelectedTab('');
      return;
    }

    setSelectedTab(tab);

    setTimeout(() => scrollToTop(), 100);
  };

  const selectedTabContent = tabs.find(
    tab => tab.label === selectedTab,
  )?.content;

  return (
    <>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerClassName="flex flex-row justify-center px-2 mt-4">
        {tabs.map((tab, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => handleCategoryPress(tab.label)}
            className={`ms-2 flex flex-col items-start ${selectedTab === tab.label ? 'bg-primary-500 ' : 'bg-primary-100 font-IBM-Medium'} rounded-full px-8 py-2`}>
            <Text
              className={`text-sm ${selectedTab === tab.label ? 'font-IBM-SemiBold text-white' : 'font-IBM-Regular text-black'}`}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View className="mt-4 px-4">{selectedTabContent}</View>
    </>
  );
};

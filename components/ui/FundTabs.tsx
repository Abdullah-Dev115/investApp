import { Lock } from '@/constants/icons';
import { useAuthStore } from '@/lib/authStore';
import { WIDGET_CONTAINER_SHADOW } from '@/lib/constants';
import { OpportunitiesData } from '@/lib/opportunitiesStore';
import { router } from 'expo-router';
import { TFunction } from 'i18next';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import AboutContent from '../fundContent/about-content';
import AttachmentsContent from '../fundContent/attachments-content';
import DetailsContent from '../fundContent/details-content';
import MembersContent from '../fundContent/members-content';

interface TabContent {
  title: string;
  label: string;
  content: React.ReactNode;
}

const NotAuthenticated = ({ t }: { t: TFunction }) => {
  return (
    <View
      style={WIDGET_CONTAINER_SHADOW}
      className={`mt-10 flex flex-col items-center gap-4`}>
      <Lock width={60} height={60} color="#4e64c3" />
      <Text className="px-5 font-IBM-Medium text-lg">
        {t('investment.fundDetails.notAuthenticated.title')}
      </Text>
      <View className="flex flex-row items-center justify-center gap-2">
        <TouchableOpacity
          onPress={() => router.push('/(auth)/sign-in')}
          className="rounded-xl bg-primary-500 px-4 py-3">
          <Text className="font-IBM-Medium text-base text-white">
            {t('auth.login')}
          </Text>
        </TouchableOpacity>
        <Text className="font-IBM-Medium text-xl">{t('auth.or')}</Text>
        <TouchableOpacity
          onPress={() => router.push('/(auth)/register-individual')}
          className="rounded-xl bg-primary-500 px-4 py-3">
          <Text className="font-IBM-Medium text-base text-white">
            {t('auth.signUp')}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export const FundTabs = ({ fundData }: { fundData: OpportunitiesData }) => {
  const { t } = useTranslation();
  const { isAuthenticated } = useAuthStore();

  const tabs: TabContent[] = [
    {
      title: 'About',
      label: t('investment.fundDetails.tabs.about'),
      content: <AboutContent fundData={fundData} />,
    },
    {
      title: 'Details',
      label: t('investment.fundDetails.tabs.details'),
      content: isAuthenticated ? (
        <DetailsContent fundData={fundData} />
      ) : (
        <NotAuthenticated t={t} />
      ),
    },
    {
      title: 'Attachments',
      label: t('investment.fundDetails.tabs.attachments'),
      content: isAuthenticated ? (
        <AttachmentsContent fundData={fundData} />
      ) : (
        <NotAuthenticated t={t} />
      ),
    },
    {
      title: 'Members',
      label: t('investment.fundDetails.tabs.members'),
      content: isAuthenticated ? (
        <MembersContent fundData={fundData} />
      ) : (
        <NotAuthenticated t={t} />
      ),
    },
  ];

  const [selectedTab, setSelectedTab] = useState(tabs[0].label);

  const handleCategoryPress = (tab: string) => {
    if (selectedTab === tab) {
      setSelectedTab('');
      return;
    }

    setSelectedTab(tab);
  };

  const selectedTabContent = tabs.find(
    tab => tab.label === selectedTab,
  )?.content;

  return (
    <>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerClassName="flex flex-row px-2">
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

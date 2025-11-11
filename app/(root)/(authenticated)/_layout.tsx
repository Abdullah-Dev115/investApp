import { Chart, Logo, UserGear, UserWalletFill } from '@/constants/icons';
import { useAuthStore } from '@/lib/authStore';
import { BlurView } from 'expo-blur';
import { Tabs, useSegments } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Image, Text, View } from 'react-native';

const TabIcon = ({
  icon,
  focused,
  title,
}: {
  icon: any;
  focused: boolean;
  title: string;
}) => {
  return (
    <View
      className={`mt-3 flex flex-col items-center justify-center gap-1  px-4 py-6 ${
        focused ? 'rounded-2xl' : 'bg-transparent'
      }`}>
      <Image
        source={icon}
        tintColor={focused ? '#4e64c3' : '#666876'}
        resizeMode="contain"
        className="size-5"
      />
      <Text
        className={`h-4 w-full font-IBM text-[10px] ${focused ? 'font-IBM-Bold text-primary-500' : 'font-IBM-Regular text-gray-600'}`}>
        {title}
      </Text>
    </View>
  );
};

const TabsLayout = () => {
  const { t } = useTranslation();
  const segments = useSegments();
  const { isAuthenticated } = useAuthStore();

  const isFundDetailsScreen =
    segments.includes('[id]') && segments.includes('fund-details');
  const isInvestmentScreen =
    segments.includes('[id]') && segments.includes('invest');
  // const isTransactionsScreen =
  //   segments.includes('userWallet') && segments.includes('transactions');

  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        tabBarBackground: () => (
          <BlurView
            intensity={100}
            tint="light"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              overflow: 'hidden',
              backgroundColor: 'white',

              borderRadius: 24,
            }}
          />
        ),
        tabBarStyle:
          isFundDetailsScreen || isInvestmentScreen
            ? { display: 'none' }
            : {
                backgroundColor: 'transparent',
                borderTopColor: '#0061FF1A',
                borderTopWidth: 1,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.15,
                shadowRadius: 3.84,
                elevation: 5,
                position: 'absolute',
                paddingHorizontal: 10,
                paddingTop: 10,
                borderRadius: 24,
                marginVertical: 15,
                marginHorizontal: 20,
                height: 65,
              },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          headerShown: false,
        }}
      />
      <Tabs.Screen
        name="investment"
        options={{
          title: 'Investment',
          headerShown: false,
          tabBarIcon: ({ focused }) => {
            return (
              <TabIcon
                icon={Logo}
                focused={focused}
                title={t('navigation.investment')}
              />
            );
          },
        }}
      />

      <Tabs.Screen
        name="userWallet"
        options={{
          href: isAuthenticated ? '/userWallet' : null,
          title: 'userWallet',
          headerShown: false,
          tabBarIcon: ({ focused }) => {
            return (
              <TabIcon
                icon={UserWalletFill}
                focused={focused}
                title={t('navigation.wallet')}
              />
            );
          },
        }}
      />

      <Tabs.Screen
        name="reports"
        options={{
          href: isAuthenticated ? '/reports' : null,
          title: 'reports',
          headerShown: false,
          tabBarIcon: ({ focused }) => {
            return (
              <TabIcon
                icon={Chart}
                focused={focused}
                title={t('navigation.reports')}
              />
            );
          },
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'settings',
          headerShown: false,
          tabBarIcon: ({ focused }) => {
            return (
              <TabIcon
                icon={UserGear}
                focused={focused}
                title={t('navigation.settings')}
              />
            );
          },
        }}
      />
    </Tabs>
  );
};

export default TabsLayout;

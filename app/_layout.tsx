import '@/lib/i18n';
import { PortalHost } from '@rn-primitives/portal';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import 'react-native-reanimated';
import './globals.css';

import ActivityTracker from '@/components/auth/ActivityTracker';
import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme } from '@/lib/useColorScheme';
import { LanguageProvider, useLanguage } from '@/lib/useLanguageContext';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';

const RTLRoot: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { language } = useLanguage();

  return (
    <View
      style={{
        flex: 1,
        direction: language === 'en' ? 'ltr' : 'rtl',
      }}>
      {children}
    </View>
  );
};

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const { isDarkColorScheme } = useColorScheme();

  const [fontLoaded] = useFonts({
    'IBM-Thin': require('../assets/fonts/IBMPlexSansArabic-Thin.ttf'),
    'IBM-ExtraLight': require('../assets/fonts/IBMPlexSansArabic-ExtraLight.ttf'),
    'IBM-Light': require('../assets/fonts/IBMPlexSansArabic-Light.ttf'),
    'IBM-Medium': require('../assets/fonts/IBMPlexSansArabic-Medium.ttf'),
    'IBM-Regular': require('../assets/fonts/IBMPlexSansArabic-Regular.ttf'),
    'IBM-SemiBold': require('../assets/fonts/IBMPlexSansArabic-SemiBold.ttf'),
    'IBM-Bold': require('../assets/fonts/IBMPlexSansArabic-Bold.ttf'),
  });

  useEffect(() => {
    if (fontLoaded) {
      SplashScreen.hide();
    }
  }, [fontLoaded]);

  return (
    <>
      <StatusBar style={isDarkColorScheme ? 'light' : 'dark'} />
      <LanguageProvider>
        <RTLRoot>
          <ActivityTracker>
            <Stack screenOptions={{ headerShown: false }}>
              <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            </Stack>
          </ActivityTracker>
        </RTLRoot>
      </LanguageProvider>

      <PortalHost />
    </>
  );
}

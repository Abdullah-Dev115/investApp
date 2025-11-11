import SignInTabs from '@/components/auth/signInTabs';
import AuthHeader from '@/components/constants/AuthHeader';
import { Text, TextClassContext } from '@/components/ui/rnr/text';
import { useAuthStore } from '@/lib/authStore';
import { useFocusEffect } from 'expo-router';
import React, { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, View } from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

const SignInScreen = () => {
  const { t } = useTranslation();
  const { logout, isAuthenticated } = useAuthStore();

  useFocusEffect(
    useCallback(() => {
      if (isAuthenticated) {
        logout();
        console.log('Clear auth data');
      }
    }, []),
  );

  return (
    <>
      <SafeAreaView className="relative flex-1 bg-ios-gray-200 px-5 pt-4">
        <AuthHeader />

        {/* Body */}
        <ScrollView className="h-full flex-1 flex-col rounded-3xl bg-white px-2">
          {/* Title and Description */}
          <View className="mt-12">
            <TextClassContext.Provider value="text-center text-balance text-black">
              <Text className="font-IBM-SemiBold text-2xl">
                {t('auth.login')}
                <Text className="font-IBM-Regular text-base">
                  {'\n'}
                  {t('auth.loginDescription')}
                </Text>
              </Text>
            </TextClassContext.Provider>
          </View>

          <View className="mt-12 px-2">
            <SignInTabs />
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
};

export default SignInScreen;

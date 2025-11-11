import { ChevronLeft, ChevronRight, Globe } from '@/constants/icons';
import { useLanguage } from '@/lib/useLanguageContext';
import { router } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const RegisterAsCompany = () => {
  const { language, changeLanguage, isRTL } = useLanguage();

  const toggleLanguage = () => {
    changeLanguage(language === 'en' ? 'ar' : 'en');
  };
  return (
    <SafeAreaView className="relative flex-1 bg-ios-gray-200 px-5 pt-4">
      <View className="mb-4 h-10 flex-row items-center justify-between">
        {/* Back */}
        <TouchableOpacity
          onPress={() => {
            router.back();
          }}
          className="flex size-10 items-center justify-center rounded-full bg-white p-2">
          {isRTL ? (
            <ChevronRight width={16} height={16} fill="black" />
          ) : (
            <ChevronLeft width={16} height={16} fill="black" />
          )}
        </TouchableOpacity>
        {/* Language */}
        <TouchableOpacity
          onPress={toggleLanguage}
          className="h-full flex-row items-center justify-center gap-2 rounded-full bg-white px-4">
          <Globe width={16} height={16} fill="black" />
          <Text className="font-IBM-Medium text-lg text-black">
            {language === 'en' ? 'العربية' : 'English'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default RegisterAsCompany;

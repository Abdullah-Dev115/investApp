import { ChevronLeft, ChevronRight, Globe } from '@/constants/icons';
import { useLanguage } from '@/lib/useLanguageContext';
import { router } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

const AuthHeader = () => {
  const { isRTL, language, changeLanguage } = useLanguage();

  const toggleLanguage = () => {
    changeLanguage(language === 'en' ? 'ar' : 'en');
  };

  return (
    <View className="mb-4 h-10 flex-row items-center justify-between">
      <TouchableOpacity
        onPress={() => {
          router.back();
        }}
        className="flex size-10 items-center justify-center rounded-full bg-white p-2">
        {isRTL ? (
          <ChevronRight width={16} height={16} color="black" />
        ) : (
          <ChevronLeft width={16} height={16} color="black" />
        )}
      </TouchableOpacity>

      <TouchableOpacity
        onPress={toggleLanguage}
        className="h-full flex-row items-center justify-center gap-2 rounded-full bg-white px-4">
        <Globe width={16} height={16} fill="black" />
        <Text className="font-IBM-Medium text-lg text-black">
          {language === 'en' ? 'العربية' : 'English'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default AuthHeader;

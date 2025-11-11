import { Globe } from '@/constants/icons';
import { useLanguage } from '@/lib/useLanguageContext';

import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const LanguageSwitcher = () => {
  const { language, changeLanguage } = useLanguage();

  const toggleLanguage = () => {
    changeLanguage(language === 'en' ? 'ar' : 'en');
  };

  const { top } = useSafeAreaInsets();

  return (
    <TouchableOpacity
      onPress={toggleLanguage}
      className={`absolute  top-0 flex-row items-center justify-center gap-2 rounded-full border border-black/10 bg-black/5 px-4 py-1.5 ${language === 'en' ? 'left-4' : 'right-4'}`}
      style={{
        marginTop: top,
      }}>
      <Globe width={16} height={16} fill="#50535b" />
      <Text className="font-IBM-Medium text-lg text-gray-700">
        {language === 'en' ? 'العربية' : 'English'}
      </Text>
    </TouchableOpacity>
  );
};

export default LanguageSwitcher;

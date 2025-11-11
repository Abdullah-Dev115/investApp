import * as Localization from 'expo-localization';
import { createContext, useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { I18nManager } from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

type Language = 'en' | 'ar';

interface LanguageContextProps {
  language: Language;
  changeLanguage: (lang: Language) => void;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(
  undefined,
);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { i18n } = useTranslation();
  const [language, setLanguage] = useState<Language>('en');
  const [isRTL, setIsRTL] = useState(false);

  useEffect(() => {
    const loadLanguage = async () => {
      try {
        const savedLanguage = await AsyncStorage.getItem('userLanguage');
        const deviceLanguage = Localization.getLocales()[0]?.languageCode;
        const languageToUse =
          (savedLanguage as Language) ||
          (deviceLanguage === 'ar' ? 'ar' : 'en');

        setLanguage(languageToUse);
        const shouldBeRTL = languageToUse === 'ar';
        setIsRTL(shouldBeRTL);

        I18nManager.forceRTL(shouldBeRTL);

        i18n.changeLanguage(languageToUse);
      } catch (error) {
        console.log('Error in loading the language: ', error);
      }
    };

    loadLanguage();
  }, [i18n]);

  const changeLanguage = async (language: Language) => {
    try {
      await AsyncStorage.setItem('userLanguage', language);
      setLanguage(language);
      const shouldBeRTL = language === 'ar';
      setIsRTL(shouldBeRTL);

      I18nManager.forceRTL(shouldBeRTL);
      I18nManager.allowRTL(true);

      i18n.changeLanguage(language);
    } catch (error) {
      console.log('Error in saving the language: ', error);
    }
  };

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLangauge must be within the LanguageProvider');
  }
  return context;
};

import * as Localization from 'expo-localization';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import ar from '../locales/ar.json';
import en from '../locales/en.json';

const resources = {
  en: { translation: en },
  ar: { translation: ar },
};

i18n
  .use(initReactI18next) // Pass the i18n instance to react-i18next
  .init({
    // Set the default language based on device locale, fallback to English
    lng: Localization.getLocales()[0]?.languageCode === 'ar' ? 'ar' : 'en',
    fallbackLng: 'en', // Fallback language if translation is missing
    debug: __DEV__, // Enable debug mode in development

    resources,

    interpolation: {
      escapeValue: false, // React already escapes values
    },

    // Configure for RTL languages like Arabic
    react: {
      useSuspense: false, // Disable suspense for React Native
    },
  });

export default i18n;

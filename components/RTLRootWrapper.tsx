import { useLanguage } from '@/lib/useLanguageContext';
import React, { useEffect } from 'react';
import { I18nManager, Platform, View } from 'react-native';

interface RTLRootWrapperProps {
  children: React.ReactNode;
}

export const RTLRootWrapper: React.FC<RTLRootWrapperProps> = ({ children }) => {
  const { isRTL, language } = useLanguage();

  useEffect(() => {
    // Ensure I18nManager is in sync with our language state
    if (I18nManager.isRTL !== isRTL) {
      I18nManager.forceRTL(isRTL);
    }
  }, [isRTL]);

  return (
    <View
      style={{
        flex: 1,
        // Apply writing direction for web compatibility
        ...(Platform.OS === 'web' && {
          direction: isRTL ? 'rtl' : 'ltr',
        }),
      }}
      // For React Native, we rely on I18nManager.forceRTL()
      // but this helps with any components that check direction manually
    >
      {children}
    </View>
  );
};

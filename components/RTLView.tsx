import { useLanguage } from '@/lib/useLanguageContext';
import React from 'react';
import { View, ViewProps } from 'react-native';

interface RTLViewProps extends ViewProps {
  children: React.ReactNode;
  reverseRow?: boolean; // Whether to reverse flex-row in RTL
}

export const RTLView: React.FC<RTLViewProps> = ({
  children,
  style,
  className,
  reverseRow = false,
  ...props
}) => {
  const { isRTL } = useLanguage();

  const rtlStyle =
    reverseRow && isRTL ? { flexDirection: 'row-reverse' as const } : {};

  return (
    <View style={[rtlStyle, style]} className={className} {...props}>
      {children}
    </View>
  );
};

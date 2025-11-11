import { useLanguage } from '@/lib/useLanguageContext';
import { cn } from '@/lib/utils';
import * as React from 'react';
import { TextInput, type TextInputProps } from 'react-native';

function Input({
  className,
  placeholderClassName,
  onFocus,
  onBlur,
  style,
  ...props
}: TextInputProps & {
  ref?: React.RefObject<TextInput>;
}) {
  const [isFocused, setIsFocused] = React.useState(false);
  const { isRTL } = useLanguage();

  const handleFocus = (e: any) => {
    setIsFocused(true);
    onFocus?.(e);
  };

  const handleBlur = (e: any) => {
    setIsFocused(false);
    onBlur?.(e);
  };

  return (
    <TextInput
    
      className={cn(
        'native:h-12 native:text-lg native:leading-[1.25] h-12 rounded-xl border border-input bg-ios-gray-200 px-3 text-base text-foreground file:border-0 file:bg-transparent file:font-medium placeholder:text-muted-foreground web:flex web:w-full web:py-2 web:ring-offset-background web:focus-visible:outline-none web:focus-visible:ring-2 web:focus-visible:ring-ring web:focus-visible:ring-offset-2 lg:text-sm',
        // Add focus state styling
        isFocused && 'border-primary-500 bg-ios-gray-100',
        props.editable === false && 'opacity-50 web:cursor-not-allowed',
        className,
      )}
      placeholderClassName={cn('text-muted-foreground', placeholderClassName)}
      onFocus={handleFocus}
      onBlur={handleBlur}
      style={[
        {
          textAlign: isRTL ? 'right' : 'left',
          writingDirection: isRTL ? 'rtl' : 'ltr',
        },
        style,
      ]}
      {...props}
    />
  );
}

export { Input };

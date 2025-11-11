import { Image } from 'expo-image';
import * as React from 'react';
import { Text, TextProps, View, ViewProps } from 'react-native';

import { cn } from '@/lib/utils';

interface MinimalCardProps extends ViewProps {
  children?: React.ReactNode;
  className?: string;
}

const MinimalCard = React.forwardRef<View, MinimalCardProps>(
  ({ className, children, ...props }, ref) => (
    <View
      ref={ref}
      className={cn(
        'rounded-[24px] bg-neutral-50 p-2 no-underline shadow-sm transition-colors hover:bg-neutral-100',
        'shadow-[0px_1px_1px_0px_rgba(0,0,0,0.05),0px_1px_1px_0px_rgba(255,252,240,0.5)_inset,0px_0px_0px_1px_hsla(0,0%,100%,0.1)_inset,0px_0px_1px_0px_rgba(28,27,26,0.5)]',
        className,
      )}
      {...props}>
      {children}
    </View>
  ),
);
MinimalCard.displayName = 'MinimalCard';

interface MinimalCardImageProps extends ViewProps {
  src: string;
  alt: string;
  className?: string;
}

const MinimalCardImage = React.forwardRef<View, MinimalCardImageProps>(
  ({ className, alt, src, ...props }, ref) => (
    <View
      ref={ref}
      className={cn(
        'relative mb-6 h-[190px] w-full rounded-[20px]',
        'shadow-[0px_1px_1px_0px_rgba(0,0,0,0.05),0px_1px_1px_0px_rgba(255,252,240,0.5)_inset,0px_0px_0px_1px_hsla(0,0%,100%,0.1)_inset,0px_0px_1px_0px_rgba(28,27,26,0.5)]',
        'dark:shadow-[0_1px_0_0_rgba(255,255,255,0.03)_inset,0_0_0_1px_rgba(255,255,255,0.03)_inset,0_0_0_1px_rgba(0,0,0,0.1),0_2px_2px_0_rgba(0,0,0,0.1),0_4px_4px_0_rgba(0,0,0,0.1),0_8px_8px_0_rgba(0,0,0,0.1)]',
        className,
      )}
      {...props}>
      <Image
        source={src}
        alt={alt}
        style={{ width: 300, height: 300 }}
        className="absolute inset-0 size-full rounded-[16px] object-cover "
      />
      <View className="absolute inset-0 rounded-[16px]">
        <View
          className={cn(
            'absolute inset-0 rounded-[16px]',
            'shadow-[0px_0px_0px_1px_rgba(0,0,0,.07),0px_0px_0px_3px_#fff,0px_0px_0px_4px_rgba(0,0,0,.08)]',
            'dark:shadow-[0px_0px_0px_1px_rgba(0,0,0,.07),0px_0px_0px_3px_rgba(100,100,100,0.3),0px_0px_0px_4px_rgba(0,0,0,.08)]',
          )}
        />
        <View
          className={cn(
            'absolute inset-0 rounded-[16px]',
            'dark:shadow-[0px_1px_1px_0px_rgba(0,0,0,0.15),0px_1px_1px_0px_rgba(0,0,0,0.15)_inset,0px_0px_0px_1px_rgba(0,0,0,0.15)_inset,0px_0px_1px_0px_rgba(0,0,0,0.15)]',
          )}
        />
      </View>
    </View>
  ),
);
MinimalCardImage.displayName = 'MinimalCardImage';

interface MinimalCardTitleProps extends TextProps {
  className?: string;
}

const MinimalCardTitle = React.forwardRef<Text, MinimalCardTitleProps>(
  ({ className, ...props }, ref) => (
    <Text
      ref={ref}
      className={cn('mt-2 px-1 text-lg font-semibold leading-tight', className)}
      {...props}
    />
  ),
);
MinimalCardTitle.displayName = 'MinimalCardTitle';

interface MinimalCardDescriptionProps extends TextProps {
  className?: string;
}

const MinimalCardDescription = React.forwardRef<
  Text,
  MinimalCardDescriptionProps
>(({ className, ...props }, ref) => (
  <Text
    ref={ref}
    className={cn('px-1 pb-2 text-sm text-neutral-500', className)}
    {...props}
  />
));
MinimalCardDescription.displayName = 'MinimalCardDescription';

interface MinimalCardContentProps extends ViewProps {
  className?: string;
}

const MinimalCardContent = React.forwardRef<View, MinimalCardContentProps>(
  ({ className, ...props }, ref) => (
    <View ref={ref} className={cn('p-6 pt-0', className)} {...props} />
  ),
);
MinimalCardContent.displayName = 'MinimalCardContent';

interface MinimalCardFooterProps extends ViewProps {
  className?: string;
}

const MinimalCardFooter = React.forwardRef<View, MinimalCardFooterProps>(
  ({ className, ...props }, ref) => (
    <View
      ref={ref}
      className={cn('flex items-center p-6 pt-0', className)}
      {...props}
    />
  ),
);
MinimalCardFooter.displayName = 'MinimalCardFooter';

export {
  MinimalCard,
  MinimalCardContent,
  MinimalCardDescription,
  MinimalCardFooter,
  MinimalCardImage,
  MinimalCardTitle,
};

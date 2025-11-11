import { Text, TextClassContext } from '@/components/ui/text';
import { cn } from '@/lib/utils';
import { type LucideIcon } from 'lucide-react-native';
import * as React from 'react';
import { View, type ViewProps } from 'react-native';
import { Icon } from './icon';

function Alert({
  className,
  variant,
  children,
  icon,
  iconClassName,
  ...props
}: ViewProps &
  React.RefAttributes<View> & {
    icon: LucideIcon;
    variant?: 'default' | 'destructive';
    iconClassName?: string;
  }) {
  return (
    <TextClassContext.Provider
      value={cn(
        'text-base text-foreground',
        variant === 'destructive' && 'text-destructive',
        className,
      )}>
      <View
        role="alert"
        className={cn(
          'relative flex w-full flex-row items-center justify-center rounded-lg border border-border bg-card px-4 py-4',
          className,
        )}
        {...props}>
        <View className="flex flex-row items-center justify-start gap-2">
          <Icon
            as={icon}
            className={cn(
              'size-5',
              variant === 'destructive' && 'text-destructive',
              iconClassName,
            )}
          />

          <View className="flex flex-col">{children}</View>
        </View>
      </View>
    </TextClassContext.Provider>
  );
}

function AlertTitle({
  className,
  ...props
}: React.ComponentProps<typeof Text> & React.RefAttributes<Text>) {
  return (
    <Text
      className={cn('min-h-4 pt-1 font-medium leading-none', className)}
      {...props}
    />
  );
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<typeof Text> & React.RefAttributes<Text>) {
  const textClass = React.useContext(TextClassContext);
  return (
    <Text
      className={cn(
        'text-sm leading-relaxed text-muted-foreground',
        textClass?.includes('text-destructive') && 'text-destructive/90',
        className,
      )}
      {...props}
    />
  );
}

export { Alert, AlertDescription, AlertTitle };

import { cn } from '@/lib/utils';
import * as Slot from '@rn-primitives/slot';
import * as React from 'react';
import { Text as RNText, StyleProp, TextStyle } from 'react-native';

const TextClassContext = React.createContext<string | undefined>(undefined);

function Text({
  className,
  asChild = false,
  style,
  ...props
}: React.ComponentProps<typeof RNText> & {
  ref?: React.RefObject<RNText>;
  style?: StyleProp<TextStyle>;
  asChild?: boolean;
}) {
  const textClass = React.useContext(TextClassContext);
  const Component = asChild ? Slot.Text : RNText;
  return (
    <Component
      style={style}
      className={cn(
        'text-base text-foreground web:select-text',
        textClass,
        className,
      )}
      {...props}
    />
  );
}

export { Text, TextClassContext };

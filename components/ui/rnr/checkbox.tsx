import * as CheckboxPrimitive from '@rn-primitives/checkbox';
import * as React from 'react';
import { Platform } from 'react-native';

import { cn } from '@/lib/utils';
import { Check } from 'lucide-react-native';

function Checkbox({
  className,
  ...props
}: CheckboxPrimitive.RootProps & {
  ref?: React.RefObject<CheckboxPrimitive.RootRef>;
}) {
  return (
    <CheckboxPrimitive.Root
      className={cn(
        'web:peer native:h-[16] native:w-[16] native:rounded-md h-4 w-4 shrink-0 rounded-sm border border-primary-300 disabled:cursor-not-allowed disabled:opacity-50 web:ring-offset-background web:focus-visible:outline-none web:focus-visible:ring-2 web:focus-visible:ring-ring web:focus-visible:ring-offset-2',
        props.checked && 'bg-primary-500',
        className,
      )}
      {...props}>
      <CheckboxPrimitive.Indicator
        className={cn('h-full w-full items-center justify-center')}>
        <Check
          color="white"
          size={12}
          strokeWidth={Platform.OS === 'web' ? 2.5 : 3.5}
          className="text-white"
        />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };

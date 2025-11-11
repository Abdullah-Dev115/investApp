import { TextClassContext } from '@/components/ui/rnr/text';
import { cn } from '@/lib/utils';
import * as Slot from '@rn-primitives/slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { View, ViewProps } from 'react-native';

const badgeVariants = cva(
  'web:inline-flex items-center rounded-full px-2.5 py-0.5 web:transition-colors web:focus:outline-none web:focus:ring-2 web:focus:ring-ring web:focus:ring-offset-2',
  {
    variants: {
      variant: {
        default:
          'border-transparent bg-primary web:hover:opacity-80 active:opacity-80',
        investmentCard:
          'rounded-lg bg-primary-50 py-1 border border-primary-200',
        completed: 'rounded-lg bg-[#07BE68] py-1 border-none',
        investment: 'rounded-lg bg-primary-500 py-1 border-none',
        settlement: 'rounded-lg bg-gray-200 py-1 border-none',
        glassy:
          'rounded-lg bg-primary-300/15 py-0.5 px-3 border border-white/25 items-center justify-center',
        secondary:
          'border-transparent bg-secondary web:hover:opacity-80 active:opacity-80',
        destructive:
          'border-transparent bg-destructive web:hover:opacity-80 active:opacity-80',
        outline: 'text-foreground',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

const badgeTextVariants = cva('text-xs font-semibold ', {
  variants: {
    variant: {
      default: 'text-primary-foreground',
      secondary: 'text-secondary-foreground',
      destructive: 'text-destructive-foreground',
      outline: 'text-foreground',
      investmentCard: 'text-primary-700',
      completed: 'text-white',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

type BadgeProps = ViewProps & {
  asChild?: boolean;
} & VariantProps<typeof badgeVariants>;

function Badge({ className, variant, asChild, ...props }: BadgeProps) {
  const Component = asChild ? Slot.View : View;
  return (
    <TextClassContext.Provider value={badgeTextVariants({ variant })}>
      <Component
        className={cn(badgeVariants({ variant }), className)}
        {...props}
      />
    </TextClassContext.Provider>
  );
}

export { Badge, badgeTextVariants, badgeVariants };
export type { BadgeProps };

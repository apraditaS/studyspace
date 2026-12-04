
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '@/lib/utils';

const badgeVariants = cva(
  [
    'inline-flex w-fit shrink-0 items-center justify-center',
    'gap-1.5 whitespace-nowrap rounded-full',
    'border border-transparent px-3 py-1',
    'text-xs font-semibold',
    'transition-colors motion-reduce:transition-none',
    '[&>svg]:size-3 [&>svg]:shrink-0',
    '[&>svg]:pointer-events-none',
    'focus-visible:ring-2 focus-visible:ring-ring',
    'focus-visible:ring-offset-2',
    'aria-invalid:border-destructive',
  ],
  {
    variants: {
      variant: {
        default:
          'bg-primary text-primary-foreground [a&]:hover:bg-primary/90',

        secondary:
          'bg-secondary text-secondary-foreground',

        destructive:
          'bg-destructive text-destructive-foreground',

        outline:
          'border-border bg-transparent text-foreground',

        muted:
          'bg-muted text-foreground',

        accent:
          'bg-lime text-forest',

        success:
          'bg-green-100 text-success dark:bg-green-950 dark:text-green-300',

        warning:
          'bg-amber-100 text-warning dark:bg-amber-950 dark:text-amber-300',

        error:
          'bg-red-100 text-error dark:bg-red-950 dark:text-red-300',

        info:
          'bg-blue-100 text-info dark:bg-blue-950 dark:text-blue-300',
      },
    },

    defaultVariants: {
      variant: 'default',
    },
  },
);

function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<'span'> &
  VariantProps<typeof badgeVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : 'span';

  return (
    <Comp
      data-slot="badge"
      className={cn(
        badgeVariants({ variant }),
        className,
      )}
      {...props}
    />
  );
}

export { Badge, badgeVariants };


import * as React from 'react';

import { cn } from '@/lib/utils';

function Input({
  className,
  type,
  ...props
}: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'flex h-11 w-full min-w-0 rounded-input',
        'border border-input bg-card px-3.5 py-2',
        'text-base text-foreground md:text-sm',
        'placeholder:text-muted-foreground',
        'transition-colors duration-200 motion-reduce:transition-none',

        'hover:border-ring/70',

        'focus-visible:border-ring',
        'focus-visible:ring-2 focus-visible:ring-ring/20',

        'disabled:cursor-not-allowed disabled:opacity-50',
        'disabled:bg-muted disabled:hover:border-input',

        'aria-invalid:border-destructive',
        'aria-invalid:ring-destructive/20',
        'aria-invalid:focus-visible:ring-destructive/20',

        'file:inline-flex file:h-7 file:border-0',
        'file:bg-transparent file:text-sm',
        'file:font-medium file:text-foreground',

        className,
      )}
      {...props}
    />
  );
}

export { Input };

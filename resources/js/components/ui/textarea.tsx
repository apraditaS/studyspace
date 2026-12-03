
import * as React from 'react';

import { cn } from '@/lib/utils';

function Textarea({
    className,
    ...props
}: React.ComponentProps<'textarea'>) {
    return (
        <textarea
            data-slot="textarea"
            className={cn(
                'flex min-h-[120px] w-full min-w-0 resize-y',
                'rounded-input border border-input bg-card',
                'px-3.5 py-3',
                'text-base leading-relaxed text-foreground md:text-sm',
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

                className,
            )}
            {...props}
        />
    );
}

export { Textarea };

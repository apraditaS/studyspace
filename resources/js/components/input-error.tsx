import type { HTMLAttributes } from 'react';

import { cn } from '@/lib/utils';

export default function InputError({
    message,
    className,
    ...props
}: HTMLAttributes<HTMLParagraphElement> & {
    message?: string;
}) {
    if (!message) {
        return null;
    }

    return (
        <p
            {...props}
            className={cn(
                'text-xs leading-relaxed font-medium',
                'text-error dark:text-red-400',
                className,
            )}
            role="alert"
        >
            {message}
        </p>
    );
}

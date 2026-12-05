import type { ComponentProps } from 'react';

import { SidebarInset } from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';
import type { AppVariant } from '@/types';

type Props = ComponentProps<'main'> & {
    variant?: AppVariant;
};

export function AppContent({
    variant = 'sidebar',
    children,
    className,
    ...props
}: Props) {
    const contentClassName = cn(
        'flex min-w-0 flex-1 flex-col',
        'bg-background text-foreground',
        className,
    );

    if (variant === 'sidebar') {
        return (
            <SidebarInset className={contentClassName} {...props}>
                {children}
            </SidebarInset>
        );
    }

    return (
        <main
            className={cn('mx-auto w-full max-w-[1440px]', contentClassName)}
            {...props}
        >
            {children}
        </main>
    );
}

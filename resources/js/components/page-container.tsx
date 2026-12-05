import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils';

type PageContainerProps = ComponentProps<'div'> & {
    size?: 'default' | 'narrow' | 'full';
};

const sizeClasses = {
    default: 'max-w-[1440px]',
    narrow: 'max-w-3xl',
    full: 'max-w-none',
};

export default function PageContainer({
    size = 'default',
    className,
    children,
    ...props
}: PageContainerProps) {
    return (
        <div
            data-slot="page-container"
            className={cn(
                'mx-auto flex w-full min-w-0 flex-col',
                'gap-6 px-4 py-6',
                'sm:px-6 lg:px-8 lg:py-8',
                sizeClasses[size],
                className,
            )}
            {...props}
        >
            {children}
        </div>
    );
}

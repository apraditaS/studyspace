import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils';

type BentoGridProps = ComponentProps<'div'>;

type BentoGridSpan = 3 | 4 | 5 | 6 | 7 | 8 | 9 | 12;

type BentoGridItemProps = ComponentProps<'div'> & {
    span?: BentoGridSpan;
    tabletSpan?: 1 | 2;
};

const spanClasses: Record<BentoGridSpan, string> = {
    3: 'xl:col-span-3',
    4: 'xl:col-span-4',
    5: 'xl:col-span-5',
    6: 'xl:col-span-6',
    7: 'xl:col-span-7',
    8: 'xl:col-span-8',
    9: 'xl:col-span-9',
    12: 'xl:col-span-12',
};

const tabletSpanClasses = {
    1: 'sm:col-span-1',
    2: 'sm:col-span-2',
};

export function BentoGrid({ className, children, ...props }: BentoGridProps) {
    return (
        <div
            data-slot="bento-grid"
            className={cn(
                'grid min-w-0 grid-cols-1 gap-4',
                'sm:grid-cols-2 xl:grid-cols-12',
                className,
            )}
            {...props}
        >
            {children}
        </div>
    );
}

export function BentoGridItem({
    span = 4,
    tabletSpan = span >= 8 ? 2 : 1,
    className,
    children,
    ...props
}: BentoGridItemProps) {
    return (
        <div
            data-slot="bento-grid-item"
            className={cn(
                'col-span-1 flex min-w-0 flex-col',
                tabletSpanClasses[tabletSpan],
                spanClasses[span],
                className,
            )}
            {...props}
        >
            {children}
        </div>
    );
}

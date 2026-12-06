import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

type PageHeaderProps = {
    title: string;
    description?: string;
    eyebrow?: string;
    actions?: ReactNode;
    className?: string;
};

export default function PageHeader({
    title,
    description,
    eyebrow,
    actions,
    className,
}: PageHeaderProps) {
    return (
        <header
            data-slot="page-header"
            className={cn(
                'flex min-w-0 flex-col gap-4',
                'sm:flex-row sm:items-start sm:justify-between',
                className,
            )}
        >
            <div className="min-w-0 flex-1 space-y-2">
                {eyebrow && (
                    <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
                        {eyebrow}
                    </p>
                )}

                <h1 className="text-2xl leading-tight font-bold tracking-tight break-words text-foreground sm:text-3xl">
                    {title}
                </h1>

                {description && (
                    <p className="text-sm leading-relaxed text-muted-foreground">
                        {description}
                    </p>
                )}
            </div>

            {actions && (
                <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
                    {actions}
                </div>
            )}
        </header>
    );
}

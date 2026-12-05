import { CircleAlert, RefreshCw } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type ErrorStateProps = {
    title?: string;
    description?: string;
    retryLabel?: string;
    onRetry?: () => void;
    className?: string;
};

export default function ErrorState({
    title = 'Something went wrong',
    description = 'Please try again in a moment.',
    retryLabel = 'Try again',
    onRetry,
    className,
}: ErrorStateProps) {
    return (
        <div
            data-slot="error-state"
            className={cn(
                'flex min-w-0 flex-col items-center',
                'justify-center gap-4 text-center',
                'rounded-card border border-border',
                'bg-card px-6 py-12 text-card-foreground',
                className,
            )}
        >
            <div className="flex size-16 items-center justify-center rounded-full bg-red-100 text-error dark:bg-red-950 dark:text-red-300">
                <CircleAlert className="size-8" aria-hidden="true" />
            </div>

            <div role="alert" className="max-w-sm space-y-2">
                <h3 className="text-xl font-bold">{title}</h3>

                <p className="text-sm leading-relaxed text-muted-foreground">
                    {description}
                </p>
            </div>

            {onRetry && (
                <Button type="button" variant="outline" onClick={onRetry}>
                    <RefreshCw aria-hidden="true" />
                    {retryLabel}
                </Button>
            )}
        </div>
    );
}

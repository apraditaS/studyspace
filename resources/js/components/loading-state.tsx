import { Spinner } from '@/components/ui/spinner';
import { cn } from '@/lib/utils';

type LoadingStateProps = {
    title?: string;
    description?: string;
    className?: string;
};

export default function LoadingState({
    title = 'Loading...',
    description,
    className,
}: LoadingStateProps) {
    return (
        <div
            data-slot="loading-state"
            className={cn(
                'flex min-w-0 flex-col items-center',
                'justify-center gap-4 text-center',
                'rounded-card border border-border',
                'bg-card px-6 py-12 text-card-foreground',
                className,
            )}
        >
            <div className="flex size-16 items-center justify-center rounded-full bg-lime text-forest">
                <Spinner
                    className="size-8"
                    aria-hidden="true"
                    role="presentation"
                />
            </div>

            <div role="status" className="max-w-sm space-y-2">
                <p className="text-xl font-bold">{title}</p>

                {description && (
                    <p className="text-sm leading-relaxed text-muted-foreground">
                        {description}
                    </p>
                )}
            </div>
        </div>
    );
}

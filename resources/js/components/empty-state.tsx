import { Inbox, Plus, type LucideIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type EmptyStateProps = {
    icon?: LucideIcon;
    title: string;
    description?: string;
    actionLabel?: string;
    onAction?: () => void;
    className?: string;
};

export default function EmptyState({
    icon: Icon = Inbox,
    title,
    description,
    actionLabel,
    onAction,
    className,
}: EmptyStateProps) {
    return (
        <div
            data-slot="empty-state"
            className={cn(
                'flex min-w-0 flex-col items-center',
                'justify-center gap-4 text-center',
                'rounded-card border border-border',
                'bg-card px-6 py-12 text-card-foreground',
                className,
            )}
        >
            <div className="flex size-16 items-center justify-center rounded-full bg-lime text-forest">
                <Icon className="size-8" aria-hidden="true" />
            </div>

            <div className="max-w-sm space-y-2">
                <h3 className="text-xl font-bold">{title}</h3>

                {description && (
                    <p className="text-sm leading-relaxed text-muted-foreground">
                        {description}
                    </p>
                )}
            </div>

            {actionLabel && onAction && (
                <Button type="button" onClick={onAction}>
                    <Plus aria-hidden="true" />
                    {actionLabel}
                </Button>
            )}
        </div>
    );
}

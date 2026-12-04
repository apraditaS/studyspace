import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { TaskStatus } from '@/types/task';

const statusConfig = {
    todo: {
        label: 'To do',
        variant: 'muted',
    },

    in_progress: {
        label: 'In progress',
        variant: 'accent',
    },

    completed: {
        label: 'Completed',
        variant: 'success',
    },

    overdue: {
        label: 'Overdue',
        variant: 'error',
    },
} as const;

type StatusBadgeProps = {
    status: TaskStatus;
    isOverdue?: boolean;
    className?: string;
};

export default function StatusBadge({
    status,
    isOverdue = false,
    className,
}: StatusBadgeProps) {
    const displayStatus =
        isOverdue && status !== 'completed' ? 'overdue' : status;

    const config = statusConfig[displayStatus];

    return (
        <Badge variant={config.variant} className={cn(className)}>
            <span
                aria-hidden="true"
                className="size-1.5 shrink-0 rounded-full bg-current"
            />

            {config.label}
        </Badge>
    );
}

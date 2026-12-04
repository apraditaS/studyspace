import { Flag } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import type { TaskPriority } from '@/types/task';

const priorityConfig = {
    low: {
        label: 'Low',
        variant: 'muted',
    },

    medium: {
        label: 'Medium',
        variant: 'warning',
    },

    high: {
        label: 'High',
        variant: 'error',
    },
} as const;

type PriorityBadgeProps = {
    priority: TaskPriority;
    className?: string;
};

export default function PriorityBadge({
    priority,
    className,
}: PriorityBadgeProps) {
    const config = priorityConfig[priority];

    return (
        <Badge variant={config.variant} className={className}>
            <Flag aria-hidden="true" />

            {config.label}
        </Badge>
    );
}

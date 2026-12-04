import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';

import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

const bentoCardVariants = cva('gap-4 rounded-card border-transparent', {
    variants: {
        variant: {
            default: 'bg-card text-card-foreground',

            primary: 'bg-forest text-ivory',

            secondary: 'bg-sage text-charcoal',

            accent: 'bg-lime text-forest',
        },

        padding: {
            default: 'p-6',
            compact: 'p-4',
            none: 'p-0',
        },
    },

    defaultVariants: {
        variant: 'default',
        padding: 'default',
    },
});

type BentoCardProps = ComponentProps<typeof Card> &
    VariantProps<typeof bentoCardVariants>;

export default function BentoCard({
    className,
    variant,
    padding,
    ...props
}: BentoCardProps) {
    return (
        <Card
            data-slot="bento-card"
            className={cn(bentoCardVariants({ variant, padding }), className)}
            {...props}
        />
    );
}


import {
    CircleCheck,
    CircleX,
    Info,
    LoaderCircle,
    TriangleAlert,
} from 'lucide-react';
import type { CSSProperties } from 'react';
import { Toaster as Sonner, type ToasterProps } from 'sonner';

import { useAppearance } from '@/hooks/use-appearance';
import { useFlashToast } from '@/hooks/use-flash-toast';

function Toaster({ ...props }: ToasterProps) {
    const { appearance } = useAppearance();

    useFlashToast();

    return (
        <Sonner
            theme={appearance}
            className="toaster group"
            position="bottom-right"
            duration={4000}
            visibleToasts={3}
            closeButton
            gap={12}
            offset={24}
            mobileOffset={16}
            icons={{
                success: (
                    <CircleCheck className="size-5 text-success dark:text-green-300" />
                ),
                error: (
                    <CircleX className="size-5 text-error dark:text-red-300" />
                ),
                warning: (
                    <TriangleAlert className="size-5 text-warning dark:text-amber-300" />
                ),
                info: (
                    <Info className="size-5 text-info dark:text-blue-300" />
                ),
                loading: (
                    <LoaderCircle className="size-5 animate-spin text-foreground motion-reduce:animate-none" />
                ),
            }}
            style={
                {
                    '--normal-bg': 'var(--card)',
                    '--normal-text': 'var(--card-foreground)',
                    '--normal-border': 'var(--border)',
                    '--border-radius': '16px',
                    '--width': '380px',
                    fontFamily: 'var(--font-sans)',
                } as CSSProperties
            }
            toastOptions={{
                classNames: {
                    title: 'font-semibold',
                    description: 'text-muted-foreground',
                    toast: 'shadow-sm',
                },
                style: {
                    padding: '16px',
                },
                closeButtonAriaLabel: 'Dismiss notification',
            }}
            {...props}
        />
    );
}

export { Toaster };

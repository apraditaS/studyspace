import { usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

import { SidebarProvider } from '@/components/ui/sidebar';
import type { AppVariant } from '@/types';

type Props = {
    children: ReactNode;
    variant?: AppVariant;
};

export function AppShell({ children, variant = 'sidebar' }: Props) {
    const isOpen = usePage().props.sidebarOpen;

    if (variant === 'header') {
        return (
            <div className="flex min-h-svh w-full flex-col bg-background text-foreground">
                {children}
            </div>
        );
    }

    return (
        <SidebarProvider
            defaultOpen={isOpen}
            className="min-h-svh w-full bg-background text-foreground"
        >
            {children}
        </SidebarProvider>
    );
}

import { usePage } from '@inertiajs/react';

import AppLogoIcon from '@/components/app-logo-icon';
import { cn } from '@/lib/utils';

type AppLogoProps = {
    variant?: 'default' | 'sidebar';
};

export default function AppLogo({ variant = 'default' }: AppLogoProps) {
    const { name } = usePage().props;

    const isSidebar = variant === 'sidebar';

    return (
        <>
            <div
                className={cn(
                    'flex aspect-square size-10 shrink-0',
                    'items-center justify-center rounded-xl',
                    'bg-lime dark:bg-forest',
                    isSidebar && 'group-data-[collapsible=icon]:size-8',
                )}
            >
                <AppLogoIcon className="size-6" />
            </div>

            <div
                className={cn(
                    'grid min-w-0 flex-1 text-left leading-tight',
                    isSidebar && 'group-data-[collapsible=icon]:hidden',
                )}
            >
                <span
                    className={cn(
                        'truncate text-base font-extrabold tracking-tight',
                        isSidebar
                            ? 'text-sidebar-foreground'
                            : 'text-forest dark:text-ivory',
                    )}
                >
                    {name}.
                </span>

                <span
                    className={cn(
                        'truncate text-xs',
                        isSidebar
                            ? 'text-sidebar-foreground/75'
                            : 'text-muted-foreground',
                    )}
                >
                    Student workspace
                </span>
            </div>
        </>
    );
}

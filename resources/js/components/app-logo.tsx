
import { usePage } from '@inertiajs/react';

import AppLogoIcon from '@/components/app-logo-icon';

export default function AppLogo() {
    const { name } = usePage().props;

    return (
        <>
            <div className="flex aspect-square size-10 shrink-0 items-center justify-center rounded-xl bg-lime dark:bg-forest">
                <AppLogoIcon className="size-6" />
            </div>

            <div className="grid min-w-0 flex-1 text-left leading-tight">
                <span className="truncate text-base font-extrabold tracking-tight text-forest dark:text-ivory">
                    {name}.
                </span>

                <span className="truncate text-xs text-muted-foreground">
                    Student workspace
                </span>
            </div>
        </>
    );
}

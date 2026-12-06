import { usePage } from '@inertiajs/react';
import { ChevronDown } from 'lucide-react';

import { Breadcrumbs } from '@/components/breadcrumbs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Separator } from '@/components/ui/separator';
import { SidebarTrigger, useSidebar } from '@/components/ui/sidebar';
import { UserMenuContent } from '@/components/user-menu-content';
import { useInitials } from '@/hooks/use-initials';
import type { BreadcrumbItem } from '@/types';

type AppSidebarHeaderProps = {
    breadcrumbs?: BreadcrumbItem[];
};

export function AppSidebarHeader({ breadcrumbs = [] }: AppSidebarHeaderProps) {
    const { auth } = usePage().props;
    const getInitials = useInitials();

    const { open, openMobile, isMobile } = useSidebar();

    return (
        <header className="mx-4 mt-4 flex min-h-16 shrink-0 items-center justify-between gap-3 rounded-2xl border border-border bg-card px-3 sm:mx-6 sm:px-4 lg:mx-8">
            <div className="flex min-w-0 flex-1 items-center gap-3">
                <SidebarTrigger
                    className="size-10 shrink-0 rounded-input bg-muted text-foreground hover:bg-accent hover:text-accent-foreground [&>svg]:size-5"
                    aria-label="Toggle sidebar"
                    aria-expanded={isMobile ? openMobile : open}
                />

                <Separator orientation="vertical" className="h-6 shrink-0" />

                {breadcrumbs.length > 0 ? (
                    <Breadcrumbs breadcrumbs={breadcrumbs} />
                ) : (
                    <span className="truncate text-sm font-semibold">
                        Workspace
                    </span>
                )}
            </div>

            {auth.user && (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button
                            variant="ghost"
                            className="h-11 shrink-0 gap-2 rounded-full px-1.5 sm:px-2"
                            aria-label="My account"
                        >
                            <Avatar className="size-8 rounded-full">
                                <AvatarImage
                                    src={auth.user.avatar}
                                    alt={auth.user.name}
                                />

                                <AvatarFallback className="rounded-full bg-sage font-semibold text-forest">
                                    {getInitials(auth.user.name)}
                                </AvatarFallback>
                            </Avatar>

                            <ChevronDown
                                className="hidden size-4 text-muted-foreground sm:block"
                                aria-hidden="true"
                            />
                        </Button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent
                        align="end"
                        side="bottom"
                        sideOffset={8}
                        className="w-64 rounded-2xl"
                    >
                        <UserMenuContent user={auth.user} />
                    </DropdownMenuContent>
                </DropdownMenu>
            )}
        </header>
    );
}

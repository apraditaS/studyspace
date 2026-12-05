import { Link } from '@inertiajs/react';
import { Lock } from 'lucide-react';

import {
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { useCurrentUrl } from '@/hooks/use-current-url';
import { useMobileNavigation } from '@/hooks/use-mobile-navigation';
import type { SidebarNavItem } from '@/types/navigation';

type NavMainProps = {
    items: SidebarNavItem[];
    label?: string;
};

const navigationClassName =
    'h-11 gap-3 rounded-input px-3 text-sidebar-foreground ' +
    'hover:bg-sidebar-foreground/10 hover:text-sidebar-foreground ' +
    'data-[active=true]:bg-sidebar-accent ' +
    'data-[active=true]:text-sidebar-accent-foreground ' +
    'data-[active=true]:font-semibold ' +
    'data-[active=true]:hover:bg-sidebar-accent ' +
    'data-[active=true]:hover:text-sidebar-accent-foreground ' +
    '[&>svg]:size-5';

export function NavMain({ items, label = 'Workspace' }: NavMainProps) {
    const { currentUrl, isCurrentUrl } = useCurrentUrl();
    const cleanup = useMobileNavigation();

    return (
        <SidebarGroup className="px-3 py-1 group-data-[collapsible=icon]:px-2">
            <SidebarGroupLabel className="px-3 text-[10px] font-semibold tracking-widest text-sidebar-foreground/70 uppercase">
                {label}
            </SidebarGroupLabel>

            <SidebarMenu className="gap-1">
                {items.map((item) => {
                    const isDisabled = item.disabled || !item.href;

                    const isActive = item.matchPrefix
                        ? currentUrl === item.matchPrefix ||
                          currentUrl.startsWith(`${item.matchPrefix}/`)
                        : item.href
                          ? isCurrentUrl(item.href)
                          : false;

                    return (
                        <SidebarMenuItem key={item.title}>
                            {isDisabled || !item.href ? (
                                <SidebarMenuButton
                                    type="button"
                                    aria-disabled="true"
                                    aria-label={`${item.title} — Coming soon`}
                                    tooltip={`${item.title} — Coming soon`}
                                    className={`${navigationClassName} cursor-not-allowed opacity-60 hover:bg-transparent aria-disabled:pointer-events-auto`}
                                >
                                    {item.icon && (
                                        <item.icon aria-hidden="true" />
                                    )}

                                    <span className="min-w-0 flex-1 truncate group-data-[collapsible=icon]:hidden">
                                        {item.title}
                                    </span>

                                    <Lock
                                        className="ml-auto size-3! group-data-[collapsible=icon]:hidden"
                                        aria-hidden="true"
                                    />
                                </SidebarMenuButton>
                            ) : (
                                <SidebarMenuButton
                                    asChild
                                    isActive={isActive}
                                    tooltip={item.title}
                                    className={navigationClassName}
                                >
                                    <Link
                                        href={item.href}
                                        prefetch
                                        onClick={cleanup}
                                        aria-label={item.title}
                                        aria-current={
                                            isActive ? 'page' : undefined
                                        }
                                    >
                                        {item.icon && (
                                            <item.icon aria-hidden="true" />
                                        )}

                                        <span className="group-data-[collapsible=icon]:hidden">
                                            {item.title}
                                        </span>
                                    </Link>
                                </SidebarMenuButton>
                            )}
                        </SidebarMenuItem>
                    );
                })}
            </SidebarMenu>
        </SidebarGroup>
    );
}

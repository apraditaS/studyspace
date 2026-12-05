import { Link } from '@inertiajs/react';
import {
    BookOpen,
    ClipboardList,
    LayoutDashboard,
    Settings,
} from 'lucide-react';

import AppLogo from '@/components/app-logo';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import SidebarBrandCard from '@/components/sidebar-brand-card';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarSeparator,
} from '@/components/ui/sidebar';
import { useMobileNavigation } from '@/hooks/use-mobile-navigation';
import { dashboard } from '@/routes';
import { edit } from '@/routes/profile';
import type { SidebarNavItem } from '@/types/navigation';

const workspaceItems: SidebarNavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutDashboard,
    },
    {
        title: 'My courses',
        icon: BookOpen,
        disabled: true,
    },
    {
        title: 'My tasks',
        icon: ClipboardList,
        disabled: true,
    },
];

const preferencesItems: SidebarNavItem[] = [
    {
        title: 'Settings',
        href: edit(),
        icon: Settings,
        matchPrefix: '/settings',
    },
];

function SidebarLogo() {
    const cleanup = useMobileNavigation();

    return (
        <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton
                    size="lg"
                    tooltip="StudySpace"
                    className="hover:bg-sidebar-foreground/10 hover:text-sidebar-foreground"
                    asChild
                >
                    <Link
                        href={dashboard()}
                        prefetch
                        onClick={cleanup}
                        aria-label="StudySpace Dashboard"
                    >
                        <AppLogo variant="sidebar" />
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
    );
}

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="floating">
            <SidebarHeader className="p-3 group-data-[collapsible=icon]:p-2">
                <SidebarLogo />
            </SidebarHeader>

            <SidebarContent className="gap-5 pt-4">
                <NavMain label="Workspace" items={workspaceItems} />

                <NavMain label="Preferences" items={preferencesItems} />
            </SidebarContent>

            <SidebarFooter className="gap-3 p-3 group-data-[collapsible=icon]:p-2">
                <SidebarBrandCard />

                <SidebarSeparator className="mx-0" />

                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}

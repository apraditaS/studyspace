import { Sprout } from 'lucide-react';

export default function SidebarBrandCard() {
    return (
        <div
            data-slot="sidebar-brand-card"
            className="space-y-3 rounded-2xl bg-sidebar-foreground/10 p-4 group-data-[collapsible=icon]:hidden"
        >
            <div className="flex size-9 items-center justify-center rounded-xl bg-lime text-forest">
                <Sprout className="size-5" aria-hidden="true" />
            </div>

            <div className="space-y-2">
                <p className="text-lg leading-tight font-bold tracking-tight text-sidebar-foreground">
                    Your space.
                    <br />
                    Your pace.
                </p>

                <p className="text-xs leading-relaxed text-sidebar-foreground/70">
                    Make room for growth.
                </p>
            </div>
        </div>
    );
}

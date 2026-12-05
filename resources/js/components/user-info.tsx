import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useInitials } from '@/hooks/use-initials';
import { cn } from '@/lib/utils';
import type { User } from '@/types';

type UserInfoProps = {
    user: User;
    showEmail?: boolean;
    variant?: 'default' | 'sidebar';
};

export function UserInfo({
    user,
    showEmail = false,
    variant = 'default',
}: UserInfoProps) {
    const getInitials = useInitials();
    const isSidebar = variant === 'sidebar';

    return (
        <>
            <Avatar className="size-8 shrink-0 overflow-hidden rounded-full">
                <AvatarImage src={user.avatar} alt={user.name} />

                <AvatarFallback className="rounded-full bg-sage font-semibold text-forest">
                    {getInitials(user.name)}
                </AvatarFallback>
            </Avatar>

            <div
                className={cn(
                    'grid min-w-0 flex-1 text-left text-sm leading-tight',
                    isSidebar && 'group-data-[collapsible=icon]:hidden',
                )}
            >
                <span
                    className={cn(
                        'truncate font-semibold',
                        isSidebar && 'text-sidebar-foreground',
                    )}
                >
                    {user.name}
                </span>

                {showEmail ? (
                    <span className="truncate text-xs text-muted-foreground">
                        {user.email}
                    </span>
                ) : (
                    isSidebar && (
                        <span className="truncate text-xs text-sidebar-foreground/70">
                            My account
                        </span>
                    )
                )}
            </div>
        </>
    );
}

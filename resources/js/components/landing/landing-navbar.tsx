import { Link, usePage } from '@inertiajs/react';
import { ArrowRight, Menu } from 'lucide-react';
import { useState } from 'react';

import AppLogo from '@/components/app-logo';
import { Button } from '@/components/ui/button';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import { dashboard, home, login, register } from '@/routes';

const navigationItems = [
    {
        title: 'Features',
        href: '#features',
    },
    {
        title: 'How it works',
        href: '#how-it-works',
    },
];

export default function LandingNavbar() {
    const { auth } = usePage().props;
    const [mobileOpen, setMobileOpen] = useState(false);

    const isAuthenticated = Boolean(auth.user);

    const closeMobileMenu = () => {
        setMobileOpen(false);
    };

    return (
        <header className="px-4 pt-4 sm:px-6 lg:px-8">
            <nav
                aria-label="Main navigation"
                className="mx-auto flex min-h-18 w-full max-w-7xl items-center justify-between gap-4 rounded-2xl border border-border bg-card px-4 py-3 sm:px-6"
            >
                {/* Brand */}
                <Link
                    href={home()}
                    aria-label="StudySpace home"
                    className="flex min-w-0 items-center gap-3 rounded-xl"
                >
                    <AppLogo />
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-8 lg:flex">
                    {navigationItems.map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            className="rounded-sm text-sm font-medium text-muted-foreground transition-colors hover:text-foreground motion-reduce:transition-none"
                        >
                            {item.title}
                        </a>
                    ))}
                </div>

                {/* Desktop Authentication Actions */}
                <div className="hidden shrink-0 items-center gap-2 lg:flex">
                    {isAuthenticated ? (
                        <Button asChild>
                            <Link href={dashboard()}>
                                Dashboard
                                <ArrowRight aria-hidden="true" />
                            </Link>
                        </Button>
                    ) : (
                        <>
                            <Button variant="ghost" asChild>
                                <Link href={login()}>Log in</Link>
                            </Button>

                            <Button asChild>
                                <Link href={register()}>
                                    Get started
                                    <ArrowRight aria-hidden="true" />
                                </Link>
                            </Button>
                        </>
                    )}
                </div>

                {/* Mobile Navigation */}
                <div className="shrink-0 lg:hidden">
                    <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                        <SheetTrigger asChild>
                            <Button
                                variant="outline"
                                size="icon"
                                aria-label="Open navigation menu"
                            >
                                <Menu className="size-5" aria-hidden="true" />
                            </Button>
                        </SheetTrigger>

                        <SheetContent
                            side="right"
                            className="w-[85%] max-w-sm overflow-y-auto bg-card p-6"
                        >
                            <SheetHeader className="px-0 pt-8 text-left">
                                <SheetTitle className="text-xl font-bold">
                                    Explore StudySpace
                                </SheetTitle>

                                <SheetDescription>
                                    Your space. Your pace.
                                </SheetDescription>
                            </SheetHeader>

                            <nav
                                aria-label="Mobile navigation"
                                className="flex flex-col gap-2"
                            >
                                {navigationItems.map((item) => (
                                    <a
                                        key={item.href}
                                        href={item.href}
                                        onClick={closeMobileMenu}
                                        className="rounded-input px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted motion-reduce:transition-none"
                                    >
                                        {item.title}
                                    </a>
                                ))}
                            </nav>

                            <div className="h-px bg-border" />

                            <div className="flex flex-col gap-3">
                                {isAuthenticated ? (
                                    <Button asChild>
                                        <Link
                                            href={dashboard()}
                                            onClick={closeMobileMenu}
                                        >
                                            Dashboard
                                            <ArrowRight aria-hidden="true" />
                                        </Link>
                                    </Button>
                                ) : (
                                    <>
                                        <Button variant="outline" asChild>
                                            <Link
                                                href={login()}
                                                onClick={closeMobileMenu}
                                            >
                                                Log in
                                            </Link>
                                        </Button>

                                        <Button asChild>
                                            <Link
                                                href={register()}
                                                onClick={closeMobileMenu}
                                            >
                                                Get started
                                                <ArrowRight aria-hidden="true" />
                                            </Link>
                                        </Button>
                                    </>
                                )}
                            </div>

                            <div className="mt-auto pt-6">
                                <p className="text-xs text-muted-foreground">
                                    Your personal academic workspace.
                                </p>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </nav>
        </header>
    );
}

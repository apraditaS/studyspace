import { Link } from '@inertiajs/react';

import AuthBrandPanel from '@/components/auth-brand-panel';
import AppLogo from '@/components/app-logo';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

export default function AuthSplitLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="grid min-h-svh w-full grid-cols-1 bg-background text-foreground lg:grid-cols-2 lg:gap-4 lg:p-4">
            <AuthBrandPanel />

            <main className="flex min-w-0 flex-col px-6 py-8 sm:px-10 lg:px-12">
                <div className="mx-auto flex w-full max-w-md flex-col gap-10 lg:hidden">
                    <Link
                        href={home()}
                        className="flex w-fit max-w-full items-center gap-3 rounded-xl"
                        aria-label="StudySpace home"
                    >
                        <AppLogo />
                    </Link>
                </div>

                <div className="flex flex-1 flex-col justify-center py-10">
                    <div className="mx-auto flex w-full max-w-md flex-col gap-8">
                        <header className="space-y-3">
                            <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
                                Your academic workspace
                            </p>

                            {title && (
                                <h1 className="text-3xl leading-tight font-extrabold tracking-tight text-foreground sm:text-4xl">
                                    {title}
                                </h1>
                            )}

                            {description && (
                                <p className="text-sm leading-relaxed text-muted-foreground">
                                    {description}
                                </p>
                            )}
                        </header>

                        {children}
                    </div>
                </div>

                <footer className="mx-auto w-full max-w-md text-center text-xs text-muted-foreground">
                    &copy; {new Date().getFullYear()} StudySpace
                </footer>
            </main>
        </div>
    );
}

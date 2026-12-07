import { Link, usePage } from '@inertiajs/react';
import { ArrowUp } from 'lucide-react';

import AppLogo from '@/components/app-logo';
import { Button } from '@/components/ui/button';
import { dashboard, home, login, register } from '@/routes';

const exploreLinks = [
    {
        title: 'Features',
        href: '#features',
    },
    {
        title: 'How it works',
        href: '#how-it-works',
    },
];

const footerLinkClassName =
    'w-fit rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground motion-reduce:transition-none';

export default function LandingFooter() {
    const { auth } = usePage().props;

    const isAuthenticated = Boolean(auth.user);
    const currentYear = new Date().getFullYear();

    return (
        <footer className="border-t border-border bg-card px-4 sm:px-6 lg:px-8">
            <div className="mx-auto w-full max-w-7xl py-12">
                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
                    {/* Brand */}
                    <div className="space-y-5 sm:col-span-2">
                        <Link
                            href={home()}
                            aria-label="StudySpace home"
                            className="flex w-fit max-w-full items-center gap-3 rounded-xl"
                        >
                            <AppLogo />
                        </Link>

                        <p className="text-sm font-semibold">
                            Your space. Your pace.
                        </p>

                        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
                            A personal academic workspace designed for students
                            to organize their studies and grow at their own
                            pace.
                        </p>
                    </div>

                    {/* Explore links */}
                    <nav
                        aria-label="Explore StudySpace"
                        className="flex flex-col gap-4"
                    >
                        <h2 className="text-sm font-bold">Explore</h2>

                        {exploreLinks.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                className={footerLinkClassName}
                            >
                                {item.title}
                            </a>
                        ))}
                    </nav>

                    {/* Account links */}
                    <nav
                        aria-label="Account navigation"
                        className="flex flex-col gap-4"
                    >
                        <h2 className="text-sm font-bold">Account</h2>

                        {isAuthenticated ? (
                            <Link
                                href={dashboard()}
                                className={footerLinkClassName}
                            >
                                Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href={login()}
                                    className={footerLinkClassName}
                                >
                                    Log in
                                </Link>

                                <Link
                                    href={register()}
                                    className={footerLinkClassName}
                                >
                                    Register
                                </Link>
                            </>
                        )}
                    </nav>
                </div>

                <div className="mt-10 flex flex-col gap-5 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-muted-foreground">
                        &copy; {currentYear} StudySpace. Built for students.
                    </p>

                    <Button
                        variant="ghost"
                        size="sm"
                        className="self-start sm:self-auto"
                        asChild
                    >
                        <a href="#top">
                            Back to top
                            <ArrowUp aria-hidden="true" />
                        </a>
                    </Button>
                </div>
            </div>
        </footer>
    );
}

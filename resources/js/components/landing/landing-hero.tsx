import { Link, usePage } from '@inertiajs/react';
import { ArrowRight, Sprout } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { dashboard, register } from '@/routes';

export default function LandingHero() {
    const { auth } = usePage().props;

    const isAuthenticated = Boolean(auth.user);

    return (
        <section
            aria-labelledby="hero-heading"
            className="relative flex flex-col items-center gap-8 py-12 text-center sm:py-16 lg:py-20"
        >
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 rounded-full bg-lime px-4 py-2 text-forest">
                <Sprout className="size-4" aria-hidden="true" />

                <span className="text-xs font-semibold tracking-wider uppercase">
                    Designed for students
                </span>
            </div>

            {/* Headline */}
            <h1
                id="hero-heading"
                className="max-w-4xl text-4xl leading-[1.15] font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-7xl"
            >
                <span className="block">Make space for</span>

                <span className="relative inline-block text-forest dark:text-lime">
                    your best work.
                    <svg
                        viewBox="0 0 400 16"
                        preserveAspectRatio="none"
                        className="absolute -bottom-2 left-0 h-2 w-full text-sage sm:h-3"
                        fill="none"
                        aria-hidden="true"
                    >
                        <path
                            d="M4 12 Q200 -4 396 12"
                            stroke="currentColor"
                            strokeWidth="5"
                            strokeLinecap="round"
                        />
                    </svg>
                </span>
            </h1>

            {/* Description */}
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                One workspace for your courses, tasks, and academic goals. Stay
                organized and grow at your own pace.
            </p>

            {/* Call to Action */}
            <div className="flex w-full max-w-sm flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:items-center">
                <Button size="lg" asChild>
                    <Link href={isAuthenticated ? dashboard() : register()}>
                        {isAuthenticated
                            ? 'Open your workspace'
                            : 'Create your workspace'}

                        <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                </Button>

                <Button size="lg" variant="outline" asChild>
                    <a href="#features">Explore features</a>
                </Button>
            </div>

            {/* Development Status */}
            <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                <span
                    className="size-2 shrink-0 rounded-full bg-sage"
                    aria-hidden="true"
                />
                Currently in development
            </div>
        </section>
    );
}

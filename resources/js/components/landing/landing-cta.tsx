import { Link, usePage } from '@inertiajs/react';
import { ArrowRight, Sprout } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { dashboard, register } from '@/routes';

export default function LandingCTA() {
    const { auth } = usePage().props;

    const isAuthenticated = Boolean(auth.user);

    return (
        <section
            aria-labelledby="cta-heading"
            className="relative isolate flex flex-col items-center gap-6 overflow-hidden rounded-card bg-forest px-6 py-16 text-center text-ivory sm:px-12 lg:py-20"
        >
            {/* Decorative shapes */}
            <div
                className="pointer-events-none absolute -top-24 -left-24 -z-10 size-72 rounded-full bg-ivory/5"
                aria-hidden="true"
            />

            <div
                className="pointer-events-none absolute -right-24 -bottom-24 -z-10 size-80 rounded-full bg-sage/10"
                aria-hidden="true"
            />

            <div className="flex size-16 items-center justify-center rounded-card bg-lime text-forest">
                <Sprout
                    className="size-9"
                    strokeWidth={1.75}
                    aria-hidden="true"
                />
            </div>

            <p className="text-xs font-semibold tracking-widest text-sage uppercase">
                Your next chapter
            </p>

            <h2
                id="cta-heading"
                className="max-w-3xl text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl lg:text-5xl"
            >
                Make room for your future.
            </h2>

            <p className="max-w-xl text-base leading-relaxed text-ivory/80">
                Your next productive day starts with a little space.
            </p>

            <Button
                size="lg"
                className="h-auto min-h-12 max-w-full bg-lime px-5 py-3 text-center whitespace-normal text-forest hover:bg-lime/90 active:bg-lime/80"
                asChild
            >
                <Link href={isAuthenticated ? dashboard() : register()}>
                    {isAuthenticated
                        ? 'Open your workspace'
                        : 'Get started with StudySpace'}

                    <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
            </Button>

            <p className="text-xs text-sage">Your space. Your pace.</p>
        </section>
    );
}

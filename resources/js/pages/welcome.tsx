import { Head } from '@inertiajs/react';

import LandingCTA from '@/components/landing/landing-cta';
import LandingFeatures from '@/components/landing/landing-features';
import LandingFooter from '@/components/landing/landing-footer';
import LandingHero from '@/components/landing/landing-hero';
import LandingNavbar from '@/components/landing/landing-navbar';
import LandingSteps from '@/components/landing/landing-steps';
import ProductPreview from '@/components/landing/product-preview';

export default function Welcome() {
    return (
        <>
            <Head title="Your space. Your pace.">
                <meta
                    head-key="description"
                    name="description"
                    content="StudySpace is a personal academic workspace designed to help students organize their courses, manage tasks, and track academic progress."
                />
            </Head>

            <div id="top" className="min-h-svh bg-background text-foreground">
                <a
                    href="#main-content"
                    className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-input focus:bg-primary focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-primary-foreground"
                >
                    Skip to main content
                </a>

                <LandingNavbar />

                <main
                    id="main-content"
                    tabIndex={-1}
                    className="mx-auto flex w-full max-w-7xl flex-col gap-20 px-4 py-16 sm:px-6 lg:px-8"
                >
                    <div className="flex min-w-0 flex-col gap-4">
                        <LandingHero />

                        <ProductPreview />
                    </div>

                    <LandingFeatures />

                    <LandingSteps />

                    <LandingCTA />
                </main>

                <LandingFooter />
            </div>
        </>
    );
}

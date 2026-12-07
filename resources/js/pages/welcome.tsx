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
                <LandingNavbar />

                <main className="mx-auto flex w-full max-w-7xl flex-col gap-20 px-4 py-16 sm:px-6 lg:px-8">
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

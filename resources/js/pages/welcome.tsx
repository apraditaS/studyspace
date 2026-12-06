import { Head } from '@inertiajs/react';

import LandingNavbar from '@/components/landing/landing-navbar';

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
                    {/* Temporary Hero */}
                    <section
                        aria-labelledby="hero-heading"
                        className="flex flex-col items-center gap-5 py-16 text-center"
                    >
                        <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
                            Designed for students
                        </p>

                        <h1
                            id="hero-heading"
                            className="max-w-3xl text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
                        >
                            Make space for your best work.
                        </h1>

                        <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
                            Your space. Your pace.
                        </p>

                        <p className="text-xs text-muted-foreground">
                            StudySpace is currently in development.
                        </p>
                    </section>

                    {/* Temporary Features Section */}
                    <section
                        id="features"
                        aria-labelledby="features-heading"
                        className="scroll-mt-8 rounded-card border border-border bg-card p-8"
                    >
                        <h2
                            id="features-heading"
                            className="text-2xl font-bold"
                        >
                            Features
                        </h2>

                        <p className="mt-3 text-sm text-muted-foreground">
                            Explore the academic tools planned for StudySpace.
                        </p>
                    </section>

                    {/* Temporary How It Works Section */}
                    <section
                        id="how-it-works"
                        aria-labelledby="steps-heading"
                        className="scroll-mt-8 rounded-card border border-border bg-card p-8"
                    >
                        <h2 id="steps-heading" className="text-2xl font-bold">
                            How it works
                        </h2>

                        <p className="mt-3 text-sm text-muted-foreground">
                            A personal workspace for your academic journey.
                        </p>
                    </section>
                </main>

                <footer className="border-t border-border px-4 py-8 text-center text-xs text-muted-foreground">
                    &copy; {new Date().getFullYear()} StudySpace.
                </footer>
            </div>
        </>
    );
}

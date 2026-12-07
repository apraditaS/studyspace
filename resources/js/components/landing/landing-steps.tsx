import { BookOpen, Sprout, UserRoundPlus } from 'lucide-react';

import BentoCard from '@/components/bento-card';

const steps = [
    {
        number: '01',
        title: 'Create your account',
        description: 'Set up your personal academic workspace.',
        icon: UserRoundPlus,
    },
    {
        number: '02',
        title: 'Organize your studies',
        description:
            'Bring your courses and assignments together in one place.',
        icon: BookOpen,
    },
    {
        number: '03',
        title: 'Grow at your pace',
        description: 'Track your progress and celebrate every completed task.',
        icon: Sprout,
    },
];

export default function LandingSteps() {
    return (
        <section
            id="how-it-works"
            aria-labelledby="steps-heading"
            className="flex min-w-0 scroll-mt-8 flex-col gap-10"
        >
            <div className="mx-auto max-w-2xl space-y-4 text-center">
                <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
                    Get started
                </p>

                <h2
                    id="steps-heading"
                    className="text-3xl font-extrabold tracking-tight sm:text-4xl"
                >
                    A little space goes a long way.
                </h2>

                <p className="text-base leading-relaxed text-muted-foreground">
                    Three simple steps towards a more organized academic life.
                </p>
            </div>

            <ol className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-3">
                {steps.map((step) => (
                    <li key={step.number} className="flex min-w-0">
                        <BentoCard className="flex-1 items-center gap-5 border-border p-6 text-center lg:p-8">
                            <div className="flex size-16 items-center justify-center rounded-card bg-lime text-forest">
                                <step.icon
                                    className="size-8"
                                    strokeWidth={1.75}
                                    aria-hidden="true"
                                />
                            </div>

                            <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
                                Step {step.number}
                            </p>

                            <h3 className="text-xl font-extrabold tracking-tight">
                                {step.title}
                            </h3>

                            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
                                {step.description}
                            </p>
                        </BentoCard>
                    </li>
                ))}
            </ol>

            <p className="text-center text-xs text-muted-foreground">
                The planned StudySpace experience.
            </p>
        </section>
    );
}

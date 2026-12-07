import {
    Blocks,
    BookOpen,
    ChartNoAxesColumnIncreasing,
    CheckCircle,
    Circle,
    ClipboardCheck,
    Code,
    Database,
} from 'lucide-react';

import BentoCard from '@/components/bento-card';
import { BentoGrid, BentoGridItem } from '@/components/bento-grid';

const sampleCourses = [
    {
        name: 'Database Systems',
        code: 'CS301',
        icon: Database,
        color: 'bg-lime',
    },
    {
        name: 'Web Programming',
        code: 'CS302',
        icon: Code,
        color: 'bg-sage',
    },
    {
        name: 'Software Engineering',
        code: 'CS303',
        icon: Blocks,
        color: 'bg-ivory',
    },
];

const sampleTasks = [
    {
        title: 'Review lecture notes',
        status: 'Completed',
        completed: true,
    },
    {
        title: 'Database assignment',
        status: 'High priority',
        completed: false,
    },
    {
        title: 'Prepare presentation',
        status: 'To do',
        completed: false,
    },
];

export default function LandingFeatures() {
    return (
        <section
            id="features"
            aria-labelledby="features-heading"
            className="flex min-w-0 scroll-mt-8 flex-col gap-10"
        >
            {/* Section Heading */}
            <div className="mx-auto max-w-2xl space-y-4 text-center">
                <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
                    Less clutter. More clarity.
                </p>

                <h2
                    id="features-heading"
                    className="text-3xl font-extrabold tracking-tight sm:text-4xl"
                >
                    Everything in its right place.
                </h2>

                <p className="text-base leading-relaxed text-muted-foreground">
                    A thoughtful workspace for your everyday academic life.
                </p>
            </div>

            <BentoGrid>
                {/* Course Management */}
                <BentoGridItem span={12}>
                    <BentoCard
                        variant="primary"
                        className="grid flex-1 items-center gap-8 p-6 md:grid-cols-2 lg:p-10"
                    >
                        <div className="min-w-0 space-y-5">
                            <div className="flex size-12 items-center justify-center rounded-xl bg-lime text-forest">
                                <BookOpen
                                    className="size-6"
                                    aria-hidden="true"
                                />
                            </div>

                            <h3 className="text-2xl leading-tight font-extrabold tracking-tight sm:text-3xl">
                                Keep every course organized.
                            </h3>

                            <p className="max-w-md text-sm leading-relaxed text-ivory/80 sm:text-base">
                                One dedicated space for all your subjects and
                                academic responsibilities.
                            </p>
                        </div>

                        <ul className="min-w-0 space-y-3 rounded-card bg-ivory/10 p-4">
                            {sampleCourses.map((course) => (
                                <li
                                    key={course.code}
                                    className="flex min-w-0 items-center gap-3 rounded-input bg-forest p-3"
                                >
                                    <div
                                        className={`flex size-10 shrink-0 items-center justify-center rounded-xl text-forest ${course.color}`}
                                    >
                                        <course.icon
                                            className="size-5"
                                            aria-hidden="true"
                                        />
                                    </div>

                                    <div className="min-w-0 space-y-1">
                                        <p className="text-sm font-semibold">
                                            {course.name}
                                        </p>

                                        <p className="text-xs text-sage">
                                            {course.code}
                                        </p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </BentoCard>
                </BentoGridItem>

                {/* Task Management */}
                <BentoGridItem span={6}>
                    <BentoCard
                        variant="accent"
                        className="flex-1 gap-6 p-6 lg:p-8"
                    >
                        <div className="flex size-12 items-center justify-center rounded-xl bg-forest text-ivory">
                            <ClipboardCheck
                                className="size-6"
                                aria-hidden="true"
                            />
                        </div>

                        <div className="space-y-3">
                            <h3 className="text-2xl font-extrabold tracking-tight">
                                Stay ahead of deadlines.
                            </h3>

                            <p className="text-sm leading-relaxed">
                                Manage assignments, priorities, and deadlines
                                with clarity.
                            </p>
                        </div>

                        <ul className="mt-auto space-y-3">
                            {sampleTasks.map((task) => (
                                <li
                                    key={task.title}
                                    className="flex items-center gap-3 rounded-input bg-ivory p-3 text-forest"
                                >
                                    {task.completed ? (
                                        <CheckCircle
                                            className="size-5 shrink-0"
                                            aria-hidden="true"
                                        />
                                    ) : (
                                        <Circle
                                            className="size-5 shrink-0"
                                            aria-hidden="true"
                                        />
                                    )}

                                    <div className="min-w-0 space-y-1">
                                        <p className="text-sm font-semibold">
                                            {task.title}
                                        </p>

                                        <p className="text-xs">{task.status}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </BentoCard>
                </BentoGridItem>

                {/* Academic Overview */}
                <BentoGridItem span={6}>
                    <BentoCard
                        variant="secondary"
                        className="flex-1 gap-6 p-6 lg:p-8"
                    >
                        <div className="flex size-12 items-center justify-center rounded-xl bg-forest text-ivory">
                            <ChartNoAxesColumnIncreasing
                                className="size-6"
                                aria-hidden="true"
                            />
                        </div>

                        <div className="space-y-3">
                            <h3 className="text-2xl font-extrabold tracking-tight">
                                Celebrate your progress.
                            </h3>

                            <p className="text-sm leading-relaxed">
                                See how far you've come, one completed task at a
                                time.
                            </p>
                        </div>

                        <div className="mt-auto flex flex-col items-center gap-3 rounded-card bg-ivory p-5 text-forest">
                            <div className="relative size-36">
                                <svg
                                    viewBox="0 0 120 120"
                                    className="size-full"
                                    aria-hidden="true"
                                >
                                    <circle
                                        cx="60"
                                        cy="60"
                                        r="48"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="9"
                                        className="text-sage"
                                    />

                                    <circle
                                        cx="60"
                                        cy="60"
                                        r="48"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="9"
                                        strokeLinecap="round"
                                        strokeDasharray="226.19 301.59"
                                        transform="rotate(-90 60 60)"
                                    />
                                </svg>

                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <p className="text-3xl font-extrabold">
                                        75%
                                    </p>

                                    <p className="text-xs">Completed</p>
                                </div>
                            </div>

                            <p className="text-sm font-semibold">
                                12 of 16 tasks
                            </p>
                        </div>
                    </BentoCard>
                </BentoGridItem>
            </BentoGrid>

            <p className="text-center text-xs leading-relaxed text-muted-foreground">
                Planned academic features. Illustrations contain sample data.
            </p>
        </section>
    );
}


import {
    BookOpen,
    CheckCircle,
    ClipboardList,
    LayoutDashboard,
    PanelLeft,
    Sprout,
} from 'lucide-react';

import AppLogoIcon from '@/components/app-logo-icon';
import BentoCard from '@/components/bento-card';

const navigationItems = [
    {
        title: 'Dashboard',
        icon: LayoutDashboard,
        active: true,
    },
    {
        title: 'My courses',
        icon: BookOpen,
        active: false,
    },
    {
        title: 'My tasks',
        icon: ClipboardList,
        active: false,
    },
];

const statistics = [
    {
        title: 'Active courses',
        value: '06',
        icon: BookOpen,
        variant: 'default',
    },
    {
        title: 'Pending tasks',
        value: '04',
        icon: ClipboardList,
        variant: 'secondary',
    },
    {
        title: 'Completed tasks',
        value: '12',
        icon: CheckCircle,
        variant: 'default',
    },
] as const;

export default function ProductPreview() {
    return (
        <figure
            aria-labelledby="product-preview-caption"
            className="mx-auto w-full max-w-6xl space-y-4"
        >
            <div className="overflow-hidden rounded-card border border-border bg-card p-2 shadow-sm sm:p-4">
                {/* Browser Frame */}
                <div className="flex items-center gap-3 px-2 pt-1 pb-4">
                    <div
                        className="flex shrink-0 items-center gap-1.5"
                        aria-hidden="true"
                    >
                        <span className="size-2 rounded-full bg-sage" />
                        <span className="size-2 rounded-full bg-lime" />
                        <span className="size-2 rounded-full bg-muted" />
                    </div>

                    <p className="min-w-0 flex-1 truncate text-center text-xs font-medium text-muted-foreground">
                        StudySpace workspace preview
                    </p>
                </div>

                {/* Workspace Preview */}
                <div className="flex min-w-0 gap-4 rounded-card bg-background p-2 sm:p-3">
                    {/* Mini Sidebar */}
                    <aside className="hidden w-44 shrink-0 flex-col gap-6 rounded-sidebar bg-forest p-4 text-ivory lg:flex xl:w-52">
                        <div className="flex items-center gap-2">
                            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-lime">
                                <AppLogoIcon className="size-5 dark:hidden" />

                                <span
                                    className="hidden size-5 grid-cols-2 gap-0.5 dark:grid"
                                    aria-hidden="true"
                                >
                                    <span className="rounded-sm bg-forest" />
                                    <span className="rounded-sm bg-sage" />
                                    <span className="rounded-sm bg-sage" />
                                    <span className="rounded-sm bg-forest" />
                                </span>
                            </div>

                            <span className="truncate text-sm font-extrabold">
                                StudySpace.
                            </span>
                        </div>

                        <div className="space-y-3">
                            <p className="text-[10px] font-semibold tracking-widest text-sage uppercase">
                                Workspace
                            </p>

                            <ul className="space-y-1">
                                {navigationItems.map((item) => (
                                    <li
                                        key={item.title}
                                        className={
                                            item.active
                                                ? 'flex items-center gap-2 rounded-lg bg-lime px-3 py-2.5 text-xs font-semibold text-forest'
                                                : 'flex items-center gap-2 rounded-lg px-3 py-2.5 text-xs text-ivory'
                                        }
                                    >
                                        <item.icon
                                            className="size-4 shrink-0"
                                            aria-hidden="true"
                                        />

                                        {item.title}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="mt-auto space-y-4">
                            <div className="space-y-3 rounded-xl bg-ivory/10 p-3">
                                <Sprout
                                    className="size-5 text-lime"
                                    aria-hidden="true"
                                />

                                <p className="text-base leading-tight font-bold">
                                    Your space.
                                    <br />
                                    Your pace.
                                </p>
                            </div>

                            <div className="flex items-center gap-2 border-t border-sage/30 pt-4">
                                <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-sage text-xs font-bold text-forest">
                                    S
                                </div>

                                <div className="min-w-0">
                                    <p className="truncate text-xs font-semibold">
                                        Student
                                    </p>

                                    <p className="text-[10px] text-sage">
                                        Sample account
                                    </p>
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Mini Dashboard */}
                    <div className="flex min-w-0 flex-1 flex-col gap-4">
                        {/* Mini App Header */}
                        <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2">
                            <PanelLeft
                                className="size-4 shrink-0 text-muted-foreground"
                                aria-hidden="true"
                            />

                            <span className="text-xs font-semibold">
                                Dashboard
                            </span>

                            <div className="ml-auto flex size-7 shrink-0 items-center justify-center rounded-full bg-sage text-xs font-bold text-forest">
                                S
                            </div>
                        </div>

                        {/* Welcome Heading */}
                        <div className="space-y-1 px-1">
                            <p className="text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                                Your academic workspace
                            </p>

                            <p className="text-xl font-extrabold tracking-tight sm:text-2xl">
                                Welcome back, Student.
                            </p>

                            <p className="text-xs text-muted-foreground">
                                Make space for progress.
                            </p>
                        </div>

                        {/* Bento Cards */}
                        <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-3">
                            <BentoCard
                                variant="primary"
                                padding="compact"
                                className="relative min-h-40 justify-center overflow-hidden sm:col-span-2"
                            >
                                <Sprout
                                    className="absolute right-3 bottom-3 size-24 opacity-10"
                                    aria-hidden="true"
                                />

                                <p className="relative text-[10px] font-semibold tracking-wider text-lime uppercase">
                                    Your study space
                                </p>

                                <p className="relative text-2xl leading-tight font-extrabold sm:text-3xl">
                                    Small steps.
                                    <br />
                                    Big progress.
                                </p>

                                <p className="relative text-xs text-ivory/80">
                                    Your space. Your pace.
                                </p>
                            </BentoCard>

                            <BentoCard
                                variant="accent"
                                padding="compact"
                                className="min-h-40 justify-center"
                            >
                                <p className="text-xs font-semibold">
                                    Study progress
                                </p>

                                <p className="text-4xl font-extrabold tracking-tight">
                                    75%
                                </p>

                                <div
                                    role="progressbar"
                                    aria-label="Sample task completion"
                                    aria-valuenow={75}
                                    aria-valuemin={0}
                                    aria-valuemax={100}
                                    className="h-2 overflow-hidden rounded-full bg-sage"
                                >
                                    <div className="h-full w-3/4 rounded-full bg-forest" />
                                </div>

                                <p className="text-xs">
                                    12 of 16 tasks completed
                                </p>
                            </BentoCard>
                        </div>

                        {/* Academic Statistics */}
                        <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-3">
                            {statistics.map((statistic) => (
                                <BentoCard
                                    key={statistic.title}
                                    variant={statistic.variant}
                                    padding="compact"
                                    className="gap-2"
                                >
                                    <statistic.icon
                                        className="size-5"
                                        aria-hidden="true"
                                    />

                                    <p className="text-2xl font-extrabold">
                                        {statistic.value}
                                    </p>

                                    <p className="text-xs font-medium">
                                        {statistic.title}
                                    </p>
                                </BentoCard>
                            ))}
                        </div>

                        {/* Upcoming Tasks */}
                        <BentoCard padding="compact">
                            <p className="text-sm font-bold">
                                Upcoming tasks
                            </p>

                            <ul className="space-y-3">
                                {[
                                    'Database assignment',
                                    'Web programming project',
                                ].map((task) => (
                                    <li
                                        key={task}
                                        className="flex items-center gap-2 text-xs text-muted-foreground"
                                    >
                                        <span
                                            className="size-3.5 shrink-0 rounded border border-muted-foreground"
                                            aria-hidden="true"
                                        />

                                        {task}
                                    </li>
                                ))}
                            </ul>
                        </BentoCard>
                    </div>
                </div>
            </div>

            <figcaption
                id="product-preview-caption"
                className="px-4 text-center text-xs leading-relaxed text-muted-foreground"
            >
                Illustrative workspace preview. Sample data
                and planned academic features.
            </figcaption>
        </figure>
    );
}

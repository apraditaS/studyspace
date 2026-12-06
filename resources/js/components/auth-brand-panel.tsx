import { Link } from '@inertiajs/react';
import { BookOpen, ClipboardCheck, Clock, Sparkles } from 'lucide-react';

import AppLogo from '@/components/app-logo';
import { home } from '@/routes';

export default function AuthBrandPanel() {
    return (
        <aside className="relative hidden min-w-0 flex-col justify-between gap-10 overflow-hidden rounded-sidebar bg-forest p-8 text-ivory lg:flex xl:p-10">
            <Link
                href={home()}
                className="relative z-10 flex w-fit max-w-full items-center gap-3 rounded-xl"
                aria-label="StudySpace home"
            >
                <AppLogo variant="sidebar" />
            </Link>

            <div
                className="relative mx-auto aspect-square w-full max-w-72"
                aria-hidden="true"
            >
                <div className="absolute inset-6 rounded-full bg-ivory/10" />

                <div className="absolute inset-12 rounded-full border border-dashed border-sage/40" />

                <div className="absolute top-[15%] left-[12%] flex size-24 -rotate-12 items-center justify-center rounded-card bg-lime text-forest">
                    <BookOpen className="size-11" strokeWidth={1.75} />
                </div>

                <div className="absolute top-[25%] right-[10%] flex size-20 rotate-12 items-center justify-center rounded-card bg-sage text-forest">
                    <ClipboardCheck className="size-10" strokeWidth={1.75} />
                </div>

                <div className="absolute bottom-[13%] left-[34%] flex size-24 -rotate-6 items-center justify-center rounded-card bg-ivory text-forest">
                    <Clock className="size-11" strokeWidth={1.75} />
                </div>

                <Sparkles className="absolute top-2 right-12 size-6 text-lime" />

                <span className="absolute bottom-16 left-5 size-3 rounded-full bg-sage" />

                <span className="absolute right-6 bottom-12 size-2 rounded-full bg-lime" />
            </div>

            <div className="relative z-10 space-y-6">
                <div className="space-y-4">
                    <p className="text-4xl leading-tight font-extrabold tracking-tight xl:text-5xl">
                        Your space.
                        <br />
                        <span className="text-lime">Your pace.</span>
                    </p>

                    <p className="max-w-sm text-sm leading-relaxed text-sage xl:text-base">
                        Make room for learning, growth, and everything in
                        between.
                    </p>
                </div>

                <div className="h-px w-full bg-sage/25" />

                <p className="text-xs font-semibold tracking-widest text-sage uppercase">
                    Your personal academic workspace
                </p>
            </div>
        </aside>
    );
}

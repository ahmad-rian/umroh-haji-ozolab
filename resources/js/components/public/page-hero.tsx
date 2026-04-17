import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

type Props = {
    eyebrow?: string;
    title: string;
    subtitle?: string;
    className?: string;
    children?: ReactNode;
};

export default function PageHero({
    eyebrow,
    title,
    subtitle,
    className,
    children,
}: Props) {
    return (
        <section
            className={cn(
                'relative isolate overflow-hidden bg-gradient-to-br from-primary-900 via-primary-950 to-secondary-950 py-16 text-white sm:py-24',
                className,
            )}
        >
            <svg
                aria-hidden="true"
                className="absolute inset-0 h-full w-full opacity-[0.08]"
                xmlns="http://www.w3.org/2000/svg"
            >
                <defs>
                    <pattern
                        id="hero-pattern"
                        x="0"
                        y="0"
                        width="80"
                        height="80"
                        patternUnits="userSpaceOnUse"
                    >
                        <path
                            d="M40 0 L80 40 L40 80 L0 40 Z M40 20 L60 40 L40 60 L20 40 Z"
                            fill="none"
                            stroke="#f9d77e"
                            strokeWidth="1"
                        />
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#hero-pattern)" />
            </svg>

            <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
                {eyebrow && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tracking-widest text-secondary-200 uppercase ring-1 ring-white/20 backdrop-blur">
                        {eyebrow}
                    </span>
                )}
                <h1 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                    {title}
                </h1>
                {subtitle && (
                    <p className="mx-auto mt-4 max-w-2xl text-sm text-primary-100/90 sm:text-base">
                        {subtitle}
                    </p>
                )}
                {children && <div className="mt-8">{children}</div>}
            </div>
        </section>
    );
}

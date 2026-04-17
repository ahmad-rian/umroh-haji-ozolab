import { Link } from '@inertiajs/react';
import AppLogoIcon from '@/components/app-logo-icon';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-primary-900 via-primary-950 to-secondary-950 p-6 md:p-10">
            <IslamicPattern />
            <div className="relative z-10 w-full max-w-md">
                <div className="rounded-2xl border border-primary-800/40 bg-white/95 p-8 shadow-2xl backdrop-blur-sm dark:border-primary-800/60 dark:bg-sandstone-900/95">
                    <div className="mb-6 flex flex-col items-center gap-4">
                        <Link
                            href={home()}
                            className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 shadow-lg"
                        >
                            <AppLogoIcon className="size-8 text-white" />
                            <span className="sr-only">{title}</span>
                        </Link>

                        <div className="space-y-1 text-center">
                            <h1 className="text-xl font-semibold text-sandstone-900 dark:text-sandstone-50">
                                {title}
                            </h1>
                            <p className="text-sm text-sandstone-500 dark:text-sandstone-400">
                                {description}
                            </p>
                        </div>
                    </div>
                    {children}
                </div>
                <p className="mt-6 text-center text-xs text-primary-200/80">
                    Sistem Manajemen Umroh &amp; Haji
                </p>
            </div>
        </div>
    );
}

function IslamicPattern() {
    return (
        <svg
            className="absolute inset-0 h-full w-full opacity-[0.08]"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >
            <defs>
                <pattern
                    id="islamic-geom"
                    x="0"
                    y="0"
                    width="80"
                    height="80"
                    patternUnits="userSpaceOnUse"
                >
                    <path
                        d="M40 0 L80 40 L40 80 L0 40 Z M40 20 L60 40 L40 60 L20 40 Z"
                        fill="none"
                        stroke="#aeebc9"
                        strokeWidth="1"
                    />
                    <circle cx="40" cy="40" r="4" fill="#aeebc9" />
                    <circle cx="0" cy="0" r="2" fill="#aeebc9" />
                    <circle cx="80" cy="0" r="2" fill="#aeebc9" />
                    <circle cx="0" cy="80" r="2" fill="#aeebc9" />
                    <circle cx="80" cy="80" r="2" fill="#aeebc9" />
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#islamic-geom)" />
        </svg>
    );
}

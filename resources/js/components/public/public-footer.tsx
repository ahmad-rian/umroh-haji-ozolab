import AppLogoIcon from '@/components/app-logo-icon';
import type { SharedData } from '@/types/auth';
import { Link, usePage } from '@inertiajs/react';

export default function PublicFooter() {
    const { siteSettings } = usePage<SharedData>().props;

    const name = siteSettings?.company_name?.trim() || 'Haramain Travel';
    const tagline =
        siteSettings?.company_tagline?.trim() ||
        'Mitra perjalanan ibadah Anda ke Tanah Suci. Kami hadirkan paket umroh & haji dengan pembimbing bersertifikat, hotel dekat Masjidil Haram & Masjid Nabawi, serta pelayanan penuh dari keberangkatan hingga kepulangan.';
    const logoUrl = siteSettings?.company_logo_url ?? null;
    const year = new Date().getFullYear();

    return (
        <footer className="relative w-full overflow-hidden bg-gradient-to-b from-primary-900 via-primary-950 to-secondary-950 text-primary-100">
            {/* Geometric ornament */}
            <svg
                aria-hidden="true"
                className="absolute inset-0 h-full w-full opacity-[0.05]"
                xmlns="http://www.w3.org/2000/svg"
            >
                <defs>
                    <pattern
                        id="ft-pat"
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
                <rect width="100%" height="100%" fill="url(#ft-pat)" />
            </svg>

            {/* Top accent */}
            <div className="h-1 bg-gradient-to-r from-secondary-400 via-accent-400 to-secondary-400" />

            <div className="relative mx-auto flex max-w-7xl flex-col items-center px-6 py-16">
                <Link
                    href="/"
                    className="mb-6 flex items-center space-x-3"
                    aria-label={name}
                >
                    {logoUrl ? (
                        <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-white shadow-lg ring-1 ring-white/20">
                            <img
                                src={logoUrl}
                                alt={name}
                                className="h-full w-full object-contain"
                            />
                        </span>
                    ) : (
                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-secondary-400 to-primary-400 text-white shadow-lg ring-1 ring-white/20">
                            <AppLogoIcon className="h-6 w-6" />
                        </span>
                    )}
                    <span className="text-xl font-bold tracking-tight text-white">
                        {name}
                    </span>
                </Link>

                <p className="max-w-xl text-center text-sm leading-relaxed font-normal text-primary-200/80">
                    {tagline}
                </p>
            </div>

            <div className="relative border-t border-white/10">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-6 text-center text-sm font-normal text-primary-300/70 sm:flex-row">
                    <p>
                        <Link
                            href="/"
                            className="font-medium text-primary-200 transition hover:text-white"
                        >
                            {name}
                        </Link>
                        {' © '}
                        {year}. Semua hak cipta dilindungi.
                    </p>
                    <p className="text-xs">
                        Developed by{' '}
                        <a
                            href="https://ozolab.id"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-secondary-300 transition hover:text-white"
                        >
                            ozolab.id
                        </a>
                    </p>
                </div>
            </div>
        </footer>
    );
}

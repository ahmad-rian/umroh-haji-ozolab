import AppLogoIcon from '@/components/app-logo-icon';
import ThemeToggle from '@/components/public/theme-toggle';
import { cn } from '@/lib/utils';
import { dashboard, login } from '@/routes';
import type { SharedData } from '@/types/auth';
import { Link, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

const navItems = [
    { label: 'Beranda', href: '/' },
    { label: 'Paket', href: '/paket' },
    { label: 'Keberangkatan', href: '/keberangkatan' },
    { label: 'Tentang', href: '/tentang-kami' },
    { label: 'Kontak', href: '/kontak' },
];

export default function PublicNavbar() {
    const { auth, siteSettings } = usePage<SharedData>().props;
    const currentUrl = usePage().url;
    const isAuthed = !!auth?.user;

    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const name = siteSettings?.company_name?.trim() || 'Haramain Travel';
    const tagline = siteSettings?.company_tagline?.trim() || 'Umroh & Haji';
    const logoUrl = siteSettings?.company_logo_url ?? null;

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 16);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });

        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        setMenuOpen(false);
    }, [currentUrl]);

    const isActive = (href: string) =>
        href === '/' ? currentUrl === '/' : currentUrl.startsWith(href);

    const ctaHref = isAuthed ? dashboard().url : login().url;
    const ctaLabel = isAuthed ? 'Dashboard' : 'Masuk';

    return (
        <nav
            className={cn(
                'sticky top-0 z-40 transition-all duration-300',
                scrolled
                    ? 'border-b border-primary-100/60 bg-gradient-to-r from-marble-50/95 via-white/95 to-primary-50/70 shadow-sm backdrop-blur-xl dark:border-primary-900/30 dark:from-sandstone-950/95 dark:via-sandstone-950/90 dark:to-primary-950/60'
                    : 'bg-gradient-to-r from-marble-50 via-white to-primary-50/40 dark:from-sandstone-950 dark:via-sandstone-950 dark:to-primary-950/40',
            )}
        >
            <div className="relative mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 md:py-4 lg:px-8">
                <Link href="/" className="flex items-center gap-2.5">
                    {logoUrl ? (
                        <span className="flex size-10 items-center justify-center overflow-hidden rounded-xl bg-white shadow-md ring-1 ring-primary-100 dark:bg-sandstone-900 dark:ring-primary-900/40">
                            <img
                                src={logoUrl}
                                alt={name}
                                className="size-full object-contain"
                            />
                        </span>
                    ) : (
                        <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 via-primary-600 to-secondary-500 text-white shadow-md ring-1 ring-white/20">
                            <AppLogoIcon className="size-5" />
                        </span>
                    )}
                    <span className="flex flex-col leading-tight">
                        <span className="bg-gradient-to-r from-primary-800 to-secondary-700 bg-clip-text text-sm font-bold tracking-tight text-transparent sm:text-base dark:from-primary-200 dark:to-secondary-200">
                            {name}
                        </span>
                        <span className="hidden text-[10px] text-primary-700/70 sm:inline dark:text-primary-300/60">
                            {tagline}
                        </span>
                    </span>
                </Link>

                {/* Pill container (desktop) */}
                <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-full border border-primary-100/80 bg-white/70 px-1 py-1 shadow-sm backdrop-blur-md md:flex dark:border-primary-900/40 dark:bg-sandstone-900/60">
                    {navItems.map((item) => {
                        const active = isActive(item.href);

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    'rounded-full px-4 py-1.5 text-sm transition-all',
                                    active
                                        ? 'bg-gradient-to-r from-primary-600 to-secondary-600 font-semibold text-white shadow-md shadow-primary-500/20'
                                        : 'text-sandstone-600 hover:bg-white/80 hover:text-primary-700 dark:text-sandstone-300 dark:hover:bg-sandstone-800/60 dark:hover:text-primary-300',
                                )}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </div>

                {/* Right side: theme toggle + CTA */}
                <div className="hidden items-center gap-3 md:flex">
                    <ThemeToggle compact />

                    <Link
                        href={ctaHref}
                        className="group inline-flex items-center gap-2.5 rounded-full border-0 bg-gradient-to-r from-primary-700 via-primary-800 to-secondary-800 py-2 pr-2 pl-5 text-sm font-semibold text-white shadow-lg shadow-primary-900/25 transition hover:from-primary-600 hover:to-secondary-700 hover:shadow-xl hover:shadow-primary-900/30"
                    >
                        {ctaLabel}
                        <span className="flex size-7 items-center justify-center rounded-full bg-white shadow-sm transition group-hover:bg-secondary-200">
                            <svg
                                width="12"
                                height="10"
                                viewBox="0 0 12 10"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                aria-hidden="true"
                            >
                                <path
                                    d="M.6 4.602h10m-4-4 4 4-4 4"
                                    className="stroke-primary-800"
                                    strokeWidth="1.6"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </span>
                    </Link>
                </div>

                {/* Mobile: theme + hamburger */}
                <div className="flex items-center gap-2 md:hidden">
                    <ThemeToggle compact />
                    <button
                        type="button"
                        onClick={() => setMenuOpen((v) => !v)}
                        className="flex size-9 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-full border border-primary-100/80 bg-white/80 p-1 shadow-sm backdrop-blur-md dark:border-primary-900/40 dark:bg-sandstone-900/60"
                        aria-label="Toggle menu"
                        aria-expanded={menuOpen}
                    >
                        <span
                            className={cn(
                                'block h-0.5 w-5 bg-primary-800 transition-transform dark:bg-primary-200',
                                menuOpen && 'translate-y-1.5 rotate-45',
                            )}
                        />
                        <span
                            className={cn(
                                'block h-0.5 w-5 bg-primary-800 transition-opacity dark:bg-primary-200',
                                menuOpen && 'opacity-0',
                            )}
                        />
                        <span
                            className={cn(
                                'block h-0.5 w-5 bg-primary-800 transition-transform dark:bg-primary-200',
                                menuOpen && '-translate-y-2 -rotate-45',
                            )}
                        />
                    </button>
                </div>

                {/* Mobile dropdown */}
                {menuOpen && (
                    <div className="animate-in fade-in slide-in-from-top-2 absolute top-full left-0 z-50 flex w-full flex-col gap-1 border-t border-primary-100/60 bg-gradient-to-br from-marble-50 via-white to-primary-50/60 p-5 shadow-lg duration-200 md:hidden dark:border-primary-900/40 dark:from-sandstone-950 dark:via-sandstone-950 dark:to-primary-950/60">
                        {navItems.map((item) => {
                            const active = isActive(item.href);

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={cn(
                                        'rounded-xl px-4 py-3 text-sm transition-colors',
                                        active
                                            ? 'bg-gradient-to-r from-primary-600 to-secondary-600 font-semibold text-white shadow-md'
                                            : 'text-sandstone-700 hover:bg-white dark:text-sandstone-200 dark:hover:bg-sandstone-800',
                                    )}
                                >
                                    {item.label}
                                </Link>
                            );
                        })}
                        <Link
                            href={ctaHref}
                            className="mt-3 inline-flex w-fit items-center gap-2.5 rounded-full bg-gradient-to-r from-primary-700 to-secondary-700 px-5 py-2.5 text-sm font-semibold text-white shadow-md"
                        >
                            {ctaLabel}
                            <span className="flex size-7 items-center justify-center rounded-full bg-white">
                                <svg
                                    width="12"
                                    height="10"
                                    viewBox="0 0 12 10"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M.6 4.602h10m-4-4 4 4-4 4"
                                        className="stroke-primary-800"
                                        strokeWidth="1.6"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </span>
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    );
}

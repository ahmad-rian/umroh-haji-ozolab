import { Head, Link, usePage } from '@inertiajs/react';
import {
    Building2,
    CheckCircle2,
    LayoutDashboard,
    LogIn,
    MessageCircle,
    Package,
    Plane,
    ShieldCheck,
    Sparkles,
    Users,
} from 'lucide-react';
import AppLogoIcon from '@/components/app-logo-icon';
import { dashboard, login } from '@/routes';
import type { SharedData } from '@/types';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;
    const isAuthed = !!auth?.user;

    return (
        <>
            <Head title="Haramain Travel — Layanan Umroh & Haji Terpercaya" />

            <div className="min-h-screen bg-gradient-to-br from-marble-50 via-white to-marble-100 text-sandstone-900 dark:from-sandstone-900 dark:via-sandstone-900 dark:to-sandstone-800 dark:text-sandstone-50">
                <header className="sticky top-0 z-30 border-b border-sandstone-200/80 bg-white/80 backdrop-blur dark:border-sandstone-800/60 dark:bg-sandstone-900/80">
                    <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
                        <Link
                            href="/"
                            className="flex items-center gap-2.5"
                        >
                            <span className="flex size-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary-500 to-secondary-500 text-white shadow-md">
                                <AppLogoIcon className="size-6" />
                            </span>
                            <span className="flex flex-col leading-tight">
                                <span className="text-sm font-semibold sm:text-base">
                                    Haramain Travel
                                </span>
                                <span className="hidden text-[0.7rem] text-sandstone-500 sm:inline">
                                    Umroh &amp; Haji
                                </span>
                            </span>
                        </Link>

                        <nav className="flex items-center gap-2">
                            {isAuthed ? (
                                <Link
                                    href={dashboard()}
                                    className="inline-flex items-center gap-2 rounded-md bg-primary-600 px-3 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-primary-700 sm:px-4"
                                >
                                    <LayoutDashboard className="size-4" />
                                    <span className="hidden sm:inline">
                                        Dashboard
                                    </span>
                                </Link>
                            ) : (
                                <Link
                                    href={login()}
                                    className="inline-flex items-center gap-2 rounded-md bg-primary-600 px-3 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-primary-700 sm:px-4"
                                >
                                    <LogIn className="size-4" />
                                    <span>Masuk</span>
                                </Link>
                            )}
                        </nav>
                    </div>
                </header>

                <Hero isAuthed={isAuthed} />
                <Services />
                <WhyUs />
                <Cta />
                <Footer />
            </div>
        </>
    );
}

function Hero({ isAuthed }: { isAuthed: boolean }) {
    return (
        <section className="relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-900 via-primary-950 to-secondary-950" />
            <PatternOverlay />

            <div className="relative mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 sm:py-24 lg:px-8 lg:py-32">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-primary-100 ring-1 ring-white/20 backdrop-blur">
                    <Sparkles className="size-3.5" />
                    Layanan Resmi &amp; Terpercaya
                </span>

                <h1 className="mt-6 text-3xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                    Wujudkan Perjalanan Suci
                    <span className="block bg-gradient-to-r from-secondary-300 to-accent-300 bg-clip-text text-transparent">
                        ke Tanah Haram
                    </span>
                </h1>

                <p className="mx-auto mt-5 max-w-2xl text-sm text-primary-100/90 sm:text-base lg:text-lg">
                    Sistem manajemen umroh &amp; haji modern untuk membantu
                    biro travel mengelola jamaah, paket, hotel, dan keberangkatan
                    dengan lebih cepat dan rapi.
                </p>

                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
                    <Link
                        href={isAuthed ? dashboard() : login()}
                        className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-secondary-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-secondary-900/40 transition hover:bg-secondary-400 sm:w-auto"
                    >
                        {isAuthed ? (
                            <>
                                <LayoutDashboard className="size-4" />
                                Buka Dashboard
                            </>
                        ) : (
                            <>
                                <LogIn className="size-4" />
                                Masuk ke Sistem
                            </>
                        )}
                    </Link>
                    <a
                        href="https://wa.me/6281234567890?text=Assalamualaikum%2C%20saya%20ingin%20bertanya%20tentang%20paket%20umroh"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20 sm:w-auto"
                    >
                        <MessageCircle className="size-4" />
                        Hubungi Admin via WhatsApp
                    </a>
                </div>
            </div>
        </section>
    );
}

function PatternOverlay() {
    return (
        <svg
            className="absolute inset-0 h-full w-full opacity-[0.07]"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >
            <defs>
                <pattern
                    id="welcome-geom"
                    x="0"
                    y="0"
                    width="60"
                    height="60"
                    patternUnits="userSpaceOnUse"
                >
                    <path
                        d="M30 0 L60 30 L30 60 L0 30 Z M30 15 L45 30 L30 45 L15 30 Z"
                        fill="none"
                        stroke="#aeebc9"
                        strokeWidth="0.8"
                    />
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#welcome-geom)" />
        </svg>
    );
}

function Services() {
    const services = [
        {
            icon: Package,
            title: 'Paket Umroh & Haji',
            description:
                'Pilihan paket lengkap mulai ekonomi hingga VVIP dengan harga transparan dalam Rupiah.',
        },
        {
            icon: Building2,
            title: 'Hotel & Akomodasi',
            description:
                'Hotel dekat Masjidil Haram dan Masjid Nabawi dengan fasilitas terbaik.',
        },
        {
            icon: Plane,
            title: 'Penerbangan & Visa',
            description:
                'Pengaturan tiket pesawat, visa, dan dokumen perjalanan oleh tim berpengalaman.',
        },
        {
            icon: Sparkles,
            title: 'Layanan Tambahan',
            description:
                'Catering Indonesia, ziarah tambahan, manasik, perlengkapan, dan banyak lagi.',
        },
    ];

    return (
        <section className="border-b border-sandstone-200 bg-white py-16 dark:border-sandstone-800 dark:bg-sandstone-900 sm:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                        Layanan Kami
                    </h2>
                    <p className="mt-3 text-sm text-sandstone-500 sm:text-base dark:text-sandstone-400">
                        Solusi end-to-end untuk perjalanan ibadah jamaah Anda.
                    </p>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {services.map((s) => (
                        <div
                            key={s.title}
                            className="group rounded-2xl border border-sandstone-200 bg-marble-50/40 p-6 transition hover:border-primary-300 hover:shadow-md dark:border-sandstone-800 dark:bg-sandstone-800/40 dark:hover:border-primary-700"
                        >
                            <div className="mb-4 inline-flex size-11 items-center justify-center rounded-xl bg-primary-100 text-primary-700 transition group-hover:bg-primary-600 group-hover:text-white dark:bg-primary-900/40 dark:text-primary-300">
                                <s.icon className="size-5" />
                            </div>
                            <h3 className="text-base font-semibold">
                                {s.title}
                            </h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-sandstone-500 dark:text-sandstone-400">
                                {s.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function WhyUs() {
    const points = [
        {
            icon: ShieldCheck,
            title: 'Berizin Resmi',
            text: 'Travel berlisensi PPIU dan PIHK Kementerian Agama RI.',
        },
        {
            icon: Users,
            title: 'Pembimbing Berpengalaman',
            text: 'Tim mutawif yang sabar dan menguasai manasik secara mendalam.',
        },
        {
            icon: CheckCircle2,
            title: 'Transparan & Akuntabel',
            text: 'Harga jelas, jadwal pasti, dan komunikasi langsung via WhatsApp.',
        },
    ];

    return (
        <section className="bg-marble-100/50 py-16 dark:bg-sandstone-950/40 sm:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                        Mengapa Memilih Kami
                    </h2>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                    {points.map((p) => (
                        <div
                            key={p.title}
                            className="rounded-2xl border border-sandstone-200 bg-white p-6 dark:border-sandstone-800 dark:bg-sandstone-900"
                        >
                            <div className="mb-4 inline-flex size-12 items-center justify-center rounded-full bg-secondary-500/10 text-secondary-600 dark:text-secondary-400">
                                <p.icon className="size-6" />
                            </div>
                            <h3 className="text-lg font-semibold">{p.title}</h3>
                            <p className="mt-2 text-sm text-sandstone-500 dark:text-sandstone-400">
                                {p.text}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function Cta() {
    return (
        <section className="bg-gradient-to-r from-primary-700 via-primary-800 to-secondary-800 py-14 sm:py-16">
            <div className="mx-auto flex max-w-5xl flex-col items-center gap-5 px-4 text-center sm:px-6 lg:px-8">
                <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    Siap Berangkat ke Tanah Suci?
                </h2>
                <p className="max-w-xl text-sm text-primary-100 sm:text-base">
                    Konsultasikan kebutuhan jamaah Anda. Tim kami siap membantu
                    memilih paket terbaik sesuai budget dan jadwal.
                </p>
                <a
                    href="https://wa.me/6281234567890?text=Assalamualaikum%2C%20saya%20ingin%20konsultasi%20paket%20umroh"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-primary-900 shadow-lg transition hover:bg-marble-100"
                >
                    <MessageCircle className="size-4" />
                    Chat di WhatsApp
                </a>
            </div>
        </section>
    );
}

function Footer() {
    return (
        <footer className="border-t border-sandstone-200 bg-white py-8 dark:border-sandstone-800 dark:bg-sandstone-900">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-sm text-sandstone-500 sm:flex-row sm:px-6 lg:px-8 dark:text-sandstone-400">
                <p>
                    &copy; {new Date().getFullYear()} Haramain Travel. Semua hak
                    cipta dilindungi.
                </p>
                <p className="text-xs">
                    Sistem manajemen internal — booking via WhatsApp.
                </p>
            </div>
        </footer>
    );
}

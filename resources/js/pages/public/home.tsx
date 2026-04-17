import PublicPaketCard, {
    type PublicPaketCardProps,
} from '@/components/public/public-paket-card';
import SeoHead from '@/components/seo-head';
import PublicLayout from '@/layouts/public-layout';
import { formatRupiahCompact } from '@/lib/currency';
import { cn } from '@/lib/utils';
import type { SharedData } from '@/types/auth';
import { Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    BadgeCheck,
    Building2,
    CalendarDays,
    ChevronDown,
    CheckCircle2,
    ClipboardList,
    Compass,
    CreditCard,
    GraduationCap,
    MapPin,
    MessageCircle,
    Package as PackageIcon,
    Plane,
    ShieldCheck,
    Sparkles,
    Star,
    Users,
} from 'lucide-react';
import type { ComponentType, SVGProps } from 'react';

type PaketCard = PublicPaketCardProps & { galeri: string[] };

type Keberangkatan = {
    id: string;
    kode: string;
    nama_grup: string | null;
    tanggal_berangkat: string | null;
    tanggal_pulang: string | null;
    kuota: number;
    terisi: number;
    status: string;
    paket: {
        slug: string;
        nama: string;
        jenis: string;
        thumbnail_url: string | null;
    } | null;
    pembimbing: { nama: string; foto_url: string | null } | null;
};

type LayananItem = {
    id: string;
    nama: string;
    deskripsi: string | null;
    ikon: string | null;
    thumbnail_url: string | null;
    harga_default: number;
    satuan: string | null;
    kategori: string | null;
};

type HotelCard = {
    id: string;
    nama: string;
    kota: string;
    bintang: number;
    jarak: string | null;
    rating: number;
    thumbnail_url: string | null;
};

type Stats = {
    jamaah_berangkat: number;
    paket_aktif: number;
    keberangkatan_tahun_ini: number;
    pembimbing: number;
};

type Props = {
    featuredPakets: PaketCard[];
    upcomingKeberangkatan: Keberangkatan[];
    layanan: LayananItem[];
    hotels: HotelCard[];
    stats: Stats;
};

const JENIS_LABELS: Record<string, string> = {
    umroh: 'Umroh',
    haji_reguler: 'Haji Reguler',
    haji_plus: 'Haji Plus',
    haji_furoda: 'Haji Furoda',
};

const STATUS_LABELS: Record<string, { label: string; tone: string }> = {
    open: {
        label: 'Kuota Terbuka',
        tone: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300',
    },
    draft: {
        label: 'Persiapan',
        tone: 'bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300',
    },
    closed: {
        label: 'Kuota Penuh',
        tone: 'bg-rose-100 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300',
    },
    departed: {
        label: 'Sedang Berangkat',
        tone: 'bg-sky-100 text-sky-800 dark:bg-sky-500/15 dark:text-sky-300',
    },
};

function formatTanggal(iso: string | null): string {
    if (!iso) return '-';
    const d = new Date(iso);

    return new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    }).format(d);
}

export default function PublicHome({
    featuredPakets,
    upcomingKeberangkatan,
    layanan,
    hotels,
    stats,
}: Props) {
    const { siteSettings, auth } = usePage<SharedData>().props;
    const wa = siteSettings?.wa_admin_number?.replace(/\D/g, '') ?? '';
    const companyName =
        siteSettings?.company_name?.trim() || 'Haramain Travel';

    const logoUrl = siteSettings?.company_logo_url ?? null;
    const siteUrl = window.location.origin;

    const organizationJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'TravelAgency',
        name: companyName,
        description: `${companyName} — Layanan umroh dan haji terpercaya. Paket umroh & haji dengan pembimbing bersertifikat, hotel dekat Masjidil Haram & Masjid Nabawi, harga transparan.`,
        url: siteUrl,
        ...(logoUrl && { logo: logoUrl }),
        ...(siteSettings?.company_address && {
            address: {
                '@type': 'PostalAddress',
                streetAddress: siteSettings.company_address,
                addressCountry: 'ID',
            },
        }),
        ...(siteSettings?.company_phone && { telephone: siteSettings.company_phone }),
        ...(siteSettings?.company_email && { email: siteSettings.company_email }),
        priceRange: 'Rp',
        areaServed: { '@type': 'Country', name: 'Indonesia' },
        serviceType: ['Umroh', 'Haji Reguler', 'Haji Plus', 'Haji Furoda'],
    };

    const webSiteJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: companyName,
        url: siteUrl,
    };

    return (
        <>
            <SeoHead
                title={`${companyName} — Layanan Umroh & Haji Terpercaya`}
                description={`${companyName} menyediakan paket umroh dan haji dengan pembimbing bersertifikat, hotel bintang 4 & 5 dekat Masjidil Haram & Masjid Nabawi, penerbangan langsung, harga transparan. Sudah memberangkatkan ${stats.jamaah_berangkat}+ jamaah.`}
                url={siteUrl}
                image={logoUrl}
                jsonLd={[organizationJsonLd, webSiteJsonLd]}
            />

            <Hero
                wa={wa}
                companyName={companyName}
                isAuthed={!!auth?.user}
                stats={stats}
            />
            <Trust />
            <FeaturedPakets pakets={featuredPakets} />
            <CaraDaftar wa={wa} />
            <UpcomingSection departures={upcomingKeberangkatan} />
            <LayananSection items={layanan} />
            <HotelSection items={hotels} />
            <Testimoni />
            <BigCta wa={wa} companyName={companyName} />
        </>
    );
}

PublicHome.layout = (page: React.ReactNode) => (
    <PublicLayout>{page}</PublicLayout>
);

/* ============= HERO ============= */

function Hero({
    wa,
    companyName,
    isAuthed: _isAuthed,
    stats,
}: {
    wa: string;
    companyName: string;
    isAuthed: boolean;
    stats: Stats;
}) {
    return (
        <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden md:min-h-[calc(100svh-4.5rem)]">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-900 via-primary-950 to-secondary-950" />
            <GeometricPattern />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-950/70 via-primary-950/10 to-transparent" />

            {/* Ambient blobs */}
            <div className="absolute -top-24 -left-24 size-96 rounded-full bg-secondary-500/15 blur-3xl" />
            <div className="absolute -right-32 bottom-0 size-[32rem] rounded-full bg-primary-400/10 blur-3xl" />

            <div className="relative mx-auto grid w-full max-w-7xl gap-10 px-4 py-10 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-16 lg:px-8">
                <div className="lg:col-span-7">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-primary-100 ring-1 ring-white/20 backdrop-blur">
                        <Sparkles className="size-3.5" />
                        Terdaftar Kementerian Agama RI
                    </span>

                    <p className="mt-6 font-[Amiri] text-2xl text-secondary-200 sm:text-3xl">
                        لَبَّيْكَ اللّٰهُمَّ لَبَّيْكَ
                    </p>

                    <h1 className="mt-3 text-4xl leading-[1.05] font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                        Sempurnakan Rukun Islam ke-5
                        <span className="mt-2 block bg-gradient-to-r from-secondary-200 via-accent-200 to-secondary-300 bg-clip-text text-transparent">
                            Bersama {companyName}
                        </span>
                    </h1>

                    <p className="mt-5 max-w-2xl text-base leading-relaxed text-primary-100/90 sm:text-lg">
                        Paket Umroh &amp; Haji dengan pembimbing bersertifikat,
                        hotel dekat Masjidil Haram &amp; Masjid Nabawi,
                        penerbangan langsung, dan layanan 24 jam. Harga
                        transparan, tanpa biaya tersembunyi.
                    </p>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
                        <Link
                            href="/paket"
                            className="group inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-primary-900 shadow-xl shadow-black/30 transition hover:bg-marble-100"
                        >
                            <PackageIcon className="size-4" />
                            Lihat Semua Paket
                            <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
                        </Link>
                        {wa && (
                            <a
                                href={`https://wa.me/${wa}?text=Assalamualaikum%2C%20saya%20ingin%20konsultasi%20paket%20umroh%20%2F%20haji`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
                            >
                                <MessageCircle className="size-4" />
                                Konsultasi via WhatsApp
                            </a>
                        )}
                    </div>

                    <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-primary-100/80">
                        <div className="flex items-center gap-2">
                            <BadgeCheck className="size-4 text-secondary-300" />
                            Izin PPIU &amp; PIHK
                        </div>
                        <div className="flex items-center gap-2">
                            <ShieldCheck className="size-4 text-secondary-300" />
                            Dana Jamaah Aman
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle2 className="size-4 text-secondary-300" />
                            Visa &amp; Tiket Dijamin
                        </div>
                    </div>
                </div>

                <div className="relative flex items-center lg:col-span-5">
                    <div className="grid w-full grid-cols-2 gap-4">
                        <StatCard
                            icon={Users}
                            label="Jamaah Berangkat"
                            value={stats.jamaah_berangkat}
                            tone="from-secondary-400 to-secondary-600"
                        />
                        <StatCard
                            icon={PackageIcon}
                            label="Paket Aktif"
                            value={stats.paket_aktif}
                            tone="from-primary-400 to-primary-600"
                        />
                        <StatCard
                            icon={Plane}
                            label="Keberangkatan Tahun Ini"
                            value={stats.keberangkatan_tahun_ini}
                            tone="from-accent-400 to-accent-600"
                        />
                        <StatCard
                            icon={GraduationCap}
                            label="Pembimbing Bersertifikat"
                            value={stats.pembimbing}
                            tone="from-emerald-400 to-emerald-600"
                        />
                    </div>
                </div>
            </div>

            {/* Scroll indicator */}
            <a
                href="#layanan"
                aria-label="Gulir ke bawah"
                className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 animate-bounce flex-col items-center gap-1 text-primary-100/70 transition hover:text-white md:flex"
            >
                <span className="text-[10px] font-medium tracking-widest uppercase">
                    Gulir
                </span>
                <ChevronDown className="size-4" />
            </a>
        </section>
    );
}

function StatCard({
    icon: Icon,
    label,
    value,
    tone,
}: {
    icon: ComponentType<SVGProps<SVGSVGElement>>;
    label: string;
    value: number;
    tone: string;
}) {
    return (
        <div className="group rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md transition hover:bg-white/10">
            <div
                className={cn(
                    'inline-flex size-11 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-lg',
                    tone,
                )}
            >
                <Icon className="size-5" />
            </div>
            <p className="mt-4 text-3xl font-bold tracking-tight text-white">
                {new Intl.NumberFormat('id-ID').format(value)}
                <span className="ml-0.5 text-lg text-secondary-300">+</span>
            </p>
            <p className="mt-0.5 text-sm text-primary-100/80">{label}</p>
        </div>
    );
}

function GeometricPattern() {
    return (
        <svg
            className="absolute inset-0 h-full w-full opacity-[0.08]"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >
            <defs>
                <pattern
                    id="hero-geom"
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
            <rect width="100%" height="100%" fill="url(#hero-geom)" />
        </svg>
    );
}

/* ============= TRUST ============= */

function Trust() {
    const items = [
        {
            icon: ShieldCheck,
            title: 'Berizin Resmi',
            text: 'Terdaftar di Kementerian Agama Republik Indonesia sebagai PPIU & PIHK.',
        },
        {
            icon: GraduationCap,
            title: 'Pembimbing Ahli',
            text: 'Mutawif lulusan timur tengah, sabar, dan menguasai manasik secara mendalam.',
        },
        {
            icon: Building2,
            title: 'Hotel Dekat Haram',
            text: 'Akomodasi bintang 4 & 5 dengan jarak terdekat ke Masjidil Haram & Masjid Nabawi.',
        },
        {
            icon: Compass,
            title: 'Pendampingan Penuh',
            text: 'Dari manasik sebelum berangkat hingga perlengkapan & ziarah dilayani tim kami.',
        },
    ];

    return (
        <section
            id="layanan"
            className="scroll-mt-20 border-b border-sandstone-200 bg-white py-16 dark:border-sandstone-800 dark:bg-sandstone-900 sm:py-20"
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <span className="text-xs font-semibold tracking-widest text-primary-600 uppercase dark:text-primary-400">
                        Komitmen Kami
                    </span>
                    <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                        Perjalanan Ibadah, Ditangani Profesional
                    </h2>
                </div>

                <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {items.map((it) => (
                        <div
                            key={it.title}
                            className="group rounded-2xl border border-sandstone-200 bg-marble-50/50 p-6 transition hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-lg dark:border-sandstone-800 dark:bg-sandstone-800/40 dark:hover:border-primary-700"
                        >
                            <div className="mb-4 inline-flex size-12 items-center justify-center rounded-xl bg-primary-100 text-primary-700 transition group-hover:bg-primary-600 group-hover:text-white dark:bg-primary-900/40 dark:text-primary-300">
                                <it.icon className="size-6" />
                            </div>
                            <h3 className="text-lg font-semibold">{it.title}</h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-sandstone-600 dark:text-sandstone-400">
                                {it.text}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ============= FEATURED PAKETS ============= */

function FeaturedPakets({ pakets }: { pakets: PaketCard[] }) {
    if (pakets.length === 0) return null;

    return (
        <section className="bg-marble-50/70 py-16 dark:bg-sandstone-950/60 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <span className="text-xs font-semibold tracking-widest text-primary-600 uppercase dark:text-primary-400">
                            Paket Pilihan
                        </span>
                        <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                            Paket Umroh &amp; Haji Unggulan
                        </h2>
                        <p className="mt-2 text-sm text-sandstone-600 sm:text-base dark:text-sandstone-400">
                            Harga mulai hingga akhir. Transparan tanpa biaya
                            kejutan.
                        </p>
                    </div>
                    <Link
                        href="/paket"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700 transition hover:text-primary-900 dark:text-primary-300 dark:hover:text-primary-100"
                    >
                        Semua Paket
                        <ArrowRight className="size-4" />
                    </Link>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {pakets.map((p) => (
                        <PublicPaketCard key={p.id} paket={p} />
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ============= CARA DAFTAR ============= */

function CaraDaftar({ wa }: { wa: string }) {
    const steps = [
        {
            icon: MessageCircle,
            title: 'Konsultasi',
            text: 'Hubungi admin via WhatsApp untuk memilih paket sesuai kebutuhan.',
        },
        {
            icon: ClipboardList,
            title: 'Booking & Dokumen',
            text: 'Lengkapi formulir dan kirim dokumen (KTP, KK, Paspor).',
        },
        {
            icon: CreditCard,
            title: 'Pembayaran DP',
            text: 'Bayar DP untuk mengunci kuota keberangkatan Anda.',
        },
        {
            icon: Plane,
            title: 'Manasik & Berangkat',
            text: 'Ikuti manasik, siapkan perlengkapan, dan nikmati perjalanan.',
        },
    ];

    return (
        <section className="bg-white py-16 dark:bg-sandstone-900 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <span className="text-xs font-semibold tracking-widest text-primary-600 uppercase dark:text-primary-400">
                        Alur Pendaftaran
                    </span>
                    <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                        4 Langkah Mudah Menuju Tanah Suci
                    </h2>
                </div>

                <ol className="relative mt-14 grid grid-cols-1 gap-8 md:grid-cols-4 md:gap-4">
                    <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-6 hidden h-0.5 bg-gradient-to-r from-primary-200 via-secondary-300 to-primary-200 md:block dark:from-primary-800 dark:via-secondary-700 dark:to-primary-800"
                    />

                    {steps.map((s, i) => (
                        <li key={s.title} className="relative flex flex-col items-center text-center">
                            <div className="relative flex size-12 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 text-white shadow-lg ring-4 ring-white dark:ring-sandstone-900">
                                <s.icon className="size-5" />
                                <span className="absolute -top-2 -right-2 inline-flex size-6 items-center justify-center rounded-full bg-white text-[11px] font-bold text-primary-800 shadow dark:bg-sandstone-800 dark:text-primary-200">
                                    {i + 1}
                                </span>
                            </div>
                            <h3 className="mt-4 text-base font-semibold">
                                {s.title}
                            </h3>
                            <p className="mt-1.5 max-w-xs text-sm text-sandstone-600 dark:text-sandstone-400">
                                {s.text}
                            </p>
                        </li>
                    ))}
                </ol>

                {wa && (
                    <div className="mt-10 flex justify-center">
                        <a
                            href={`https://wa.me/${wa}?text=Assalamualaikum%2C%20saya%20ingin%20mendaftar%20paket%20umroh`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-900/20 transition hover:bg-emerald-500"
                        >
                            <MessageCircle className="size-4" />
                            Mulai Konsultasi Sekarang
                        </a>
                    </div>
                )}
            </div>
        </section>
    );
}

/* ============= UPCOMING KEBERANGKATAN ============= */

function UpcomingSection({ departures }: { departures: Keberangkatan[] }) {
    if (departures.length === 0) return null;

    return (
        <section className="border-y border-sandstone-200 bg-gradient-to-b from-primary-50/50 to-white py-16 dark:border-sandstone-800 dark:from-primary-950/30 dark:to-sandstone-900 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <span className="text-xs font-semibold tracking-widest text-primary-600 uppercase dark:text-primary-400">
                        Jadwal Terdekat
                    </span>
                    <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                        Keberangkatan Mendatang
                    </h2>
                </div>

                <div className="mt-12 grid gap-4 md:grid-cols-2">
                    {departures.map((d) => {
                        const status = STATUS_LABELS[d.status] ?? {
                            label: d.status,
                            tone: 'bg-sandstone-100 text-sandstone-700 dark:bg-sandstone-800 dark:text-sandstone-300',
                        };
                        const pct =
                            d.kuota > 0
                                ? Math.min(
                                      100,
                                      Math.round((d.terisi / d.kuota) * 100),
                                  )
                                : 0;

                        return (
                            <article
                                key={d.id}
                                className="group flex flex-col gap-4 rounded-2xl border border-sandstone-200 bg-white p-5 shadow-sm transition hover:shadow-lg sm:flex-row dark:border-sandstone-800 dark:bg-sandstone-900"
                            >
                                <div className="size-20 shrink-0 overflow-hidden rounded-xl bg-sandstone-100 sm:size-24 dark:bg-sandstone-800">
                                    {d.paket?.thumbnail_url ? (
                                        <img
                                            src={d.paket.thumbnail_url}
                                            alt={d.paket.nama}
                                            className="size-full object-cover"
                                            loading="lazy"
                                        />
                                    ) : (
                                        <div className="flex size-full items-center justify-center bg-gradient-to-br from-primary-500 to-secondary-600 text-white">
                                            <Plane className="size-6" />
                                        </div>
                                    )}
                                </div>

                                <div className="flex flex-1 flex-col">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span
                                            className={cn(
                                                'inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                                                status.tone,
                                            )}
                                        >
                                            {status.label}
                                        </span>
                                        {d.paket && (
                                            <span className="text-[11px] font-mono text-sandstone-500">
                                                {d.kode}
                                            </span>
                                        )}
                                    </div>

                                    <h3 className="mt-1 line-clamp-1 text-base font-semibold">
                                        {d.paket?.nama ?? d.nama_grup ?? 'Keberangkatan'}
                                    </h3>

                                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-sandstone-600 dark:text-sandstone-400">
                                        <div className="flex items-center gap-1.5">
                                            <CalendarDays className="size-3.5 text-primary-500" />
                                            {formatTanggal(d.tanggal_berangkat)}
                                        </div>
                                        {d.pembimbing && (
                                            <div className="flex items-center gap-1.5">
                                                <GraduationCap className="size-3.5 text-primary-500" />
                                                {d.pembimbing.nama}
                                            </div>
                                        )}
                                    </div>

                                    <div className="mt-3">
                                        <div className="flex items-center justify-between text-[11px] text-sandstone-500">
                                            <span>
                                                Kuota terisi {d.terisi}/{d.kuota}
                                            </span>
                                            <span>{pct}%</span>
                                        </div>
                                        <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-sandstone-100 dark:bg-sandstone-800">
                                            <div
                                                className="h-full rounded-full bg-gradient-to-r from-primary-500 to-secondary-500 transition-all"
                                                style={{ width: `${pct}%` }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

/* ============= LAYANAN ============= */

function LayananSection({ items }: { items: LayananItem[] }) {
    if (items.length === 0) return null;

    return (
        <section className="bg-white py-16 dark:bg-sandstone-900 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <span className="text-xs font-semibold tracking-widest text-primary-600 uppercase dark:text-primary-400">
                        Layanan Tambahan
                    </span>
                    <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                        Lengkapi Perjalanan Anda
                    </h2>
                </div>

                <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                    {items.map((l) => (
                        <div
                            key={l.id}
                            className="group flex flex-col items-center rounded-2xl border border-sandstone-200 bg-marble-50/50 p-5 text-center transition hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-md dark:border-sandstone-800 dark:bg-sandstone-800/30"
                        >
                            <div className="flex size-14 items-center justify-center overflow-hidden rounded-xl bg-primary-100 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300">
                                {l.thumbnail_url ? (
                                    <img
                                        src={l.thumbnail_url}
                                        alt={l.nama}
                                        className="size-full object-cover"
                                        loading="lazy"
                                    />
                                ) : (
                                    <Sparkles className="size-6" />
                                )}
                            </div>
                            <h3 className="mt-3 line-clamp-2 text-sm font-semibold">
                                {l.nama}
                            </h3>
                            {l.harga_default > 0 && (
                                <p className="mt-1 text-xs text-primary-700 dark:text-primary-300">
                                    {formatRupiahCompact(l.harga_default)}
                                    {l.satuan ? ` / ${l.satuan}` : ''}
                                </p>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ============= HOTELS ============= */

function HotelSection({ items }: { items: HotelCard[] }) {
    if (items.length === 0) return null;

    return (
        <section className="bg-marble-50/70 py-16 dark:bg-sandstone-950/60 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <span className="text-xs font-semibold tracking-widest text-primary-600 uppercase dark:text-primary-400">
                        Hotel Pilihan
                    </span>
                    <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                        Akomodasi Terbaik di Tanah Suci
                    </h2>
                </div>

                <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {items.map((h) => (
                        <article
                            key={h.id}
                            className="group overflow-hidden rounded-2xl border border-sandstone-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg dark:border-sandstone-800 dark:bg-sandstone-900"
                        >
                            <div className="relative aspect-[4/3] overflow-hidden bg-sandstone-100 dark:bg-sandstone-800">
                                {h.thumbnail_url ? (
                                    <img
                                        src={h.thumbnail_url}
                                        alt={h.nama}
                                        className="size-full object-cover transition duration-500 group-hover:scale-105"
                                        loading="lazy"
                                    />
                                ) : (
                                    <div className="flex size-full items-center justify-center bg-gradient-to-br from-primary-500 to-secondary-600 text-white">
                                        <Building2 className="size-10" />
                                    </div>
                                )}
                                <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-sandstone-800 shadow-sm">
                                    <MapPin className="size-3" />
                                    {h.kota === 'mekkah' ? 'Mekkah' : 'Madinah'}
                                </span>
                            </div>
                            <div className="p-4">
                                <h3 className="line-clamp-1 text-sm font-semibold">
                                    {h.nama}
                                </h3>
                                <div className="mt-1.5 flex items-center gap-1 text-xs text-amber-500">
                                    {Array.from({ length: h.bintang }).map(
                                        (_, i) => (
                                            <Star
                                                key={i}
                                                className="size-3 fill-current"
                                            />
                                        ),
                                    )}
                                </div>
                                {h.jarak && (
                                    <p className="mt-2 flex items-center gap-1 text-xs text-sandstone-500 dark:text-sandstone-400">
                                        <MapPin className="size-3" />
                                        {h.jarak} ke masjid
                                    </p>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ============= TESTIMONI ============= */

function Testimoni() {
    const items = [
        {
            name: 'Bapak Hendra',
            city: 'Jakarta',
            text: 'Pembimbingnya sabar banget, ngga rewel soal jadwal. Hotelnya dekat sekali dengan Masjidil Haram. Insya Allah tahun depan ngajak keluarga lagi.',
        },
        {
            name: 'Ibu Siti',
            city: 'Bandung',
            text: 'Alhamdulillah layanannya sangat memuaskan. Dari manasik sampai berangkat dijelaskan detail. Harga juga transparan.',
        },
        {
            name: 'Keluarga Pak Rahmat',
            city: 'Surabaya',
            text: 'Berangkat rombongan 10 orang, semua aman dan nyaman. Catering Indonesia di hotel jadi favorit anak-anak.',
        },
    ];

    return (
        <section className="bg-white py-16 dark:bg-sandstone-900 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <span className="text-xs font-semibold tracking-widest text-primary-600 uppercase dark:text-primary-400">
                        Kata Jamaah Kami
                    </span>
                    <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                        Dipercaya Ribuan Jamaah
                    </h2>
                </div>

                <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
                    {items.map((t) => (
                        <figure
                            key={t.name}
                            className="rounded-2xl border border-sandstone-200 bg-marble-50/40 p-6 dark:border-sandstone-800 dark:bg-sandstone-800/30"
                        >
                            <div className="flex items-center gap-1 text-amber-400">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Star
                                        key={i}
                                        className="size-4 fill-current"
                                    />
                                ))}
                            </div>
                            <blockquote className="mt-3 text-sm leading-relaxed text-sandstone-700 dark:text-sandstone-300">
                                "{t.text}"
                            </blockquote>
                            <figcaption className="mt-4 text-sm font-semibold">
                                {t.name}
                                <span className="ml-2 font-normal text-sandstone-500">
                                    · {t.city}
                                </span>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ============= BIG CTA ============= */

function BigCta({ wa, companyName }: { wa: string; companyName: string }) {
    return (
        <section className="relative overflow-hidden bg-gradient-to-r from-primary-700 via-primary-800 to-secondary-800 py-14 sm:py-20">
            <GeometricPattern />
            <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-5 px-4 text-center sm:px-6 lg:px-8">
                <p className="font-[Amiri] text-xl text-secondary-200 sm:text-2xl">
                    بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
                </p>
                <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    Siap Memulai Perjalanan Suci Anda?
                </h2>
                <p className="max-w-xl text-sm text-primary-100 sm:text-base">
                    Tim {companyName} siap membantu menyusun paket yang pas
                    dengan kebutuhan, jadwal, dan anggaran keluarga Anda.
                </p>
                {wa && (
                    <a
                        href={`https://wa.me/${wa}?text=Assalamualaikum%2C%20saya%20ingin%20konsultasi%20paket%20umroh%20%2F%20haji`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-primary-900 shadow-xl shadow-black/20 transition hover:bg-marble-100"
                    >
                        <MessageCircle className="size-4" />
                        Chat Admin via WhatsApp
                    </a>
                )}
            </div>
        </section>
    );
}

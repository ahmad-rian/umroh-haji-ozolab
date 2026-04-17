import PageHero from '@/components/public/page-hero';
import SeoHead from '@/components/seo-head';
import PublicLayout from '@/layouts/public-layout';
import type { SharedData } from '@/types/auth';
import { usePage } from '@inertiajs/react';
import {
    Award,
    BookOpen,
    CheckCircle2,
    Compass,
    GraduationCap,
    Heart,
    Package as PackageIcon,
    Plane,
    ShieldCheck,
    Sparkles,
    Target,
    Users,
} from 'lucide-react';
import type { ComponentType, SVGProps } from 'react';

type Stats = {
    jamaah_berangkat: number;
    paket_aktif: number;
    keberangkatan_tahun_ini: number;
    pembimbing: number;
};

type Props = {
    stats: Stats;
};

export default function TentangKami({ stats }: Props) {
    const { siteSettings } = usePage<SharedData>().props;
    const companyName =
        siteSettings?.company_name?.trim() || 'Haramain Travel';
    const tagline =
        siteSettings?.company_tagline?.trim() ||
        'Mitra perjalanan ibadah Anda ke Tanah Suci.';

    return (
        <>
            <SeoHead
                title={`Tentang ${companyName}`}
                description={`${companyName} — ${tagline}. Travel umroh dan haji terdaftar di Kementerian Agama RI sebagai PPIU & PIHK. Sudah memberangkatkan ${stats.jamaah_berangkat}+ jamaah dengan ${stats.pembimbing} pembimbing bersertifikat.`}
                url={`${window.location.origin}/tentang-kami`}
                jsonLd={{
                    '@context': 'https://schema.org',
                    '@type': 'AboutPage',
                    name: `Tentang ${companyName}`,
                    description: tagline,
                    url: `${window.location.origin}/tentang-kami`,
                    mainEntity: {
                        '@type': 'TravelAgency',
                        name: companyName,
                        description: tagline,
                    },
                }}
            />

            <PageHero
                eyebrow="Tentang Kami"
                title={companyName}
                subtitle={tagline}
            />

            <section className="py-14 sm:py-20">
                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                    <div className="prose prose-lg max-w-none text-center dark:prose-invert">
                        <p className="text-base leading-relaxed sm:text-lg">
                            Kami hadir untuk menjembatani impian jamaah
                            Indonesia menunaikan ibadah umroh dan haji dengan
                            khusyuk, nyaman, dan aman. Didukung tim berpengalaman
                            di bidang perjalanan ibadah, mutawif bersertifikat,
                            serta jaringan hotel &amp; maskapai terpercaya, kami
                            berkomitmen memberi pelayanan terbaik dari tahap
                            konsultasi hingga kepulangan ke Tanah Air.
                        </p>
                    </div>
                </div>
            </section>

            <StatsSection stats={stats} />

            <VisiMisiSection />

            <IzinSection />

            <ValuesSection />
        </>
    );
}

TentangKami.layout = (page: React.ReactNode) => (
    <PublicLayout>{page}</PublicLayout>
);

function StatsSection({ stats }: { stats: Stats }) {
    const items: Array<{
        icon: ComponentType<SVGProps<SVGSVGElement>>;
        label: string;
        value: number;
    }> = [
        { icon: Users, label: 'Jamaah Berangkat', value: stats.jamaah_berangkat },
        { icon: PackageIcon, label: 'Paket Aktif', value: stats.paket_aktif },
        {
            icon: Plane,
            label: 'Keberangkatan Tahun Ini',
            value: stats.keberangkatan_tahun_ini,
        },
        {
            icon: GraduationCap,
            label: 'Pembimbing Bersertifikat',
            value: stats.pembimbing,
        },
    ];

    return (
        <section className="border-y border-sandstone-200 bg-marble-50/60 py-14 dark:border-sandstone-800 dark:bg-sandstone-900/40">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
                    {items.map((it) => (
                        <div
                            key={it.label}
                            className="rounded-2xl border border-sandstone-200 bg-white p-6 text-center shadow-sm dark:border-sandstone-800 dark:bg-sandstone-900"
                        >
                            <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 text-white shadow-sm">
                                <it.icon className="size-6" />
                            </div>
                            <p className="mt-4 text-3xl font-bold tracking-tight">
                                {new Intl.NumberFormat('id-ID').format(
                                    it.value,
                                )}
                                <span className="ml-0.5 text-lg text-secondary-500">
                                    +
                                </span>
                            </p>
                            <p className="mt-1 text-xs text-sandstone-500 dark:text-sandstone-400">
                                {it.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function VisiMisiSection() {
    return (
        <section className="py-16 sm:py-20">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="grid gap-8 md:grid-cols-2">
                    <div className="rounded-2xl border border-sandstone-200 bg-white p-8 shadow-sm dark:border-sandstone-800 dark:bg-sandstone-900">
                        <div className="flex size-12 items-center justify-center rounded-xl bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300">
                            <Target className="size-6" />
                        </div>
                        <h2 className="mt-4 text-2xl font-semibold">Visi</h2>
                        <p className="mt-3 text-sm leading-relaxed text-sandstone-600 dark:text-sandstone-400">
                            Menjadi biro perjalanan umroh dan haji terpercaya
                            yang mengantarkan setiap jamaah ke Baitullah dengan
                            ibadah yang khusyuk, pelayanan yang tulus, dan
                            pengalaman perjalanan yang berkesan seumur hidup.
                        </p>
                    </div>
                    <div className="rounded-2xl border border-sandstone-200 bg-white p-8 shadow-sm dark:border-sandstone-800 dark:bg-sandstone-900">
                        <div className="flex size-12 items-center justify-center rounded-xl bg-secondary-100 text-secondary-700 dark:bg-secondary-900/30 dark:text-secondary-300">
                            <Compass className="size-6" />
                        </div>
                        <h2 className="mt-4 text-2xl font-semibold">Misi</h2>
                        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-sandstone-600 dark:text-sandstone-400">
                            <li className="flex items-start gap-2">
                                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-secondary-500" />
                                Menyediakan paket umroh &amp; haji yang
                                transparan, terjangkau, dan berkualitas.
                            </li>
                            <li className="flex items-start gap-2">
                                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-secondary-500" />
                                Menghadirkan pembimbing bersertifikat dan
                                memahami kebutuhan jamaah Indonesia.
                            </li>
                            <li className="flex items-start gap-2">
                                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-secondary-500" />
                                Menjaga amanah keuangan jamaah melalui
                                administrasi yang rapi &amp; akuntabel.
                            </li>
                            <li className="flex items-start gap-2">
                                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-secondary-500" />
                                Mengutamakan kenyamanan &amp; keselamatan dari
                                keberangkatan hingga kepulangan.
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}

function IzinSection() {
    const items = [
        {
            icon: ShieldCheck,
            title: 'PPIU Resmi',
            text: 'Penyelenggara Perjalanan Ibadah Umroh terdaftar Kementerian Agama RI.',
        },
        {
            icon: Award,
            title: 'PIHK Terdaftar',
            text: 'Penyelenggara Ibadah Haji Khusus dengan izin operasional aktif.',
        },
        {
            icon: BookOpen,
            title: 'SOP Terstandar',
            text: 'Prosedur manasik, dokumentasi, dan pelayanan mengikuti standar Kemenag.',
        },
    ];

    return (
        <section className="bg-marble-50/60 py-16 dark:bg-sandstone-900/40 sm:py-20">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <span className="text-xs font-semibold tracking-widest text-primary-600 uppercase dark:text-primary-400">
                        Legalitas &amp; Perizinan
                    </span>
                    <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                        Terpercaya &amp; Berizin Resmi
                    </h2>
                </div>

                <div className="mt-10 grid gap-5 md:grid-cols-3">
                    {items.map((it) => (
                        <div
                            key={it.title}
                            className="rounded-2xl border border-sandstone-200 bg-white p-6 shadow-sm dark:border-sandstone-800 dark:bg-sandstone-900"
                        >
                            <div className="inline-flex size-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                                <it.icon className="size-6" />
                            </div>
                            <h3 className="mt-4 text-lg font-semibold">
                                {it.title}
                            </h3>
                            <p className="mt-1.5 text-sm text-sandstone-600 dark:text-sandstone-400">
                                {it.text}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function ValuesSection() {
    const values = [
        {
            icon: Heart,
            title: 'Tulus &amp; Profesional',
            text: 'Setiap jamaah dilayani dengan hati — seperti keluarga sendiri yang akan berangkat ke Tanah Suci.',
        },
        {
            icon: Sparkles,
            title: 'Fokus pada Kekhusyukan',
            text: 'Jadwal, hotel, dan perlengkapan diatur agar jamaah fokus beribadah tanpa cemas urusan teknis.',
        },
        {
            icon: ShieldCheck,
            title: 'Amanah &amp; Transparan',
            text: 'Harga tanpa biaya tersembunyi, laporan keuangan jelas, komunikasi terbuka via WhatsApp.',
        },
    ];

    return (
        <section className="py-16 sm:py-20">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <span className="text-xs font-semibold tracking-widest text-primary-600 uppercase dark:text-primary-400">
                        Nilai-nilai Kami
                    </span>
                    <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                        Prinsip yang Kami Pegang
                    </h2>
                </div>

                <div className="mt-10 grid gap-5 md:grid-cols-3">
                    {values.map((v) => (
                        <div
                            key={v.title}
                            className="rounded-2xl border border-sandstone-200 bg-white p-6 dark:border-sandstone-800 dark:bg-sandstone-900"
                        >
                            <div className="inline-flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 text-white shadow-sm">
                                <v.icon className="size-6" />
                            </div>
                            <h3
                                className="mt-4 text-lg font-semibold"
                                dangerouslySetInnerHTML={{ __html: v.title }}
                            />
                            <p
                                className="mt-1.5 text-sm text-sandstone-600 dark:text-sandstone-400"
                                dangerouslySetInnerHTML={{ __html: v.text }}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

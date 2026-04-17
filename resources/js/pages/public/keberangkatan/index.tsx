import PageHero from '@/components/public/page-hero';
import SeoHead from '@/components/seo-head';
import PublicLayout from '@/layouts/public-layout';
import { formatRupiah } from '@/lib/currency';
import { cn } from '@/lib/utils';
import type { SharedData } from '@/types/auth';
import { Link, usePage } from '@inertiajs/react';
import {
    CalendarDays,
    GraduationCap,
    MessageCircle,
    Plane,
    Users,
} from 'lucide-react';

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
        durasi_hari?: number;
        harga_mulai?: number;
    } | null;
    pembimbing: { nama: string; foto_url: string | null } | null;
};

type Props = {
    keberangkatans: Keberangkatan[];
};

const JENIS_LABELS: Record<string, string> = {
    umroh: 'Umroh',
    haji_reguler: 'Haji Reguler',
    haji_plus: 'Haji Plus',
    haji_furoda: 'Haji Furoda',
};

const BULAN_ID = [
    'Januari',
    'Februari',
    'Maret',
    'April',
    'Mei',
    'Juni',
    'Juli',
    'Agustus',
    'September',
    'Oktober',
    'November',
    'Desember',
];

function parseDate(iso: string | null): Date | null {
    if (!iso) return null;
    const d = new Date(iso);

    return isNaN(d.getTime()) ? null : d;
}

function formatTanggal(iso: string | null): string {
    const d = parseDate(iso);
    if (!d) return '-';

    return new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    }).format(d);
}

export default function KeberangkatanIndex({ keberangkatans }: Props) {
    const { siteSettings } = usePage<SharedData>().props;
    const wa = siteSettings?.wa_admin_number?.replace(/\D/g, '') ?? '';

    const grouped = keberangkatans.reduce<
        Record<string, { label: string; items: Keberangkatan[] }>
    >((acc, k) => {
        const d = parseDate(k.tanggal_berangkat);
        const key = d ? `${d.getFullYear()}-${String(d.getMonth()).padStart(2, '0')}` : '0000-00';
        const label = d
            ? `${BULAN_ID[d.getMonth()]} ${d.getFullYear()}`
            : 'Belum Terjadwal';

        if (!acc[key]) {
            acc[key] = { label, items: [] };
        }
        acc[key].items.push(k);

        return acc;
    }, {});

    const sortedKeys = Object.keys(grouped).sort();

    return (
        <>
            <SeoHead
                title="Jadwal Keberangkatan Umroh & Haji"
                description={`Jadwal keberangkatan umroh dan haji terbaru. ${keberangkatans.length} jadwal tersedia. Pilih jadwal yang cocok dan booking lebih awal untuk mengunci harga dan kuota.`}
                url={`${window.location.origin}/keberangkatan`}
            />

            <PageHero
                eyebrow="Jadwal Terdekat"
                title="Jadwal Keberangkatan Umroh & Haji"
                subtitle="Pilih jadwal yang paling cocok. Kuota terbatas — pastikan booking lebih awal untuk mengunci harga."
            />

            <section className="py-10 sm:py-14">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {keberangkatans.length === 0 ? (
                        <EmptyState />
                    ) : (
                        <div className="space-y-10">
                            {sortedKeys.map((key) => {
                                const group = grouped[key];

                                return (
                                    <div key={key}>
                                        <div className="mb-4 flex items-center gap-3">
                                            <span className="inline-flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 text-white shadow-sm">
                                                <CalendarDays className="size-5" />
                                            </span>
                                            <h2 className="text-xl font-semibold">
                                                {group.label}
                                            </h2>
                                            <span className="text-xs text-sandstone-500">
                                                ({group.items.length}{' '}
                                                keberangkatan)
                                            </span>
                                        </div>

                                        <div className="grid gap-4 md:grid-cols-2">
                                            {group.items.map((k) => (
                                                <KeberangkatanCard
                                                    key={k.id}
                                                    k={k}
                                                    wa={wa}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}

KeberangkatanIndex.layout = (page: React.ReactNode) => (
    <PublicLayout>{page}</PublicLayout>
);

function KeberangkatanCard({
    k,
    wa,
}: {
    k: Keberangkatan;
    wa: string;
}) {
    const pct = k.kuota > 0 ? Math.round((k.terisi / k.kuota) * 100) : 0;
    const isFull = pct >= 100 || k.status === 'closed';

    const statusMap: Record<string, { label: string; tone: string }> = {
        open: {
            label: 'Terbuka',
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
    };
    const status = statusMap[k.status] ?? {
        label: k.status,
        tone: 'bg-sandstone-100 text-sandstone-700 dark:bg-sandstone-800 dark:text-sandstone-300',
    };

    const jenisLabel = k.paket ? JENIS_LABELS[k.paket.jenis] ?? k.paket.jenis : '';

    const waMsg = encodeURIComponent(
        `Assalamualaikum, saya tertarik dengan keberangkatan ${k.kode} (${formatTanggal(k.tanggal_berangkat)}). Mohon info selengkapnya.`,
    );

    return (
        <article className="group flex flex-col overflow-hidden rounded-2xl border border-sandstone-200 bg-white shadow-sm transition hover:shadow-lg dark:border-sandstone-800 dark:bg-sandstone-900 sm:flex-row">
            <div className="relative aspect-video shrink-0 overflow-hidden bg-sandstone-100 sm:aspect-auto sm:w-48 dark:bg-sandstone-800">
                {k.paket?.thumbnail_url ? (
                    <img
                        src={k.paket.thumbnail_url}
                        alt={k.paket.nama}
                        className="size-full object-cover"
                        loading="lazy"
                    />
                ) : (
                    <div className="flex size-full items-center justify-center bg-gradient-to-br from-primary-500 to-secondary-600 text-white">
                        <Plane className="size-10" />
                    </div>
                )}
                <span
                    className={cn(
                        'absolute top-3 left-3 inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold shadow-sm',
                        status.tone,
                    )}
                >
                    {status.label}
                </span>
            </div>

            <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-mono text-sandstone-500">{k.kode}</span>
                    {jenisLabel && (
                        <span className="inline-flex items-center rounded-full bg-primary-100 px-2 py-0.5 text-[11px] font-semibold text-primary-800 dark:bg-primary-900/40 dark:text-primary-300">
                            {jenisLabel}
                        </span>
                    )}
                </div>

                <h3 className="mt-1 line-clamp-1 text-base font-semibold">
                    {k.paket?.nama ?? k.nama_grup ?? 'Keberangkatan'}
                </h3>

                <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-sandstone-700 dark:text-sandstone-300">
                    <div className="flex items-start gap-1.5">
                        <CalendarDays className="mt-0.5 size-3.5 shrink-0 text-primary-500" />
                        <div>
                            <p className="text-[10px] text-sandstone-500">
                                Berangkat
                            </p>
                            <p className="font-semibold">
                                {formatTanggal(k.tanggal_berangkat)}
                            </p>
                        </div>
                    </div>
                    <div className="flex items-start gap-1.5">
                        <CalendarDays className="mt-0.5 size-3.5 shrink-0 text-primary-500" />
                        <div>
                            <p className="text-[10px] text-sandstone-500">
                                Pulang
                            </p>
                            <p className="font-semibold">
                                {formatTanggal(k.tanggal_pulang)}
                            </p>
                        </div>
                    </div>
                    {k.pembimbing && (
                        <div className="flex items-start gap-1.5">
                            <GraduationCap className="mt-0.5 size-3.5 shrink-0 text-primary-500" />
                            <div>
                                <p className="text-[10px] text-sandstone-500">
                                    Pembimbing
                                </p>
                                <p className="font-semibold">
                                    {k.pembimbing.nama}
                                </p>
                            </div>
                        </div>
                    )}
                    <div className="flex items-start gap-1.5">
                        <Users className="mt-0.5 size-3.5 shrink-0 text-primary-500" />
                        <div>
                            <p className="text-[10px] text-sandstone-500">
                                Kuota
                            </p>
                            <p className="font-semibold">
                                {k.terisi}/{k.kuota}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-3">
                    <div className="h-1.5 overflow-hidden rounded-full bg-sandstone-100 dark:bg-sandstone-800">
                        <div
                            className="h-full bg-gradient-to-r from-primary-500 to-secondary-500"
                            style={{ width: `${pct}%` }}
                        />
                    </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                    {k.paket?.harga_mulai && k.paket.harga_mulai > 0 ? (
                        <div>
                            <p className="text-[10px] text-sandstone-500">
                                Mulai dari
                            </p>
                            <p className="text-base font-bold text-primary-700 dark:text-primary-300">
                                {formatRupiah(k.paket.harga_mulai)}
                            </p>
                        </div>
                    ) : (
                        <span />
                    )}
                    <div className="flex gap-2">
                        {k.paket && (
                            <Link
                                href={`/paket/${k.paket.slug}`}
                                className="inline-flex items-center gap-1 rounded-lg border border-sandstone-200 px-3 py-2 text-xs font-semibold transition hover:bg-sandstone-50 dark:border-sandstone-700 dark:hover:bg-sandstone-800"
                            >
                                Detail Paket
                            </Link>
                        )}
                        {wa && !isFull && (
                            <a
                                href={`https://wa.me/${wa}?text=${waMsg}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-500"
                            >
                                <MessageCircle className="size-3.5" />
                                Tanya
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </article>
    );
}

function EmptyState() {
    return (
        <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-sandstone-200 bg-white py-16 text-center dark:border-sandstone-800 dark:bg-sandstone-900">
            <div className="flex size-16 items-center justify-center rounded-full bg-sandstone-100 dark:bg-sandstone-800">
                <CalendarDays className="size-7 text-sandstone-400" />
            </div>
            <h3 className="mt-4 text-base font-semibold">
                Belum ada jadwal keberangkatan
            </h3>
            <p className="mt-1 max-w-sm text-sm text-sandstone-500 dark:text-sandstone-400">
                Jadwal untuk periode mendatang sedang disusun. Hubungi admin
                untuk info lebih lanjut.
            </p>
        </div>
    );
}

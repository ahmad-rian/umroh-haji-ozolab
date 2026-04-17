import PublicPaketCard, {
    type PublicPaketCardProps,
} from '@/components/public/public-paket-card';
import SeoHead from '@/components/seo-head';
import PublicLayout from '@/layouts/public-layout';
import { formatRupiah, formatRupiahCompact } from '@/lib/currency';
import { cn } from '@/lib/utils';
import type { SharedData } from '@/types/auth';
import { Link, usePage } from '@inertiajs/react';
import {
    ArrowLeft,
    Building2,
    CalendarDays,
    Check,
    CheckCircle2,
    ClipboardList,
    GraduationCap,
    ListChecks,
    MapPin,
    MessageCircle,
    Plane,
    ShieldCheck,
    Star,
    Tag,
    X,
} from 'lucide-react';
import { useState } from 'react';

type FasilitasItem = {
    icon?: string;
    label?: string;
} | string;

type ItineraryItem = {
    hari?: number | string;
    judul?: string;
    detail?: string;
};

type HotelDetail = {
    nama: string;
    bintang: number;
    jarak_ke_masjid: string | null;
    thumbnail_url: string | null;
} | null;

type LayananItem = {
    nama: string;
    deskripsi: string | null;
    included: boolean;
    harga_tambahan: number | null;
};

type PaketDetail = PublicPaketCardProps & {
    galeri: string[];
    deskripsi: string | null;
    harga_double: number | null;
    harga_triple: number | null;
    harga_quad: number | null;
    harga_single: number | null;
    dp_minimum: number | null;
    rute_penerbangan: string | null;
    kelas_penerbangan: string | null;
    fasilitas: FasilitasItem[];
    tidak_termasuk: string[];
    itinerary: ItineraryItem[];
    syarat_ketentuan: string[];
    hotel_mekkah_detail: HotelDetail;
    hotel_madinah_detail: HotelDetail;
    layanan_termasuk: LayananItem[];
};

type Keberangkatan = {
    id: string;
    kode: string;
    tanggal_berangkat: string | null;
    tanggal_pulang: string | null;
    kuota: number;
    terisi: number;
    status: string;
    pembimbing: { nama: string; foto_url: string | null } | null;
};

type Props = {
    paket: PaketDetail;
    keberangkatans: Keberangkatan[];
    related: PublicPaketCardProps[];
};

const JENIS_LABELS: Record<string, string> = {
    umroh: 'Umroh',
    haji_reguler: 'Haji Reguler',
    haji_plus: 'Haji Plus',
    haji_furoda: 'Haji Furoda',
};

const TABS = [
    { key: 'ringkasan', label: 'Ringkasan' },
    { key: 'fasilitas', label: 'Fasilitas' },
    { key: 'itinerary', label: 'Itinerary' },
    { key: 'hotel', label: 'Hotel' },
    { key: 'syarat', label: 'Syarat & Ketentuan' },
] as const;

type TabKey = (typeof TABS)[number]['key'];

function formatTanggal(iso: string | null): string {
    if (!iso) return '-';
    return new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    }).format(new Date(iso));
}

export default function PaketShow({ paket, keberangkatans, related }: Props) {
    const { siteSettings } = usePage<SharedData>().props;
    const wa = siteSettings?.wa_admin_number?.replace(/\D/g, '') ?? '';
    const companyName = siteSettings?.company_name?.trim() || 'Haramain Travel';

    const [activeTab, setActiveTab] = useState<TabKey>('ringkasan');
    const [activeImage, setActiveImage] = useState<string | null>(
        paket.thumbnail_url ?? paket.galeri[0] ?? null,
    );

    const images: string[] = [
        ...(paket.thumbnail_url ? [paket.thumbnail_url] : []),
        ...paket.galeri.filter((g) => g !== paket.thumbnail_url),
    ];

    const waMessage = encodeURIComponent(
        `Assalamualaikum, saya tertarik dengan paket *${paket.nama}* (${paket.kode}). Mohon info selengkapnya.`,
    );

    const jenisLabel = JENIS_LABELS[paket.jenis] ?? paket.jenis;
    const pageUrl = `${window.location.origin}/paket/${paket.slug}`;
    const hargaFormatted = paket.harga_mulai
        ? new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(paket.harga_mulai)
        : null;

    const productJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: paket.nama,
        description: paket.deskripsi_singkat || `Paket ${jenisLabel} ${paket.durasi_hari} hari dari ${companyName}`,
        url: pageUrl,
        ...(paket.thumbnail_url && { image: paket.thumbnail_url }),
        brand: { '@type': 'Organization', name: companyName },
        category: `Paket ${jenisLabel}`,
        ...(paket.harga_mulai && {
            offers: {
                '@type': 'Offer',
                priceCurrency: 'IDR',
                price: paket.harga_mulai,
                availability: 'https://schema.org/InStock',
                seller: { '@type': 'Organization', name: companyName },
            },
        }),
    };

    const breadcrumbJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Beranda', item: window.location.origin },
            { '@type': 'ListItem', position: 2, name: 'Paket', item: `${window.location.origin}/paket` },
            { '@type': 'ListItem', position: 3, name: paket.nama, item: pageUrl },
        ],
    };

    return (
        <>
            <SeoHead
                title={`${paket.nama} — Paket ${jenisLabel}`}
                description={paket.deskripsi_singkat || `Paket ${jenisLabel} ${paket.durasi_hari} hari${hargaFormatted ? ` mulai ${hargaFormatted}` : ''}. Hotel dekat Masjidil Haram, pembimbing bersertifikat, harga transparan. ${companyName}.`}
                url={pageUrl}
                image={paket.thumbnail_url}
                type="product"
                jsonLd={[productJsonLd, breadcrumbJsonLd]}
            />

            <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
                <Link
                    href="/paket"
                    className="inline-flex items-center gap-1.5 text-sm text-sandstone-600 hover:text-primary-700 dark:text-sandstone-400 dark:hover:text-primary-300"
                >
                    <ArrowLeft className="size-3.5" />
                    Kembali ke Paket
                </Link>

                <div className="mt-4 grid gap-8 lg:grid-cols-3">
                    {/* LEFT: Galeri + Tabs */}
                    <div className="lg:col-span-2">
                        <Gallery
                            images={images}
                            active={activeImage}
                            onSelect={setActiveImage}
                            alt={paket.nama}
                            label={
                                JENIS_LABELS[paket.jenis] ?? paket.jenis
                            }
                            promo={paket.label_promo}
                            featured={paket.is_featured}
                        />

                        <div className="mt-6 flex flex-wrap items-center gap-2">
                            <h1 className="text-2xl font-semibold sm:text-3xl">
                                {paket.nama}
                            </h1>
                            <span className="inline-flex items-center gap-1 rounded-full bg-primary-100 px-2.5 py-0.5 text-xs font-semibold text-primary-800 dark:bg-primary-900/40 dark:text-primary-300">
                                <Tag className="size-3" />
                                {paket.kode}
                            </span>
                        </div>
                        {paket.deskripsi_singkat && (
                            <p className="mt-2 text-sm text-sandstone-600 dark:text-sandstone-400">
                                {paket.deskripsi_singkat}
                            </p>
                        )}

                        <QuickInfoStrip paket={paket} />

                        {/* Tabs */}
                        <div className="mt-6 border-b border-sandstone-200 dark:border-sandstone-800">
                            <nav className="-mb-px flex gap-4 overflow-x-auto">
                                {TABS.map((t) => (
                                    <button
                                        key={t.key}
                                        type="button"
                                        onClick={() => setActiveTab(t.key)}
                                        className={cn(
                                            'whitespace-nowrap border-b-2 px-3 py-3 text-sm font-medium transition',
                                            activeTab === t.key
                                                ? 'border-primary-600 text-primary-700 dark:text-primary-300'
                                                : 'border-transparent text-sandstone-500 hover:text-sandstone-900 dark:hover:text-white',
                                        )}
                                    >
                                        {t.label}
                                    </button>
                                ))}
                            </nav>
                        </div>

                        <div className="mt-6">
                            {activeTab === 'ringkasan' && (
                                <RingkasanTab paket={paket} />
                            )}
                            {activeTab === 'fasilitas' && (
                                <FasilitasTab paket={paket} />
                            )}
                            {activeTab === 'itinerary' && (
                                <ItineraryTab paket={paket} />
                            )}
                            {activeTab === 'hotel' && (
                                <HotelTab paket={paket} />
                            )}
                            {activeTab === 'syarat' && (
                                <SyaratTab paket={paket} />
                            )}
                        </div>
                    </div>

                    {/* RIGHT: Sticky sidebar */}
                    <aside className="lg:sticky lg:top-24 lg:self-start">
                        <div className="rounded-2xl border border-sandstone-200 bg-white p-5 shadow-sm dark:border-sandstone-800 dark:bg-sandstone-900">
                            <p className="text-xs text-sandstone-500">
                                Harga mulai
                            </p>
                            {paket.harga_coret &&
                                paket.harga_coret > paket.harga_mulai && (
                                    <p className="text-sm text-sandstone-400 line-through">
                                        {formatRupiahCompact(paket.harga_coret)}
                                    </p>
                                )}
                            <p className="mt-0.5 text-3xl font-bold text-primary-700 dark:text-primary-300">
                                {formatRupiah(paket.harga_mulai)}
                            </p>
                            <p className="mt-1 text-xs text-sandstone-500">
                                per jamaah (kamar quad)
                            </p>

                            <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl border border-sandstone-100 p-3 text-xs dark:border-sandstone-800">
                                {paket.harga_double !== null && (
                                    <PriceRow
                                        label="Double"
                                        value={paket.harga_double}
                                    />
                                )}
                                {paket.harga_triple !== null && (
                                    <PriceRow
                                        label="Triple"
                                        value={paket.harga_triple}
                                    />
                                )}
                                {paket.harga_quad !== null && (
                                    <PriceRow
                                        label="Quad"
                                        value={paket.harga_quad}
                                    />
                                )}
                                {paket.harga_single !== null && (
                                    <PriceRow
                                        label="Single"
                                        value={paket.harga_single}
                                    />
                                )}
                            </div>

                            {paket.dp_minimum !== null && (
                                <p className="mt-3 text-xs text-sandstone-600 dark:text-sandstone-400">
                                    DP minimum{' '}
                                    <strong className="text-sandstone-900 dark:text-white">
                                        {formatRupiah(paket.dp_minimum)}
                                    </strong>
                                </p>
                            )}

                            {wa ? (
                                <a
                                    href={`https://wa.me/${wa}?text=${waMessage}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-500"
                                >
                                    <MessageCircle className="size-4" />
                                    Pesan via WhatsApp
                                </a>
                            ) : (
                                <p className="mt-4 rounded-md bg-amber-50 p-3 text-xs text-amber-800 dark:bg-amber-500/10 dark:text-amber-300">
                                    Nomor WhatsApp admin belum dikonfigurasi.
                                </p>
                            )}

                            <div className="mt-4 flex items-start gap-2 text-xs text-sandstone-500 dark:text-sandstone-400">
                                <ShieldCheck className="mt-0.5 size-3.5 text-emerald-500" />
                                Booking &amp; pembayaran diproses oleh admin
                                setelah konsultasi WhatsApp.
                            </div>
                        </div>

                        {keberangkatans.length > 0 && (
                            <div className="mt-5 rounded-2xl border border-sandstone-200 bg-white p-5 shadow-sm dark:border-sandstone-800 dark:bg-sandstone-900">
                                <h3 className="flex items-center gap-2 text-sm font-semibold">
                                    <CalendarDays className="size-4 text-primary-500" />
                                    Keberangkatan Terdekat
                                </h3>
                                <ul className="mt-3 space-y-2.5">
                                    {keberangkatans.map((k) => {
                                        const pct =
                                            k.kuota > 0
                                                ? Math.round(
                                                      (k.terisi / k.kuota) *
                                                          100,
                                                  )
                                                : 0;

                                        return (
                                            <li
                                                key={k.id}
                                                className="rounded-lg border border-sandstone-100 p-3 dark:border-sandstone-800"
                                            >
                                                <div className="flex items-start justify-between gap-2">
                                                    <div>
                                                        <p className="text-xs text-sandstone-500">
                                                            {k.kode}
                                                        </p>
                                                        <p className="text-sm font-semibold">
                                                            {formatTanggal(
                                                                k.tanggal_berangkat,
                                                            )}
                                                        </p>
                                                    </div>
                                                    <StatusBadge status={k.status} />
                                                </div>
                                                {k.pembimbing && (
                                                    <p className="mt-1.5 flex items-center gap-1 text-xs text-sandstone-600 dark:text-sandstone-400">
                                                        <GraduationCap className="size-3" />
                                                        {k.pembimbing.nama}
                                                    </p>
                                                )}
                                                <div className="mt-2">
                                                    <div className="flex items-center justify-between text-[11px] text-sandstone-500">
                                                        <span>
                                                            Kuota {k.terisi}/
                                                            {k.kuota}
                                                        </span>
                                                        <span>{pct}%</span>
                                                    </div>
                                                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-sandstone-100 dark:bg-sandstone-800">
                                                        <div
                                                            className="h-full bg-gradient-to-r from-primary-500 to-secondary-500"
                                                            style={{
                                                                width: `${pct}%`,
                                                            }}
                                                        />
                                                    </div>
                                                </div>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        )}
                    </aside>
                </div>

                {/* Related packages */}
                {related.length > 0 && (
                    <section className="mt-16">
                        <div className="flex items-end justify-between">
                            <h2 className="text-xl font-semibold sm:text-2xl">
                                Paket Serupa
                            </h2>
                            <Link
                                href="/paket"
                                className="text-sm font-semibold text-primary-700 hover:text-primary-900 dark:text-primary-300"
                            >
                                Lihat semua →
                            </Link>
                        </div>
                        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {related.map((p) => (
                                <PublicPaketCard key={p.id} paket={p} />
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </>
    );
}

PaketShow.layout = (page: React.ReactNode) => (
    <PublicLayout>{page}</PublicLayout>
);

/* ============= COMPONENTS ============= */

function Gallery({
    images,
    active,
    onSelect,
    alt,
    label,
    promo,
    featured,
}: {
    images: string[];
    active: string | null;
    onSelect: (url: string) => void;
    alt: string;
    label: string;
    promo: string | null;
    featured: boolean;
}) {
    return (
        <div>
            <div className="relative aspect-video overflow-hidden rounded-2xl bg-sandstone-100 dark:bg-sandstone-800">
                {active ? (
                    <img
                        src={active}
                        alt={alt}
                        className="size-full object-cover"
                    />
                ) : (
                    <div className="flex size-full items-center justify-center bg-gradient-to-br from-primary-600 to-secondary-700 text-white">
                        <Building2 className="size-12 opacity-60" />
                    </div>
                )}
                <div className="absolute top-3 left-3 flex gap-1.5">
                    <span className="inline-flex items-center rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-primary-800 shadow-sm">
                        {label}
                    </span>
                    {promo && (
                        <span className="inline-flex items-center rounded-full bg-rose-600 px-3 py-1 text-xs font-semibold text-white shadow-sm">
                            {promo}
                        </span>
                    )}
                </div>
                {featured && (
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-amber-400 px-3 py-1 text-xs font-semibold text-amber-950 shadow-sm">
                        <Star className="size-3 fill-current" />
                        Unggulan
                    </span>
                )}
            </div>
            {images.length > 1 && (
                <div className="mt-3 flex gap-2 overflow-x-auto">
                    {images.map((img) => (
                        <button
                            key={img}
                            type="button"
                            onClick={() => onSelect(img)}
                            className={cn(
                                'relative h-16 w-24 shrink-0 overflow-hidden rounded-md border-2 transition',
                                active === img
                                    ? 'border-primary-600'
                                    : 'border-transparent opacity-70 hover:opacity-100',
                            )}
                        >
                            <img
                                src={img}
                                alt=""
                                className="size-full object-cover"
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

function QuickInfoStrip({ paket }: { paket: PaketDetail }) {
    const items = [
        {
            icon: CalendarDays,
            label: 'Durasi',
            value: `${paket.durasi_hari} hari`,
        },
        paket.maskapai && {
            icon: Plane,
            label: 'Maskapai',
            value: paket.maskapai,
        },
        paket.rute_penerbangan && {
            icon: MapPin,
            label: 'Rute',
            value: paket.rute_penerbangan,
        },
        paket.kategori && {
            icon: Star,
            label: 'Kategori',
            value: paket.kategori.toUpperCase(),
        },
    ].filter(Boolean) as { icon: typeof CalendarDays; label: string; value: string }[];

    return (
        <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-sandstone-200 bg-marble-50/50 p-3 text-xs sm:grid-cols-4 dark:border-sandstone-800 dark:bg-sandstone-800/30">
            {items.map((it) => (
                <div key={it.label} className="flex items-start gap-2">
                    <it.icon className="mt-0.5 size-4 text-primary-500" />
                    <div>
                        <p className="text-[10px] uppercase tracking-wide text-sandstone-500">
                            {it.label}
                        </p>
                        <p className="font-semibold">{it.value}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}

function RingkasanTab({ paket }: { paket: PaketDetail }) {
    return (
        <div className="prose prose-sm max-w-none dark:prose-invert">
            {paket.deskripsi ? (
                <p className="leading-relaxed">{paket.deskripsi}</p>
            ) : (
                <p className="text-sandstone-500">
                    Deskripsi paket akan segera diperbarui. Silakan hubungi
                    admin untuk detail lebih lanjut.
                </p>
            )}
        </div>
    );
}

function FasilitasTab({ paket }: { paket: PaketDetail }) {
    const fasilitasList = paket.fasilitas.map((f) =>
        typeof f === 'string' ? f : f.label ?? '',
    ).filter(Boolean);

    return (
        <div className="grid gap-6 sm:grid-cols-2">
            <div>
                <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold">
                    <CheckCircle2 className="size-4 text-emerald-500" />
                    Termasuk dalam Paket
                </h3>
                <ul className="space-y-2 text-sm">
                    {fasilitasList.length === 0 && (
                        <li className="text-sandstone-500">Belum ada data.</li>
                    )}
                    {fasilitasList.map((f, i) => (
                        <li
                            key={i}
                            className="flex items-start gap-2 rounded-lg bg-emerald-50 p-2.5 dark:bg-emerald-500/10"
                        >
                            <Check className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                            <span>{f}</span>
                        </li>
                    ))}
                    {paket.layanan_termasuk
                        .filter((l) => l.included)
                        .map((l, i) => (
                            <li
                                key={`l-${i}`}
                                className="flex items-start gap-2 rounded-lg bg-emerald-50 p-2.5 dark:bg-emerald-500/10"
                            >
                                <Check className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                                <span>{l.nama}</span>
                            </li>
                        ))}
                </ul>
            </div>
            <div>
                <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold">
                    <X className="size-4 text-rose-500" />
                    Tidak Termasuk
                </h3>
                <ul className="space-y-2 text-sm">
                    {paket.tidak_termasuk.length === 0 && (
                        <li className="text-sandstone-500">Belum ada data.</li>
                    )}
                    {paket.tidak_termasuk.map((f, i) => (
                        <li
                            key={i}
                            className="flex items-start gap-2 rounded-lg bg-rose-50 p-2.5 dark:bg-rose-500/10"
                        >
                            <X className="mt-0.5 size-4 shrink-0 text-rose-600 dark:text-rose-400" />
                            <span>{f}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

function ItineraryTab({ paket }: { paket: PaketDetail }) {
    if (paket.itinerary.length === 0) {
        return (
            <p className="text-sm text-sandstone-500">
                Itinerary akan segera diperbarui.
            </p>
        );
    }

    return (
        <ol className="relative ml-3 space-y-6 border-l-2 border-primary-200 pl-6 dark:border-primary-800">
            {paket.itinerary.map((item, i) => (
                <li key={i} className="relative">
                    <span className="absolute -left-[34px] flex size-7 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 text-xs font-bold text-white shadow ring-4 ring-white dark:ring-sandstone-900">
                        {item.hari ?? i + 1}
                    </span>
                    <div>
                        <h4 className="text-sm font-semibold">
                            {item.judul ?? `Hari ke-${item.hari ?? i + 1}`}
                        </h4>
                        {item.detail && (
                            <p className="mt-1 text-sm text-sandstone-600 dark:text-sandstone-400">
                                {item.detail}
                            </p>
                        )}
                    </div>
                </li>
            ))}
        </ol>
    );
}

function HotelTab({ paket }: { paket: PaketDetail }) {
    const hotels = [
        { label: 'Hotel Mekkah', data: paket.hotel_mekkah_detail },
        { label: 'Hotel Madinah', data: paket.hotel_madinah_detail },
    ].filter((h) => h.data) as { label: string; data: HotelDetail }[];

    if (hotels.length === 0) {
        return (
            <p className="text-sm text-sandstone-500">
                Informasi hotel akan segera diperbarui.
            </p>
        );
    }

    return (
        <div className="grid gap-4 sm:grid-cols-2">
            {hotels.map((h) => h.data && (
                <div
                    key={h.label}
                    className="overflow-hidden rounded-xl border border-sandstone-200 bg-white dark:border-sandstone-800 dark:bg-sandstone-900"
                >
                    <div className="aspect-video overflow-hidden bg-sandstone-100 dark:bg-sandstone-800">
                        {h.data.thumbnail_url ? (
                            <img
                                src={h.data.thumbnail_url}
                                alt={h.data.nama}
                                className="size-full object-cover"
                                loading="lazy"
                            />
                        ) : (
                            <div className="flex size-full items-center justify-center bg-gradient-to-br from-primary-500 to-secondary-600 text-white">
                                <Building2 className="size-10" />
                            </div>
                        )}
                    </div>
                    <div className="p-4">
                        <p className="text-xs font-semibold tracking-widest text-primary-600 uppercase dark:text-primary-400">
                            {h.label}
                        </p>
                        <h4 className="mt-0.5 text-base font-semibold">
                            {h.data.nama}
                        </h4>
                        <div className="mt-1 flex items-center gap-1 text-amber-500">
                            {Array.from({ length: h.data.bintang }).map(
                                (_, i) => (
                                    <Star
                                        key={i}
                                        className="size-3.5 fill-current"
                                    />
                                ),
                            )}
                        </div>
                        {h.data.jarak_ke_masjid && (
                            <p className="mt-2 flex items-center gap-1 text-xs text-sandstone-500 dark:text-sandstone-400">
                                <MapPin className="size-3" />
                                {h.data.jarak_ke_masjid} ke masjid
                            </p>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
}

function SyaratTab({ paket }: { paket: PaketDetail }) {
    if (paket.syarat_ketentuan.length === 0) {
        return (
            <p className="text-sm text-sandstone-500">
                Syarat &amp; ketentuan akan segera diperbarui.
            </p>
        );
    }

    return (
        <ul className="space-y-2.5">
            {paket.syarat_ketentuan.map((s, i) => (
                <li
                    key={i}
                    className="flex items-start gap-3 rounded-lg border border-sandstone-200 p-3 text-sm dark:border-sandstone-800"
                >
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary-100 text-xs font-semibold text-primary-700 dark:bg-primary-900/40 dark:text-primary-300">
                        {i + 1}
                    </span>
                    <span>{s}</span>
                </li>
            ))}
        </ul>
    );
}

function PriceRow({ label, value }: { label: string; value: number }) {
    return (
        <div>
            <p className="text-[10px] uppercase tracking-wide text-sandstone-500">
                {label}
            </p>
            <p className="text-sm font-semibold">{formatRupiahCompact(value)}</p>
        </div>
    );
}

function StatusBadge({ status }: { status: string }) {
    const map: Record<string, { label: string; tone: string }> = {
        open: {
            label: 'Terbuka',
            tone: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300',
        },
        draft: {
            label: 'Persiapan',
            tone: 'bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300',
        },
        closed: {
            label: 'Penuh',
            tone: 'bg-rose-100 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300',
        },
    };
    const s = map[status] ?? {
        label: status,
        tone: 'bg-sandstone-100 text-sandstone-700 dark:bg-sandstone-800 dark:text-sandstone-300',
    };

    return (
        <span
            className={cn(
                'inline-flex shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold',
                s.tone,
            )}
        >
            {s.label}
        </span>
    );
}

// Make unused imports explicit for lint (they belong to potential future use)
void ListChecks;
void ClipboardList;

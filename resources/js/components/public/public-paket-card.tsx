import { formatRupiah, formatRupiahCompact } from '@/lib/currency';
import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    Building2,
    CalendarDays,
    Package as PackageIcon,
    Plane,
    Star,
} from 'lucide-react';

export type PublicPaketCardProps = {
    id: string;
    slug: string;
    kode: string;
    nama: string;
    jenis: string;
    kategori: string | null;
    deskripsi_singkat: string | null;
    durasi_hari: number;
    harga_mulai: number;
    harga_coret: number | null;
    label_promo: string | null;
    maskapai: string | null;
    thumbnail_url: string | null;
    is_featured: boolean;
    hotel_mekkah: { nama: string; bintang: number } | null;
    hotel_madinah: { nama: string; bintang: number } | null;
};

const JENIS_LABELS: Record<string, string> = {
    umroh: 'Umroh',
    haji_reguler: 'Haji Reguler',
    haji_plus: 'Haji Plus',
    haji_furoda: 'Haji Furoda',
};

export default function PublicPaketCard({
    paket,
}: {
    paket: PublicPaketCardProps;
}) {
    const jenisLabel = JENIS_LABELS[paket.jenis] ?? paket.jenis;
    const href = `/paket/${paket.slug}`;

    return (
        <Link
            href={href}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-sandstone-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-sandstone-800 dark:bg-sandstone-900"
        >
            <div className="relative aspect-[4/3] overflow-hidden bg-sandstone-100 dark:bg-sandstone-800">
                {paket.thumbnail_url ? (
                    <img
                        src={paket.thumbnail_url}
                        alt={paket.nama}
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                    />
                ) : (
                    <div className="flex size-full items-center justify-center bg-gradient-to-br from-primary-600 to-secondary-700 text-white">
                        <PackageIcon className="size-12 opacity-60" />
                    </div>
                )}
                <div className="absolute top-3 left-3 flex gap-1.5">
                    <span className="inline-flex items-center rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-primary-800 shadow-sm">
                        {jenisLabel}
                    </span>
                    {paket.label_promo && (
                        <span className="inline-flex items-center rounded-full bg-rose-600 px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm">
                            {paket.label_promo}
                        </span>
                    )}
                </div>
                {paket.is_featured && (
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-1 text-[11px] font-semibold text-amber-950 shadow-sm">
                        <Star className="size-3 fill-current" />
                        Unggulan
                    </span>
                )}
            </div>

            <div className="flex flex-1 flex-col p-5">
                <h3 className="line-clamp-2 text-lg font-semibold">
                    {paket.nama}
                </h3>
                {paket.deskripsi_singkat && (
                    <p className="mt-1.5 line-clamp-2 text-sm text-sandstone-600 dark:text-sandstone-400">
                        {paket.deskripsi_singkat}
                    </p>
                )}

                <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-sandstone-700 dark:text-sandstone-300">
                    <div className="flex items-center gap-1.5">
                        <CalendarDays className="size-3.5 text-primary-500" />
                        {paket.durasi_hari} hari
                    </div>
                    {paket.maskapai && (
                        <div className="flex items-center gap-1.5">
                            <Plane className="size-3.5 text-primary-500" />
                            <span className="truncate">{paket.maskapai}</span>
                        </div>
                    )}
                    {paket.hotel_mekkah && (
                        <div className="flex items-center gap-1.5">
                            <Building2 className="size-3.5 text-primary-500" />
                            <span className="truncate">
                                {paket.hotel_mekkah.nama}
                            </span>
                        </div>
                    )}
                    {paket.hotel_madinah && (
                        <div className="flex items-center gap-1.5">
                            <Building2 className="size-3.5 text-primary-500" />
                            <span className="truncate">
                                {paket.hotel_madinah.nama}
                            </span>
                        </div>
                    )}
                </div>

                <div className="mt-5 flex items-end justify-between gap-2 border-t border-sandstone-100 pt-4 dark:border-sandstone-800">
                    <div>
                        <p className="text-[11px] text-sandstone-500">
                            Mulai dari
                        </p>
                        {paket.harga_coret &&
                            paket.harga_coret > paket.harga_mulai && (
                                <p className="text-xs text-sandstone-400 line-through">
                                    {formatRupiahCompact(paket.harga_coret)}
                                </p>
                            )}
                        <p className="text-lg font-bold text-primary-700 dark:text-primary-300">
                            {formatRupiah(paket.harga_mulai)}
                        </p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-primary-600 px-3 py-2 text-xs font-semibold text-white transition group-hover:bg-primary-700">
                        Detail
                        <ArrowRight className="size-3.5" />
                    </span>
                </div>
            </div>
        </Link>
    );
}

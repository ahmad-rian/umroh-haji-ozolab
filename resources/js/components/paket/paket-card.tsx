import { Link } from '@inertiajs/react';
import { Calendar, ImageOff, Plane, Users } from 'lucide-react';
import { CurrencyDisplay } from '@/components/currency-display';
import { StatusBadge } from '@/components/status-badge';
import * as PaketRoutes from '@/routes/paket';
import {  PAKET_JENIS_LABELS, PAKET_KATEGORI_LABELS } from '@/types';
import type {Paket} from '@/types';

export function PaketCard({ paket }: { paket: Paket }) {
    const sisaKuota = paket.kuota_total - paket.kuota_terisi;

    return (
        <Link
            href={PaketRoutes.show(paket.slug).url}
            className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition hover:border-primary-300 hover:shadow-md"
        >
            <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                {paket.thumbnail ? (
                    <img
                        src={`/storage/${paket.thumbnail}`}
                        alt={paket.nama_paket}
                        className="h-full w-full object-cover transition group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center text-muted-foreground">
                        <ImageOff className="size-8" />
                    </div>
                )}
                <div className="absolute top-2 left-2 flex flex-col gap-1">
                    <span className="rounded-md bg-primary-600 px-2 py-0.5 text-xs font-medium text-white">
                        {PAKET_JENIS_LABELS[paket.jenis]}
                    </span>
                    {paket.label_promo && (
                        <span className="rounded-md bg-marble-500 px-2 py-0.5 text-xs font-semibold text-marble-900">
                            {paket.label_promo}
                        </span>
                    )}
                </div>
                {paket.is_featured && (
                    <span className="absolute top-2 right-2 rounded-full bg-secondary-500 px-2 py-0.5 text-xs font-semibold text-white">
                        ★ Featured
                    </span>
                )}
            </div>
            <div className="flex flex-1 flex-col gap-2 p-4">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="capitalize">
                        {PAKET_KATEGORI_LABELS[paket.kategori]}
                    </span>
                    <span>·</span>
                    <span className="font-mono">{paket.kode_paket}</span>
                </div>
                <h3 className="line-clamp-2 font-semibold">{paket.nama_paket}</h3>
                <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                        <Calendar className="size-3" />
                        {paket.durasi_hari} hari
                    </span>
                    {paket.maskapai && (
                        <span className="flex items-center gap-1">
                            <Plane className="size-3" />
                            {paket.maskapai}
                        </span>
                    )}
                    <span className="flex items-center gap-1">
                        <Users className="size-3" />
                        Sisa {sisaKuota}/{paket.kuota_total}
                    </span>
                </div>

                <div className="mt-auto pt-3">
                    {paket.harga_coret && (
                        <p className="text-xs text-muted-foreground line-through">
                            <CurrencyDisplay amount={Number(paket.harga_coret)} />
                        </p>
                    )}
                    <p className="text-xs text-muted-foreground">
                        Mulai{' '}
                        <span className="text-base font-bold text-primary-700 dark:text-primary-300">
                            <CurrencyDisplay
                                amount={Number(paket.harga_quad)}
                            />
                        </span>{' '}
                        / quad
                    </p>
                </div>

                {!paket.is_active && (
                    <StatusBadge tone="neutral" className="self-start">
                        Tidak Aktif
                    </StatusBadge>
                )}
            </div>
        </Link>
    );
}

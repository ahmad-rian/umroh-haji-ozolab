import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft, MessageCircle, Pencil, Trash2 } from 'lucide-react';
import { CurrencyDisplay } from '@/components/currency-display';
import { StatusBadge } from '@/components/status-badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { formatDateShort } from '@/lib/timezone';
import * as PendaftaranRoutes from '@/routes/pendaftaran';
import {
    PENDAFTARAN_STATUS_LABELS,
    PENDAFTARAN_STATUS_TONES,
    TIPE_KAMAR_LABELS,
} from '@/types';
import type { Pendaftaran, TipeKamar } from '@/types';

type Props = {
    pendaftaran: Pendaftaran;
    whatsappLink: string | null;
};

export default function PendaftaranShow({
    pendaftaran,
    whatsappLink,
}: Props) {
    const handleDelete = () => {
        if (
            !confirm(
                `Arsipkan pendaftaran "${pendaftaran.nomor_pendaftaran}"?`,
            )
        ) {
            return;
        }

        router.delete(PendaftaranRoutes.destroy(pendaftaran.slug).url);
    };

    return (
        <>
            <Head title={pendaftaran.nomor_pendaftaran} />

            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <Button asChild variant="ghost" size="sm">
                            <Link href={PendaftaranRoutes.index().url}>
                                <ArrowLeft className="size-4" />
                                Kembali
                            </Link>
                        </Button>
                        <div className="mt-2 flex flex-wrap items-center gap-3">
                            <h1 className="text-xl font-semibold sm:text-2xl">
                                {pendaftaran.nomor_pendaftaran}
                            </h1>
                            <StatusBadge
                                tone={
                                    PENDAFTARAN_STATUS_TONES[
                                        pendaftaran.status
                                    ]
                                }
                            >
                                {
                                    PENDAFTARAN_STATUS_LABELS[
                                        pendaftaran.status
                                    ]
                                }
                            </StatusBadge>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">
                            {pendaftaran.jamaah?.nama_lengkap} (
                            {pendaftaran.jamaah?.kode_jamaah})
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {whatsappLink && (
                            <Button
                                asChild
                                className="bg-green-600 text-white hover:bg-green-700"
                            >
                                <a
                                    href={whatsappLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <MessageCircle className="size-4" />
                                    Hubungi via WhatsApp
                                </a>
                            </Button>
                        )}
                        <Button asChild variant="outline">
                            <Link
                                href={
                                    PendaftaranRoutes.edit(pendaftaran.slug).url
                                }
                            >
                                <Pencil className="size-4" />
                                Edit
                            </Link>
                        </Button>
                        <Button
                            variant="ghost"
                            onClick={handleDelete}
                            className="text-destructive hover:text-destructive"
                        >
                            <Trash2 className="size-4" />
                            Arsipkan
                        </Button>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Informasi Paket</CardTitle>
                        </CardHeader>
                        <CardContent className="grid grid-cols-2 gap-4 text-sm">
                            <Info
                                label="Paket"
                                value={pendaftaran.paket?.nama_paket}
                            />
                            <Info
                                label="Jenis"
                                value={pendaftaran.paket?.jenis}
                            />
                            <Info
                                label="Tipe Kamar"
                                value={
                                    TIPE_KAMAR_LABELS[
                                        pendaftaran.tipe_kamar as TipeKamar
                                    ]
                                }
                            />
                            <Info
                                label="Keberangkatan"
                                value={
                                    pendaftaran.keberangkatan
                                        ? `${pendaftaran.keberangkatan.nama_grup} (${pendaftaran.keberangkatan.kode_keberangkatan})`
                                        : null
                                }
                            />
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Ringkasan Keuangan</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3 text-sm">
                            <div className="flex items-center justify-between">
                                <span className="text-muted-foreground">
                                    Harga Paket
                                </span>
                                <CurrencyDisplay
                                    amount={Number(pendaftaran.harga_paket)}
                                />
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-muted-foreground">
                                    Harga Layanan
                                </span>
                                <CurrencyDisplay
                                    amount={Number(pendaftaran.harga_layanan)}
                                />
                            </div>
                            {Number(pendaftaran.diskon) > 0 && (
                                <div className="flex items-center justify-between">
                                    <span className="text-muted-foreground">
                                        Diskon
                                    </span>
                                    <CurrencyDisplay
                                        amount={Number(pendaftaran.diskon)}
                                        className="text-red-600 dark:text-red-400"
                                    />
                                </div>
                            )}
                            <hr className="border-border" />
                            <div className="flex items-center justify-between font-semibold">
                                <span>Total Harga</span>
                                <CurrencyDisplay
                                    amount={Number(pendaftaran.total_harga)}
                                />
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-muted-foreground">
                                    Terbayar
                                </span>
                                <CurrencyDisplay
                                    amount={Number(pendaftaran.total_terbayar)}
                                    className="text-primary-600"
                                />
                            </div>
                            <div className="flex items-center justify-between font-semibold">
                                <span>Sisa Tagihan</span>
                                <CurrencyDisplay
                                    amount={Number(pendaftaran.sisa_tagihan)}
                                    className={
                                        Number(pendaftaran.sisa_tagihan) > 0
                                            ? 'text-red-600 dark:text-red-400'
                                            : 'text-primary-600'
                                    }
                                />
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {pendaftaran.layanan && pendaftaran.layanan.length > 0 && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Layanan Tambahan</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead className="bg-muted/50 text-xs text-muted-foreground">
                                        <tr>
                                            <th className="px-4 py-2 text-left">
                                                Layanan
                                            </th>
                                            <th className="px-4 py-2 text-right">
                                                Harga
                                            </th>
                                            <th className="px-4 py-2 text-center">
                                                Qty
                                            </th>
                                            <th className="px-4 py-2 text-right">
                                                Subtotal
                                            </th>
                                            <th className="px-4 py-2 text-left">
                                                Catatan
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {pendaftaran.layanan.map((l) => (
                                            <tr
                                                key={l.id}
                                                className="border-t border-border/60"
                                            >
                                                <td className="px-4 py-2">
                                                    {l.nama}
                                                </td>
                                                <td className="px-4 py-2 text-right">
                                                    <CurrencyDisplay
                                                        amount={Number(
                                                            l.pivot.harga,
                                                        )}
                                                    />
                                                </td>
                                                <td className="px-4 py-2 text-center">
                                                    {l.pivot.qty}
                                                </td>
                                                <td className="px-4 py-2 text-right">
                                                    <CurrencyDisplay
                                                        amount={
                                                            Number(
                                                                l.pivot.harga,
                                                            ) * l.pivot.qty
                                                        }
                                                    />
                                                </td>
                                                <td className="px-4 py-2 text-xs text-muted-foreground">
                                                    {l.pivot.catatan || '-'}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </CardContent>
                    </Card>
                )}

                {pendaftaran.pembayaran &&
                    pendaftaran.pembayaran.length > 0 && (
                        <Card>
                            <CardHeader>
                                <CardTitle>Riwayat Pembayaran</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead className="bg-muted/50 text-xs text-muted-foreground">
                                            <tr>
                                                <th className="px-4 py-2 text-left">
                                                    Kode
                                                </th>
                                                <th className="px-4 py-2 text-left">
                                                    Tanggal
                                                </th>
                                                <th className="px-4 py-2 text-left">
                                                    Tipe
                                                </th>
                                                <th className="px-4 py-2 text-right">
                                                    Jumlah
                                                </th>
                                                <th className="px-4 py-2 text-left">
                                                    Status
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {pendaftaran.pembayaran.map(
                                                (pb) => (
                                                    <tr
                                                        key={pb.id}
                                                        className="border-t border-border/60"
                                                    >
                                                        <td className="px-4 py-2 font-mono text-xs">
                                                            {
                                                                pb.kode_pembayaran
                                                            }
                                                        </td>
                                                        <td className="px-4 py-2 text-xs">
                                                            {formatDateShort(
                                                                pb.tanggal_bayar,
                                                            )}
                                                        </td>
                                                        <td className="px-4 py-2 text-xs capitalize">
                                                            {pb.tipe}
                                                        </td>
                                                        <td className="px-4 py-2 text-right">
                                                            <CurrencyDisplay
                                                                amount={Number(
                                                                    pb.jumlah,
                                                                )}
                                                            />
                                                        </td>
                                                        <td className="px-4 py-2">
                                                            <StatusBadge
                                                                tone={
                                                                    pb.status ===
                                                                    'verified'
                                                                        ? 'success'
                                                                        : pb.status ===
                                                                            'rejected'
                                                                          ? 'danger'
                                                                          : 'neutral'
                                                                }
                                                            >
                                                                {pb.status}
                                                            </StatusBadge>
                                                        </td>
                                                    </tr>
                                                ),
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                {pendaftaran.catatan && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Catatan</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm whitespace-pre-line">
                                {pendaftaran.catatan}
                            </p>
                        </CardContent>
                    </Card>
                )}
            </div>
        </>
    );
}

function Info({
    label,
    value,
}: {
    label: string;
    value: string | null | undefined;
}) {
    return (
        <div>
            <p className="text-xs font-medium text-muted-foreground">
                {label}
            </p>
            <p className="mt-0.5 text-sm">
                {value || (
                    <span className="text-muted-foreground">-</span>
                )}
            </p>
        </div>
    );
}

PendaftaranShow.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Pendaftaran', href: '/admin/pendaftaran' },
        { title: 'Detail', href: '#' },
    ],
};

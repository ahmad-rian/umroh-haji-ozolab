import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft, CheckCircle, MessageCircle, Pencil, Trash2, XCircle } from 'lucide-react';
import { useState } from 'react';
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
import * as PembayaranRoutes from '@/routes/pembayaran';
import {
    PEMBAYARAN_METODE_LABELS,
    PEMBAYARAN_STATUS_LABELS,
    PEMBAYARAN_STATUS_TONES,
    PEMBAYARAN_TIPE_LABELS,
} from '@/types';
import type { Pembayaran } from '@/types';

type Props = {
    pembayaran: Pembayaran;
    whatsappLink: string | null;
};

export default function PembayaranShow({ pembayaran, whatsappLink }: Props) {
    const [showRejectForm, setShowRejectForm] = useState(false);
    const [alasanReject, setAlasanReject] = useState('');

    const handleDelete = () => {
        if (!confirm(`Arsipkan pembayaran "${pembayaran.kode_pembayaran}"?`)) {
            return;
        }
        router.delete(PembayaranRoutes.destroy(pembayaran.kode_pembayaran).url);
    };

    const handleVerify = () => {
        if (!confirm('Verifikasi pembayaran ini?')) {
            return;
        }
        router.post(`/admin/pembayaran/${pembayaran.kode_pembayaran}/verify`);
    };

    const handleReject = () => {
        if (!alasanReject.trim()) {
            return;
        }
        router.post(`/admin/pembayaran/${pembayaran.kode_pembayaran}/reject`, {
            alasan_reject: alasanReject,
        });
    };

    return (
        <>
            <Head title={pembayaran.kode_pembayaran} />

            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <Button asChild variant="ghost" size="sm">
                            <Link href={PembayaranRoutes.index().url}>
                                <ArrowLeft className="size-4" />
                                Kembali
                            </Link>
                        </Button>
                        <div className="mt-2 flex flex-wrap items-center gap-3">
                            <h1 className="text-xl font-semibold sm:text-2xl">
                                {pembayaran.kode_pembayaran}
                            </h1>
                            <StatusBadge tone={PEMBAYARAN_STATUS_TONES[pembayaran.status]}>
                                {PEMBAYARAN_STATUS_LABELS[pembayaran.status]}
                            </StatusBadge>
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {pembayaran.status === 'pending' && (
                            <>
                                <Button
                                    onClick={handleVerify}
                                    className="bg-primary-600 text-white hover:bg-primary-700"
                                >
                                    <CheckCircle className="size-4" />
                                    Verifikasi
                                </Button>
                                <Button
                                    variant="ghost"
                                    onClick={() => setShowRejectForm(!showRejectForm)}
                                    className="text-destructive hover:text-destructive"
                                >
                                    <XCircle className="size-4" />
                                    Tolak
                                </Button>
                            </>
                        )}
                        {pembayaran.status === 'verified' && whatsappLink && (
                            <Button asChild variant="outline">
                                <a
                                    href={whatsappLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <MessageCircle className="size-4" />
                                    Kirim Konfirmasi WA
                                </a>
                            </Button>
                        )}
                        <Button asChild variant="outline">
                            <Link href={PembayaranRoutes.edit(pembayaran.kode_pembayaran).url}>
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

                {showRejectForm && pembayaran.status === 'pending' && (
                    <Card className="border-destructive">
                        <CardHeader>
                            <CardTitle className="text-destructive">Tolak Pembayaran</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col gap-3">
                            <textarea
                                rows={3}
                                className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm"
                                placeholder="Alasan penolakan..."
                                value={alasanReject}
                                onChange={(e) => setAlasanReject(e.target.value)}
                            />
                            <div className="flex gap-2">
                                <Button
                                    onClick={handleReject}
                                    disabled={!alasanReject.trim()}
                                    variant="destructive"
                                    size="sm"
                                >
                                    Konfirmasi Tolak
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => {
                                        setShowRejectForm(false);
                                        setAlasanReject('');
                                    }}
                                >
                                    Batal
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                )}

                {pembayaran.status === 'rejected' && pembayaran.alasan_reject && (
                    <Card className="border-destructive">
                        <CardHeader>
                            <CardTitle className="text-destructive">Alasan Penolakan</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm whitespace-pre-line">{pembayaran.alasan_reject}</p>
                        </CardContent>
                    </Card>
                )}

                <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Informasi Pendaftaran</CardTitle>
                        </CardHeader>
                        <CardContent className="grid grid-cols-2 gap-4 text-sm">
                            <Info
                                label="Nomor Pendaftaran"
                                value={pembayaran.pendaftaran?.nomor_pendaftaran}
                            />
                            <Info
                                label="Jamaah"
                                value={pembayaran.pendaftaran?.jamaah?.nama_lengkap}
                            />
                            <Info
                                label="Paket"
                                value={pembayaran.pendaftaran?.paket?.nama_paket}
                            />
                            <Info
                                label="Sisa Tagihan"
                                value={null}
                            >
                                <CurrencyDisplay
                                    amount={Number(pembayaran.pendaftaran?.sisa_tagihan ?? 0)}
                                />
                            </Info>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Detail Pembayaran</CardTitle>
                        </CardHeader>
                        <CardContent className="grid grid-cols-2 gap-4 text-sm">
                            <Info label="Jumlah" value={null}>
                                <CurrencyDisplay
                                    amount={Number(pembayaran.jumlah)}
                                    className="font-semibold"
                                />
                            </Info>
                            <Info
                                label="Tipe"
                                value={PEMBAYARAN_TIPE_LABELS[pembayaran.tipe]}
                            />
                            <Info
                                label="Metode"
                                value={PEMBAYARAN_METODE_LABELS[pembayaran.metode]}
                            />
                            <Info
                                label="Rekening Pengirim"
                                value={pembayaran.rekening_pengirim}
                            />
                            <Info
                                label="Tanggal Bayar"
                                value={formatDateShort(pembayaran.tanggal_bayar)}
                            />
                            {pembayaran.verifier && (
                                <Info
                                    label="Diverifikasi oleh"
                                    value={`${pembayaran.verifier.name} (${formatDateShort(pembayaran.verified_at!)})`}
                                />
                            )}
                        </CardContent>
                    </Card>
                </div>

                {pembayaran.bukti_bayar && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Bukti Pembayaran</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <a
                                href={`/storage/${pembayaran.bukti_bayar}`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <img
                                    src={`/storage/${pembayaran.bukti_bayar}`}
                                    alt="Bukti pembayaran"
                                    className="max-h-96 rounded-lg border border-border object-contain"
                                />
                            </a>
                        </CardContent>
                    </Card>
                )}

                {pembayaran.keterangan && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Keterangan</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm whitespace-pre-line">
                                {pembayaran.keterangan}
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
    full,
    children,
}: {
    label: string;
    value: string | null | undefined;
    full?: boolean;
    children?: React.ReactNode;
}) {
    return (
        <div className={full ? 'col-span-2' : ''}>
            <p className="text-xs font-medium text-muted-foreground">
                {label}
            </p>
            {children ?? (
                <p className="mt-0.5 text-sm">
                    {value || (
                        <span className="text-muted-foreground">-</span>
                    )}
                </p>
            )}
        </div>
    );
}

PembayaranShow.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Pembayaran', href: '/admin/pembayaran' },
        { title: 'Detail', href: '#' },
    ],
};

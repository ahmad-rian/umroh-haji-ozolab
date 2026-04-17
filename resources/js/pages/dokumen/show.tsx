import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft, CheckCircle, FileText, MessageCircle, Pencil, Trash2, XCircle } from 'lucide-react';
import { useState } from 'react';
import { StatusBadge } from '@/components/status-badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { formatDateShort } from '@/lib/timezone';
import * as DokumenRoutes from '@/routes/dokumen';
import {
    DOKUMEN_TIPE_LABELS,
    DOKUMEN_STATUS_LABELS,
    DOKUMEN_STATUS_TONES,
} from '@/types';
import type { DokumenJamaah } from '@/types';

type Props = {
    dokumen: DokumenJamaah;
    whatsappLink: string | null;
};

function isImageFile(path: string): boolean {
    return /\.(jpg|jpeg|png|gif|webp)$/i.test(path);
}

function isExpiringSoon(tanggal: string | null): boolean {
    if (!tanggal) {
        return false;
    }
    const expiry = new Date(tanggal);
    const sevenMonths = new Date();
    sevenMonths.setMonth(sevenMonths.getMonth() + 7);
    return expiry < sevenMonths;
}

export default function DokumenShow({ dokumen, whatsappLink }: Props) {
    const [showRejectForm, setShowRejectForm] = useState(false);
    const [catatan, setCatatan] = useState('');

    const handleDelete = () => {
        if (!confirm(`Arsipkan dokumen ${DOKUMEN_TIPE_LABELS[dokumen.tipe_dokumen]}?`)) {
            return;
        }
        router.delete(DokumenRoutes.destroy(dokumen.id).url);
    };

    const handleVerify = () => {
        if (!confirm('Verifikasi dokumen ini?')) {
            return;
        }
        router.post(`/admin/dokumen/${dokumen.id}/verify`);
    };

    const handleReject = () => {
        if (!catatan.trim()) {
            return;
        }
        router.post(`/admin/dokumen/${dokumen.id}/reject`, { catatan });
    };

    return (
        <>
            <Head title={DOKUMEN_TIPE_LABELS[dokumen.tipe_dokumen]} />

            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <Button asChild variant="ghost" size="sm">
                            <Link href={DokumenRoutes.index().url}>
                                <ArrowLeft className="size-4" />
                                Kembali
                            </Link>
                        </Button>
                        <div className="mt-2 flex flex-wrap items-center gap-3">
                            <h1 className="text-xl font-semibold sm:text-2xl">
                                {DOKUMEN_TIPE_LABELS[dokumen.tipe_dokumen]}
                            </h1>
                            <StatusBadge tone={DOKUMEN_STATUS_TONES[dokumen.status]}>
                                {DOKUMEN_STATUS_LABELS[dokumen.status]}
                            </StatusBadge>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">
                            {dokumen.jamaah?.nama_lengkap} ({dokumen.jamaah?.kode_jamaah})
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {dokumen.status === 'diupload' && (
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
                        {whatsappLink && (
                            <Button asChild variant="outline">
                                <a
                                    href={whatsappLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <MessageCircle className="size-4" />
                                    Reminder WA
                                </a>
                            </Button>
                        )}
                        <Button asChild variant="outline">
                            <Link href={DokumenRoutes.edit(dokumen.id).url}>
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

                {showRejectForm && dokumen.status === 'diupload' && (
                    <Card className="border-destructive">
                        <CardHeader>
                            <CardTitle className="text-destructive">Tolak Dokumen</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col gap-3">
                            <textarea
                                rows={3}
                                className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm"
                                placeholder="Catatan penolakan..."
                                value={catatan}
                                onChange={(e) => setCatatan(e.target.value)}
                            />
                            <div className="flex gap-2">
                                <Button
                                    onClick={handleReject}
                                    disabled={!catatan.trim()}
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
                                        setCatatan('');
                                    }}
                                >
                                    Batal
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                )}

                {dokumen.status === 'ditolak' && dokumen.catatan && (
                    <Card className="border-destructive">
                        <CardHeader>
                            <CardTitle className="text-destructive">Catatan Penolakan</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm whitespace-pre-line">{dokumen.catatan}</p>
                        </CardContent>
                    </Card>
                )}

                <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Informasi Jamaah</CardTitle>
                        </CardHeader>
                        <CardContent className="grid grid-cols-2 gap-4 text-sm">
                            <Info label="Nama" value={dokumen.jamaah?.nama_lengkap} />
                            <Info label="Kode" value={dokumen.jamaah?.kode_jamaah} />
                            <Info label="WhatsApp" value={dokumen.jamaah?.whatsapp} />
                            {dokumen.pendaftaran && (
                                <Info
                                    label="No. Pendaftaran"
                                    value={dokumen.pendaftaran.nomor_pendaftaran}
                                />
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Detail Dokumen</CardTitle>
                        </CardHeader>
                        <CardContent className="grid grid-cols-2 gap-4 text-sm">
                            <Info
                                label="Tipe"
                                value={DOKUMEN_TIPE_LABELS[dokumen.tipe_dokumen]}
                            />
                            <Info label="Nomor Dokumen" value={dokumen.nomor_dokumen} />
                            <Info
                                label="Tanggal Terbit"
                                value={
                                    dokumen.tanggal_terbit
                                        ? formatDateShort(dokumen.tanggal_terbit)
                                        : null
                                }
                            />
                            <Info
                                label="Tanggal Kadaluarsa"
                                value={null}
                            >
                                {dokumen.tanggal_kadaluarsa ? (
                                    <span
                                        className={
                                            isExpiringSoon(dokumen.tanggal_kadaluarsa)
                                                ? 'font-semibold text-red-600'
                                                : ''
                                        }
                                    >
                                        {formatDateShort(dokumen.tanggal_kadaluarsa)}
                                        {isExpiringSoon(dokumen.tanggal_kadaluarsa) && (
                                            <span className="ml-1 text-xs">(segera habis)</span>
                                        )}
                                    </span>
                                ) : (
                                    <span className="text-muted-foreground">-</span>
                                )}
                            </Info>
                            <Info
                                label="Dibuat"
                                value={formatDateShort(dokumen.created_at)}
                            />
                            <Info
                                label="Diperbarui"
                                value={formatDateShort(dokumen.updated_at)}
                            />
                        </CardContent>
                    </Card>
                </div>

                {dokumen.file_path && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Preview Dokumen</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {isImageFile(dokumen.file_path) ? (
                                <a
                                    href={`/storage/${dokumen.file_path}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <img
                                        src={`/storage/${dokumen.file_path}`}
                                        alt={DOKUMEN_TIPE_LABELS[dokumen.tipe_dokumen]}
                                        className="max-h-96 rounded-lg border border-border object-contain"
                                    />
                                </a>
                            ) : (
                                <a
                                    href={`/storage/${dokumen.file_path}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-3 text-sm text-primary-600 hover:bg-muted"
                                >
                                    <FileText className="size-5" />
                                    Buka file PDF
                                </a>
                            )}
                        </CardContent>
                    </Card>
                )}

                {dokumen.catatan && dokumen.status !== 'ditolak' && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Catatan</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm whitespace-pre-line">{dokumen.catatan}</p>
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
            <p className="text-xs font-medium text-muted-foreground">{label}</p>
            {children ?? (
                <p className="mt-0.5 text-sm">
                    {value || <span className="text-muted-foreground">-</span>}
                </p>
            )}
        </div>
    );
}

DokumenShow.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Dokumen & Visa', href: '/admin/dokumen' },
        { title: 'Detail', href: '#' },
    ],
};

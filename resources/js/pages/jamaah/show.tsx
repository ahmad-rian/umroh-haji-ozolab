import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft, MessageCircle, Pencil, Trash2 } from 'lucide-react';
import { StatusBadge } from '@/components/status-badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { formatDate, formatDateShort } from '@/lib/timezone';
import * as JamaahRoutes from '@/routes/jamaah';
import {  STATUS_LABELS, STATUS_TONES } from '@/types';
import type {Jamaah} from '@/types';

type Props = { jamaah: Jamaah };

const FILE_FIELDS: Array<{ key: keyof Jamaah; label: string }> = [
    { key: 'pas_foto', label: 'Pas Foto' },
    { key: 'foto_ktp', label: 'KTP' },
    { key: 'foto_kk', label: 'Kartu Keluarga' },
    { key: 'foto_paspor', label: 'Paspor' },
    { key: 'foto_buku_nikah', label: 'Buku Nikah' },
    { key: 'foto_akte_lahir', label: 'Akte Lahir' },
    { key: 'foto_vaksin', label: 'Sertifikat Vaksin' },
];

export default function JamaahShow({ jamaah }: Props) {
    const handleDelete = () => {
        if (!confirm(`Arsipkan jamaah "${jamaah.nama_lengkap}"?`)) {
            return;
        }

        router.delete(JamaahRoutes.destroy(jamaah.slug).url);
    };

    const waLink = jamaah.whatsapp
        ? `https://wa.me/${jamaah.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(`Assalamualaikum ${jamaah.nama_lengkap}`)}`
        : null;

    return (
        <>
            <Head title={jamaah.nama_lengkap} />

            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <Button asChild variant="ghost" size="sm">
                            <Link href={JamaahRoutes.index().url}>
                                <ArrowLeft className="size-4" />
                                Kembali
                            </Link>
                        </Button>
                        <div className="mt-2 flex flex-wrap items-center gap-3">
                            <h1 className="text-xl font-semibold sm:text-2xl">
                                {jamaah.nama_lengkap}
                            </h1>
                            <StatusBadge tone={STATUS_TONES[jamaah.status]}>
                                {STATUS_LABELS[jamaah.status]}
                            </StatusBadge>
                        </div>
                        <p className="mt-1 font-mono text-xs text-muted-foreground">
                            {jamaah.kode_jamaah}
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {waLink && (
                            <Button asChild variant="outline">
                                <a
                                    href={waLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <MessageCircle className="size-4" />
                                    WhatsApp
                                </a>
                            </Button>
                        )}
                        <Button asChild variant="outline">
                            <Link href={JamaahRoutes.edit(jamaah.slug).url}>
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
                            <CardTitle>Identitas</CardTitle>
                        </CardHeader>
                        <CardContent className="grid grid-cols-2 gap-4 text-sm">
                            <Info label="NIK" value={jamaah.nik} />
                            <Info
                                label="Jenis Kelamin"
                                value={
                                    jamaah.jenis_kelamin === 'L'
                                        ? 'Laki-laki'
                                        : 'Perempuan'
                                }
                            />
                            <Info
                                label="Tempat Lahir"
                                value={jamaah.tempat_lahir}
                            />
                            <Info
                                label="Tanggal Lahir"
                                value={formatDate(jamaah.tanggal_lahir)}
                            />
                            <Info
                                label="Golongan Darah"
                                value={jamaah.golongan_darah}
                            />
                            <Info
                                label="Nama di Paspor"
                                value={jamaah.nama_paspor}
                            />
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Kontak & Alamat</CardTitle>
                        </CardHeader>
                        <CardContent className="grid grid-cols-2 gap-4 text-sm">
                            <Info label="Telepon" value={jamaah.telepon} />
                            <Info label="WhatsApp" value={jamaah.whatsapp} />
                            <Info
                                label="Email"
                                value={jamaah.email}
                                full
                            />
                            <Info
                                label="Alamat"
                                value={jamaah.alamat}
                                full
                            />
                            <Info
                                label="Kel/Kec"
                                value={[jamaah.kelurahan, jamaah.kecamatan]
                                    .filter(Boolean)
                                    .join(', ')}
                            />
                            <Info
                                label="Kab/Prov"
                                value={[jamaah.kabupaten, jamaah.provinsi]
                                    .filter(Boolean)
                                    .join(', ')}
                            />
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Paspor</CardTitle>
                        </CardHeader>
                        <CardContent className="grid grid-cols-2 gap-4 text-sm">
                            <Info
                                label="Nomor"
                                value={jamaah.nomor_paspor}
                            />
                            <Info
                                label="Berlaku Sampai"
                                value={
                                    jamaah.paspor_berlaku_sampai
                                        ? formatDateShort(
                                              jamaah.paspor_berlaku_sampai,
                                          )
                                        : null
                                }
                            />
                            <Info
                                label="Tempat Terbit"
                                value={jamaah.paspor_tempat_terbit}
                                full
                            />
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Kesehatan & Mahram</CardTitle>
                        </CardHeader>
                        <CardContent className="grid grid-cols-2 gap-4 text-sm">
                            <Info
                                label="Riwayat Penyakit"
                                value={jamaah.riwayat_penyakit}
                                full
                            />
                            <Info
                                label="Alergi"
                                value={jamaah.alergi}
                                full
                            />
                            <Info
                                label="Ukuran Baju"
                                value={jamaah.ukuran_baju}
                            />
                            <Info
                                label="Ukuran Sepatu"
                                value={jamaah.ukuran_sepatu}
                            />
                            <Info
                                label="Mahram"
                                value={
                                    jamaah.mahram
                                        ? `${jamaah.mahram.nama_lengkap} (${jamaah.mahram.kode_jamaah})`
                                        : null
                                }
                            />
                            <Info
                                label="Hubungan Mahram"
                                value={jamaah.hubungan_mahram}
                            />
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Dokumen</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                            {FILE_FIELDS.map((f) => {
                                const path = jamaah[f.key] as string | null;

                                return (
                                    <div
                                        key={String(f.key)}
                                        className="rounded-md border border-border p-3"
                                    >
                                        <p className="text-xs font-medium text-muted-foreground">
                                            {f.label}
                                        </p>
                                        {path ? (
                                            <a
                                                href={`/storage/${path}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="mt-2 block"
                                            >
                                                <img
                                                    src={`/storage/${path}`}
                                                    alt={f.label}
                                                    className="h-32 w-full rounded object-cover"
                                                />
                                            </a>
                                        ) : (
                                            <div className="mt-2 flex h-32 items-center justify-center rounded bg-muted text-xs text-muted-foreground">
                                                Belum ada
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </CardContent>
                </Card>

                {jamaah.catatan && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Catatan Internal</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm whitespace-pre-line">
                                {jamaah.catatan}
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
}: {
    label: string;
    value: string | null | undefined;
    full?: boolean;
}) {
    return (
        <div className={full ? 'col-span-2' : ''}>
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

JamaahShow.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Jamaah', href: '/admin/jamaah' },
        { title: 'Detail', href: '#' },
    ],
};

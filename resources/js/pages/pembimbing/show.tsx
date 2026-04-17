import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft, Mail, Pencil, Phone, Trash2 } from 'lucide-react';
import { StatusBadge } from '@/components/status-badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import * as PembimbingRoutes from '@/routes/pembimbing';
import {
    PEMBIMBING_TIPE_LABELS,
    PEMBIMBING_TIPE_TONES,
} from '@/types';
import type { Pembimbing } from '@/types';

type Props = { pembimbing: Pembimbing };

export default function PembimbingShow({ pembimbing }: Props) {
    const handleDelete = () => {
        if (!confirm(`Arsipkan pembimbing "${pembimbing.nama}"?`)) {
            return;
        }

        router.delete(PembimbingRoutes.destroy(pembimbing.slug).url);
    };

    return (
        <>
            <Head title={pembimbing.nama} />

            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <Button asChild variant="ghost" size="sm">
                            <Link href={PembimbingRoutes.index().url}>
                                <ArrowLeft className="size-4" />
                                Kembali
                            </Link>
                        </Button>
                        <div className="mt-2 flex flex-wrap items-center gap-2">
                            <StatusBadge tone={PEMBIMBING_TIPE_TONES[pembimbing.tipe]}>
                                {PEMBIMBING_TIPE_LABELS[pembimbing.tipe]}
                            </StatusBadge>
                            {!pembimbing.is_active && (
                                <StatusBadge tone="neutral">
                                    Tidak Aktif
                                </StatusBadge>
                            )}
                        </div>
                        <div className="mt-2 flex items-center gap-4">
                            {pembimbing.foto && (
                                <img
                                    src={`/storage/${pembimbing.foto}`}
                                    alt={pembimbing.nama}
                                    className="size-20 rounded-full object-cover"
                                />
                            )}
                            <div>
                                <h1 className="text-xl font-semibold sm:text-2xl">
                                    {pembimbing.nama}
                                </h1>
                                <p className="font-mono text-xs text-muted-foreground">
                                    {pembimbing.slug}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Button asChild variant="outline">
                            <Link href={PembimbingRoutes.edit(pembimbing.slug).url}>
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
                            <CardTitle>Informasi Kontak</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3 text-sm">
                            {pembimbing.telepon && (
                                <div className="flex items-center gap-2">
                                    <Phone className="size-4 text-muted-foreground" />
                                    <span>{pembimbing.telepon}</span>
                                </div>
                            )}
                            {pembimbing.whatsapp && (
                                <div className="flex items-center gap-2">
                                    <Phone className="size-4 text-muted-foreground" />
                                    <a
                                        href={`https://wa.me/${pembimbing.whatsapp.replace(/\D/g, '')}`}
                                        className="text-primary-600 hover:underline"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        {pembimbing.whatsapp} (WhatsApp)
                                    </a>
                                </div>
                            )}
                            {pembimbing.email && (
                                <div className="flex items-center gap-2">
                                    <Mail className="size-4 text-muted-foreground" />
                                    <a
                                        href={`mailto:${pembimbing.email}`}
                                        className="text-primary-600 hover:underline"
                                    >
                                        {pembimbing.email}
                                    </a>
                                </div>
                            )}
                            {!pembimbing.telepon && !pembimbing.whatsapp && !pembimbing.email && (
                                <p className="text-muted-foreground">
                                    Belum ada informasi kontak.
                                </p>
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Sertifikasi</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {pembimbing.sertifikasi ? (
                                <p className="text-sm">{pembimbing.sertifikasi}</p>
                            ) : (
                                <p className="text-sm text-muted-foreground">
                                    Belum ada informasi sertifikasi.
                                </p>
                            )}
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Bio</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {pembimbing.bio ? (
                            <p className="whitespace-pre-line text-sm">
                                {pembimbing.bio}
                            </p>
                        ) : (
                            <p className="text-sm text-muted-foreground">
                                Belum ada bio.
                            </p>
                        )}
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

PembimbingShow.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Pembimbing', href: '/admin/pembimbing' },
        { title: 'Detail', href: '#' },
    ],
};

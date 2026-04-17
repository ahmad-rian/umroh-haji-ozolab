import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft, Pencil, Trash2 } from 'lucide-react';
import { StatusBadge } from '@/components/status-badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { formatDateShort } from '@/lib/timezone';
import * as KeberangkatanRoutes from '@/routes/keberangkatan';
import {
    KEBERANGKATAN_STATUS_LABELS,
    KEBERANGKATAN_STATUS_TONES,
} from '@/types';
import type { Keberangkatan } from '@/types';

type Props = { keberangkatan: Keberangkatan };

export default function KeberangkatanShow({ keberangkatan }: Props) {
    const k = keberangkatan;
    const progressPercent =
        k.progress_percent ?? (k.kuota > 0 ? Math.round((k.terisi / k.kuota) * 100) : 0);

    const handleDelete = () => {
        if (
            !confirm(
                `Arsipkan keberangkatan "${k.nama_grup}" (${k.kode_keberangkatan})?`,
            )
        ) {
            return;
        }

        router.delete(KeberangkatanRoutes.destroy(k.slug).url);
    };

    return (
        <>
            <Head title={k.nama_grup} />

            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <Button asChild variant="ghost" size="sm">
                            <Link href={KeberangkatanRoutes.index().url}>
                                <ArrowLeft className="size-4" />
                                Kembali
                            </Link>
                        </Button>
                        <div className="mt-2">
                            <p className="font-mono text-xs text-muted-foreground">
                                {k.kode_keberangkatan}
                            </p>
                            <div className="mt-1 flex items-center gap-3">
                                <h1 className="text-xl font-semibold sm:text-2xl">
                                    {k.nama_grup}
                                </h1>
                                <StatusBadge
                                    tone={
                                        KEBERANGKATAN_STATUS_TONES[k.status]
                                    }
                                >
                                    {KEBERANGKATAN_STATUS_LABELS[k.status]}
                                </StatusBadge>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Button asChild variant="outline">
                            <Link
                                href={
                                    KeberangkatanRoutes.edit(k.slug).url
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

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                    <Card>
                        <CardHeader>
                            <CardTitle>Paket</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {k.paket ? (
                                <div>
                                    <p className="font-medium">
                                        {k.paket.nama_paket}
                                    </p>
                                    <p className="text-sm capitalize text-muted-foreground">
                                        {k.paket.jenis.replace(/_/g, ' ')}
                                    </p>
                                </div>
                            ) : (
                                <p className="text-sm text-muted-foreground">
                                    -
                                </p>
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Tanggal</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm">
                                {formatDateShort(k.tanggal_berangkat)} -{' '}
                                {formatDateShort(k.tanggal_pulang)}
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Kuota</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-2">
                                <div className="h-2 rounded-full bg-muted">
                                    <div
                                        className="h-2 rounded-full bg-primary-500"
                                        style={{
                                            width: `${progressPercent}%`,
                                        }}
                                    />
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    {k.terisi}/{k.kuota} terisi ({progressPercent}
                                    %)
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                    <Card>
                        <CardHeader>
                            <CardTitle>Pembimbing</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {k.pembimbing ? (
                                <p className="text-sm font-medium">
                                    {k.pembimbing.nama}
                                </p>
                            ) : (
                                <p className="text-sm text-muted-foreground">
                                    Belum ditentukan
                                </p>
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Muthawwif</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {k.muthawwif ? (
                                <p className="text-sm font-medium">
                                    {k.muthawwif.nama}
                                </p>
                            ) : (
                                <p className="text-sm text-muted-foreground">
                                    Belum ditentukan
                                </p>
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Handling</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {k.handling ? (
                                <p className="text-sm font-medium">
                                    {k.handling.nama}
                                </p>
                            ) : (
                                <p className="text-sm text-muted-foreground">
                                    Belum ditentukan
                                </p>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {k.catatan && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Catatan</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm whitespace-pre-line">
                                {k.catatan}
                            </p>
                        </CardContent>
                    </Card>
                )}
            </div>
        </>
    );
}

KeberangkatanShow.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Keberangkatan', href: '/admin/keberangkatan' },
        { title: 'Detail', href: '#' },
    ],
};

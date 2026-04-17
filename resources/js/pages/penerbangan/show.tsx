import { Head, Link, router } from '@inertiajs/react';
import {
    ArrowLeft,
    Clock,
    MapPin,
    Pencil,
    Plane,
    Ticket,
    Trash2,
} from 'lucide-react';
import { StatusBadge } from '@/components/status-badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { formatDateTime } from '@/lib/timezone';
import * as KeberangkatanRoutes from '@/routes/keberangkatan';
import * as PenerbanganRoutes from '@/routes/penerbangan';
import { PENERBANGAN_TIPE_LABELS, PENERBANGAN_TIPE_TONES } from '@/types';
import type { Penerbangan, PenerbanganTipe } from '@/types';

type Props = { penerbangan: Penerbangan };

export default function PenerbanganShow({ penerbangan }: Props) {
    const handleDelete = () => {
        if (
            !confirm(
                `Arsipkan penerbangan "${penerbangan.nomor_penerbangan}"?`,
            )
        ) {
            return;
        }

        router.delete(PenerbanganRoutes.destroy(penerbangan.slug).url);
    };

    return (
        <>
            <Head title={penerbangan.nomor_penerbangan} />

            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <Button asChild variant="ghost" size="sm">
                            <Link href={PenerbanganRoutes.index().url}>
                                <ArrowLeft className="size-4" />
                                Kembali
                            </Link>
                        </Button>
                        <div className="mt-2 flex items-center gap-3">
                            <h1 className="text-xl font-semibold sm:text-2xl">
                                {penerbangan.nomor_penerbangan}
                            </h1>
                            <StatusBadge
                                tone={
                                    PENERBANGAN_TIPE_TONES[
                                        penerbangan.tipe as PenerbanganTipe
                                    ]
                                }
                            >
                                {
                                    PENERBANGAN_TIPE_LABELS[
                                        penerbangan.tipe as PenerbanganTipe
                                    ]
                                }
                            </StatusBadge>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">
                            {penerbangan.maskapai} &mdash; {penerbangan.rute}
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Button asChild variant="outline">
                            <Link
                                href={
                                    PenerbanganRoutes.edit(penerbangan.slug).url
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
                            <CardTitle className="flex items-center gap-2">
                                <Plane className="size-4" />
                                Detail Penerbangan
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <dl className="divide-y divide-border text-sm">
                                <DetailRow
                                    label="Maskapai"
                                    value={penerbangan.maskapai}
                                />
                                <DetailRow
                                    label="Nomor Penerbangan"
                                    value={penerbangan.nomor_penerbangan}
                                />
                                <DetailRow
                                    label="Rute"
                                    value={penerbangan.rute}
                                />
                                <DetailRow
                                    label="Terminal"
                                    value={penerbangan.terminal ?? '-'}
                                />
                            </dl>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Clock className="size-4" />
                                Jadwal
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <dl className="divide-y divide-border text-sm">
                                <DetailRow
                                    label="Berangkat"
                                    value={formatDateTime(
                                        penerbangan.jadwal_berangkat,
                                    )}
                                />
                                <DetailRow
                                    label="Tiba"
                                    value={formatDateTime(
                                        penerbangan.jadwal_tiba,
                                    )}
                                />
                            </dl>
                        </CardContent>
                    </Card>

                    {penerbangan.pnr && (
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Ticket className="size-4" />
                                    Booking
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <dl className="divide-y divide-border text-sm">
                                    <DetailRow
                                        label="PNR"
                                        value={penerbangan.pnr}
                                        mono
                                    />
                                </dl>
                            </CardContent>
                        </Card>
                    )}

                    {penerbangan.keberangkatan && (
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <MapPin className="size-4" />
                                    Keberangkatan
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <dl className="divide-y divide-border text-sm">
                                    <DetailRow
                                        label="Grup"
                                        value={
                                            penerbangan.keberangkatan.nama_grup
                                        }
                                    />
                                    <DetailRow
                                        label="Kode"
                                        value={
                                            penerbangan.keberangkatan
                                                .kode_keberangkatan
                                        }
                                        mono
                                    />
                                </dl>
                                <div className="mt-3">
                                    <Button asChild variant="outline" size="sm">
                                        <Link
                                            href={
                                                KeberangkatanRoutes.show(
                                                    penerbangan.keberangkatan
                                                        .slug,
                                                ).url
                                            }
                                        >
                                            Lihat Keberangkatan
                                        </Link>
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    )}
                </div>

                {penerbangan.catatan && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Catatan</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm whitespace-pre-line">
                                {penerbangan.catatan}
                            </p>
                        </CardContent>
                    </Card>
                )}
            </div>
        </>
    );
}

function DetailRow({
    label,
    value,
    mono,
}: {
    label: string;
    value: string;
    mono?: boolean;
}) {
    return (
        <div className="flex items-center justify-between py-2.5">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className={mono ? 'font-mono font-medium' : 'font-medium'}>
                {value}
            </dd>
        </div>
    );
}

PenerbanganShow.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Penerbangan', href: '/admin/penerbangan' },
        { title: 'Detail', href: '#' },
    ],
};

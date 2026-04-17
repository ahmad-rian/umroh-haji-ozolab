import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft, CalendarDays, ClipboardList, MapPin, MessageCircle, Pencil, Trash2, Users } from 'lucide-react';
import { StatusBadge } from '@/components/status-badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { formatDateShort } from '@/lib/timezone';
import * as ManasikRoutes from '@/routes/manasik';
import {
    ABSENSI_STATUS_LABELS,
    ABSENSI_STATUS_TONES,
} from '@/types';
import type { Manasik } from '@/types';

type WhatsappInvite = {
    jamaah_id: string;
    nama_lengkap: string;
    kode_jamaah: string;
    whatsapp: string;
    link: string;
};

type Props = { manasik: Manasik; whatsappInvites?: WhatsappInvite[] };

export default function ManasikShow({ manasik, whatsappInvites = [] }: Props) {
    const handleDelete = () => {
        if (!confirm(`Arsipkan manasik "${manasik.judul}"?`)) {
            return;
        }

        router.delete(ManasikRoutes.destroy(manasik.slug).url);
    };

    const absensi = manasik.absensi ?? [];
    const hadirCount = absensi.filter((a) => a.status === 'hadir').length;
    const totalAbsensi = absensi.length;

    return (
        <>
            <Head title={manasik.judul} />

            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <Button asChild variant="ghost" size="sm">
                            <Link href={ManasikRoutes.index().url}>
                                <ArrowLeft className="size-4" />
                                Kembali
                            </Link>
                        </Button>
                        <h1 className="mt-2 text-xl font-semibold sm:text-2xl">
                            {manasik.judul}
                        </h1>
                        <p className="font-mono text-xs text-muted-foreground">
                            {manasik.slug}
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Button asChild variant="outline">
                            <Link href={`/admin/manasik/${manasik.slug}/absensi`}>
                                <ClipboardList className="size-4" />
                                Absensi
                            </Link>
                        </Button>
                        <Button asChild variant="outline">
                            <Link href={ManasikRoutes.edit(manasik.slug).url}>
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
                            <CardTitle>Informasi Manasik</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3 text-sm">
                            <div className="flex items-center gap-2">
                                <CalendarDays className="size-4 text-muted-foreground" />
                                <span>{formatDateShort(manasik.tanggal)}</span>
                                {manasik.waktu_mulai && (
                                    <span className="text-muted-foreground">
                                        {manasik.waktu_mulai}
                                        {manasik.waktu_selesai && ` - ${manasik.waktu_selesai}`}
                                    </span>
                                )}
                            </div>
                            {manasik.lokasi && (
                                <div className="flex items-center gap-2">
                                    <MapPin className="size-4 text-muted-foreground" />
                                    <span>{manasik.lokasi}</span>
                                </div>
                            )}
                            {manasik.keberangkatan && (
                                <div className="flex items-center gap-2">
                                    <Users className="size-4 text-muted-foreground" />
                                    <span>
                                        {manasik.keberangkatan.nama_grup} ({manasik.keberangkatan.kode_keberangkatan})
                                    </span>
                                </div>
                            )}
                            {manasik.pembimbing && (
                                <div>
                                    <span className="text-muted-foreground">Pembimbing: </span>
                                    <span>{manasik.pembimbing.nama}</span>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Ringkasan Absensi</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {totalAbsensi > 0 ? (
                                <div className="space-y-3">
                                    <div className="text-2xl font-bold">
                                        {hadirCount} / {totalAbsensi}
                                    </div>
                                    <p className="text-sm text-muted-foreground">
                                        jamaah hadir
                                    </p>
                                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                                        <div
                                            className="h-full rounded-full bg-primary-500 transition-all"
                                            style={{
                                                width: `${totalAbsensi > 0 ? (hadirCount / totalAbsensi) * 100 : 0}%`,
                                            }}
                                        />
                                    </div>
                                </div>
                            ) : (
                                <p className="text-sm text-muted-foreground">
                                    Belum ada data absensi.
                                </p>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {manasik.materi && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Materi</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="whitespace-pre-line text-sm">{manasik.materi}</p>
                        </CardContent>
                    </Card>
                )}

                {manasik.catatan && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Catatan</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="whitespace-pre-line text-sm">{manasik.catatan}</p>
                        </CardContent>
                    </Card>
                )}

                {whatsappInvites.length > 0 && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Kirim Undangan via WhatsApp</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="mb-3 text-sm text-muted-foreground">
                                Klik tombol WA di bawah untuk mengirim undangan
                                manasik berisi jadwal & lokasi ke jamaah terkait.
                            </p>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead className="border-b border-border">
                                        <tr>
                                            <th className="px-3 py-2 text-left font-medium">
                                                Jamaah
                                            </th>
                                            <th className="px-3 py-2 text-left font-medium">
                                                Kode
                                            </th>
                                            <th className="px-3 py-2 text-left font-medium">
                                                WhatsApp
                                            </th>
                                            <th className="px-3 py-2 text-right font-medium">
                                                Aksi
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border">
                                        {whatsappInvites.map((invite) => (
                                            <tr key={invite.jamaah_id}>
                                                <td className="px-3 py-2">
                                                    {invite.nama_lengkap}
                                                </td>
                                                <td className="px-3 py-2 font-mono text-xs text-muted-foreground">
                                                    {invite.kode_jamaah}
                                                </td>
                                                <td className="px-3 py-2 text-muted-foreground">
                                                    {invite.whatsapp}
                                                </td>
                                                <td className="px-3 py-2 text-right">
                                                    <Button
                                                        asChild
                                                        size="sm"
                                                        className="bg-green-600 text-white hover:bg-green-700"
                                                    >
                                                        <a
                                                            href={invite.link}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                        >
                                                            <MessageCircle className="size-4" />
                                                            Kirim
                                                        </a>
                                                    </Button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </CardContent>
                    </Card>
                )}

                {totalAbsensi > 0 && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Daftar Absensi</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead className="border-b border-border">
                                        <tr>
                                            <th className="px-3 py-2 text-left font-medium">Jamaah</th>
                                            <th className="px-3 py-2 text-left font-medium">Kode</th>
                                            <th className="px-3 py-2 text-left font-medium">Status</th>
                                            <th className="px-3 py-2 text-left font-medium">Catatan</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border">
                                        {absensi.map((a) => (
                                            <tr key={a.id}>
                                                <td className="px-3 py-2">{a.jamaah?.nama_lengkap ?? '-'}</td>
                                                <td className="px-3 py-2 font-mono text-xs text-muted-foreground">
                                                    {a.jamaah?.kode_jamaah ?? '-'}
                                                </td>
                                                <td className="px-3 py-2">
                                                    <StatusBadge tone={ABSENSI_STATUS_TONES[a.status]}>
                                                        {ABSENSI_STATUS_LABELS[a.status]}
                                                    </StatusBadge>
                                                </td>
                                                <td className="px-3 py-2 text-muted-foreground">
                                                    {a.catatan ?? '-'}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
        </>
    );
}

ManasikShow.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Manasik', href: '/admin/manasik' },
        { title: 'Detail', href: '#' },
    ],
};

import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft, Mail, Pencil, Phone, Trash2 } from 'lucide-react';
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
import * as AgenRoutes from '@/routes/agen';
import {
    PENDAFTARAN_STATUS_LABELS,
    PENDAFTARAN_STATUS_TONES,
} from '@/types';
import type { Agen, Paginated, Pendaftaran } from '@/types';

type Props = {
    agen: Agen;
    pendaftaran: Paginated<Pendaftaran>;
    totalKomisi: number;
    totalPendapatan: number;
};

export default function AgenShow({
    agen,
    pendaftaran,
    totalKomisi,
    totalPendapatan,
}: Props) {
    const handleDelete = () => {
        if (!confirm(`Arsipkan agen "${agen.nama}"?`)) {
            return;
        }

        router.delete(AgenRoutes.destroy(agen.slug).url);
    };

    return (
        <>
            <Head title={agen.nama} />

            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <Button asChild variant="ghost" size="sm">
                            <Link href={AgenRoutes.index().url}>
                                <ArrowLeft className="size-4" />
                                Kembali
                            </Link>
                        </Button>
                        <div className="mt-2 flex flex-wrap items-center gap-2">
                            <StatusBadge tone={agen.is_active ? 'success' : 'neutral'}>
                                {agen.is_active ? 'Aktif' : 'Tidak Aktif'}
                            </StatusBadge>
                            <span className="rounded-full bg-muted px-2.5 py-0.5 font-mono text-xs">
                                {agen.kode_referral}
                            </span>
                        </div>
                        <h1 className="mt-2 text-xl font-semibold sm:text-2xl">
                            {agen.nama}
                        </h1>
                        <p className="font-mono text-xs text-muted-foreground">
                            {agen.slug}
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Button asChild variant="outline">
                            <Link href={AgenRoutes.edit(agen.slug).url}>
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
                            <CardTitle>Total Pendapatan Referral</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <CurrencyDisplay
                                amount={totalPendapatan}
                                className="text-lg font-semibold"
                            />
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Total Komisi ({Number(agen.komisi_persen)}%)</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <CurrencyDisplay
                                amount={totalKomisi}
                                className="text-lg font-semibold text-primary-600"
                            />
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Jumlah Pendaftaran</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <span className="text-lg font-semibold tabular-nums">
                                {agen.pendaftaran_count ?? 0}
                            </span>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Informasi Kontak</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3 text-sm">
                            {agen.kontak && (
                                <div className="flex items-center gap-2">
                                    <Phone className="size-4 text-muted-foreground" />
                                    <span>{agen.kontak}</span>
                                </div>
                            )}
                            {agen.whatsapp && (
                                <div className="flex items-center gap-2">
                                    <Phone className="size-4 text-muted-foreground" />
                                    <a
                                        href={`https://wa.me/${agen.whatsapp.replace(/\D/g, '')}`}
                                        className="text-primary-600 hover:underline"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        {agen.whatsapp} (WhatsApp)
                                    </a>
                                </div>
                            )}
                            {agen.email && (
                                <div className="flex items-center gap-2">
                                    <Mail className="size-4 text-muted-foreground" />
                                    <a
                                        href={`mailto:${agen.email}`}
                                        className="text-primary-600 hover:underline"
                                    >
                                        {agen.email}
                                    </a>
                                </div>
                            )}
                            {agen.alamat && (
                                <p className="text-muted-foreground">{agen.alamat}</p>
                            )}
                            {!agen.kontak && !agen.whatsapp && !agen.email && !agen.alamat && (
                                <p className="text-muted-foreground">
                                    Belum ada informasi kontak.
                                </p>
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Catatan</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {agen.catatan ? (
                                <p className="whitespace-pre-line text-sm">{agen.catatan}</p>
                            ) : (
                                <p className="text-sm text-muted-foreground">
                                    Tidak ada catatan.
                                </p>
                            )}
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Pendaftaran Referral</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {pendaftaran.data.length === 0 ? (
                            <p className="py-8 text-center text-muted-foreground">
                                Belum ada pendaftaran dari agen ini.
                            </p>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="border-b border-border bg-muted/50">
                                            <th className="px-4 py-2 text-left font-medium">No. Pendaftaran</th>
                                            <th className="px-4 py-2 text-left font-medium">Jamaah</th>
                                            <th className="px-4 py-2 text-left font-medium">Paket</th>
                                            <th className="px-4 py-2 text-right font-medium">Total</th>
                                            <th className="px-4 py-2 text-center font-medium">Status</th>
                                            <th className="px-4 py-2 text-left font-medium">Tanggal</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {pendaftaran.data.map((p) => (
                                            <tr
                                                key={p.id}
                                                className="border-b border-border/60"
                                            >
                                                <td className="px-4 py-2 font-mono text-xs">
                                                    {p.nomor_pendaftaran}
                                                </td>
                                                <td className="px-4 py-2">
                                                    {p.jamaah?.nama_lengkap ?? '-'}
                                                </td>
                                                <td className="px-4 py-2">
                                                    {p.paket?.nama_paket ?? '-'}
                                                </td>
                                                <td className="px-4 py-2 text-right">
                                                    <CurrencyDisplay amount={Number(p.total_harga)} />
                                                </td>
                                                <td className="px-4 py-2 text-center">
                                                    <StatusBadge
                                                        tone={PENDAFTARAN_STATUS_TONES[p.status]}
                                                    >
                                                        {PENDAFTARAN_STATUS_LABELS[p.status]}
                                                    </StatusBadge>
                                                </td>
                                                <td className="px-4 py-2">
                                                    {formatDateShort(p.created_at)}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {pendaftaran.last_page > 1 && (
                            <div className="mt-4 flex flex-wrap gap-1">
                                {pendaftaran.links.map((link, i) => (
                                    <Link
                                        key={i}
                                        href={link.url ?? '#'}
                                        preserveScroll
                                        className={`rounded-md border border-border px-3 py-1 text-sm ${
                                            link.active
                                                ? 'border-primary-500 bg-primary-500 text-white'
                                                : 'bg-card hover:bg-muted'
                                        } ${!link.url ? 'cursor-not-allowed opacity-40' : ''}`}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                    />
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

AgenShow.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Agen', href: '/admin/agen' },
        { title: 'Detail', href: '#' },
    ],
};

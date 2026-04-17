import { Head, Link, router, useForm } from '@inertiajs/react';
import { ArrowLeft, Pencil, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { CurrencyDisplay } from '@/components/currency-display';
import InputError from '@/components/input-error';
import { StatusBadge } from '@/components/status-badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Spinner } from '@/components/ui/spinner';
import { formatDateShort } from '@/lib/timezone';
import * as PerlengkapanRoutes from '@/routes/perlengkapan';
import {
    DISTRIBUSI_STATUS_LABELS,
    DISTRIBUSI_STATUS_TONES,
} from '@/types';
import type { Paginated, Perlengkapan, PerlengkapanJamaah, DistribusiStatus } from '@/types';

type SelectOption = { id: string; label: string };

type Props = {
    perlengkapan: Perlengkapan;
    distribusi: Paginated<PerlengkapanJamaah>;
    jamaahOptions: SelectOption[];
    keberangkatanOptions: SelectOption[];
};

export default function PerlengkapanShow({
    perlengkapan,
    distribusi,
    jamaahOptions,
    keberangkatanOptions,
}: Props) {
    const [showForm, setShowForm] = useState(false);

    const handleDelete = () => {
        if (!confirm(`Arsipkan perlengkapan "${perlengkapan.nama_item}"?`)) {
            return;
        }

        router.delete(PerlengkapanRoutes.destroy(perlengkapan.slug).url);
    };

    return (
        <>
            <Head title={perlengkapan.nama_item} />

            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <Button asChild variant="ghost" size="sm">
                            <Link href={PerlengkapanRoutes.index().url}>
                                <ArrowLeft className="size-4" />
                                Kembali
                            </Link>
                        </Button>
                        <div className="mt-2 flex flex-wrap items-center gap-2">
                            <StatusBadge tone={perlengkapan.is_active ? 'success' : 'neutral'}>
                                {perlengkapan.is_active ? 'Aktif' : 'Tidak Aktif'}
                            </StatusBadge>
                        </div>
                        <h1 className="mt-2 text-xl font-semibold sm:text-2xl">
                            {perlengkapan.nama_item}
                        </h1>
                        <p className="font-mono text-xs text-muted-foreground">
                            {perlengkapan.slug}
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Button asChild variant="outline">
                            <Link href={PerlengkapanRoutes.edit(perlengkapan.slug).url}>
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
                            <CardTitle>Harga</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <CurrencyDisplay
                                amount={Number(perlengkapan.harga)}
                                className="text-lg font-semibold"
                            />
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Stok</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <span className="text-lg font-semibold tabular-nums">
                                {perlengkapan.stok}
                            </span>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Deskripsi</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {perlengkapan.deskripsi ? (
                                <p className="whitespace-pre-line text-sm">
                                    {perlengkapan.deskripsi}
                                </p>
                            ) : (
                                <p className="text-sm text-muted-foreground">
                                    Tidak ada deskripsi.
                                </p>
                            )}
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>Distribusi Perlengkapan</CardTitle>
                        <Button
                            size="sm"
                            onClick={() => setShowForm(!showForm)}
                        >
                            <Plus className="size-4" />
                            Tambah Distribusi
                        </Button>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {showForm && (
                            <DistribusiForm
                                perlengkapan={perlengkapan}
                                jamaahOptions={jamaahOptions}
                                keberangkatanOptions={keberangkatanOptions}
                                onSuccess={() => setShowForm(false)}
                            />
                        )}

                        {distribusi.data.length === 0 ? (
                            <p className="py-8 text-center text-muted-foreground">
                                Belum ada distribusi.
                            </p>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="border-b border-border bg-muted/50">
                                            <th className="px-4 py-2 text-left font-medium">Jamaah</th>
                                            <th className="px-4 py-2 text-left font-medium">Keberangkatan</th>
                                            <th className="px-4 py-2 text-right font-medium">Qty</th>
                                            <th className="px-4 py-2 text-center font-medium">Status</th>
                                            <th className="px-4 py-2 text-left font-medium">Tanggal</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {distribusi.data.map((d) => (
                                            <tr
                                                key={d.id}
                                                className="border-b border-border/60"
                                            >
                                                <td className="px-4 py-2">
                                                    {d.jamaah?.nama_lengkap ?? '-'}
                                                </td>
                                                <td className="px-4 py-2">
                                                    {d.keberangkatan?.nama_grup ?? '-'}
                                                </td>
                                                <td className="px-4 py-2 text-right tabular-nums">
                                                    {d.qty}
                                                </td>
                                                <td className="px-4 py-2 text-center">
                                                    <StatusBadge
                                                        tone={DISTRIBUSI_STATUS_TONES[d.status]}
                                                    >
                                                        {DISTRIBUSI_STATUS_LABELS[d.status]}
                                                    </StatusBadge>
                                                </td>
                                                <td className="px-4 py-2">
                                                    {d.tanggal_distribusi
                                                        ? formatDateShort(d.tanggal_distribusi)
                                                        : '-'}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {distribusi.last_page > 1 && (
                            <div className="flex flex-wrap gap-1">
                                {distribusi.links.map((link, i) => (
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

function DistribusiForm({
    perlengkapan,
    jamaahOptions,
    keberangkatanOptions,
    onSuccess,
}: {
    perlengkapan: Perlengkapan;
    jamaahOptions: SelectOption[];
    keberangkatanOptions: SelectOption[];
    onSuccess: () => void;
}) {
    const { data, setData, post, processing, errors, reset } = useForm({
        jamaah_id: '',
        keberangkatan_id: '',
        qty: 1,
        status: 'belum_diterima' as DistribusiStatus,
        tanggal_distribusi: '',
        catatan: '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(PerlengkapanRoutes.distribusi(perlengkapan.slug).url, {
            onSuccess: () => {
                reset();
                onSuccess();
            },
            preserveScroll: true,
        });
    };

    return (
        <form
            onSubmit={submit}
            className="rounded-lg border border-border bg-muted/20 p-4"
        >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div className="grid gap-1.5">
                    <Label>
                        Jamaah <span className="text-destructive">*</span>
                    </Label>
                    <Select
                        value={data.jamaah_id}
                        onValueChange={(v) => setData('jamaah_id', v)}
                    >
                        <SelectTrigger>
                            <SelectValue placeholder="Pilih jamaah" />
                        </SelectTrigger>
                        <SelectContent>
                            {jamaahOptions.map((j) => (
                                <SelectItem key={j.id} value={j.id}>
                                    {j.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <InputError message={errors.jamaah_id} />
                </div>
                <div className="grid gap-1.5">
                    <Label>Keberangkatan</Label>
                    <Select
                        value={data.keberangkatan_id}
                        onValueChange={(v) => setData('keberangkatan_id', v)}
                    >
                        <SelectTrigger>
                            <SelectValue placeholder="Pilih keberangkatan" />
                        </SelectTrigger>
                        <SelectContent>
                            {keberangkatanOptions.map((k) => (
                                <SelectItem key={k.id} value={k.id}>
                                    {k.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <InputError message={errors.keberangkatan_id} />
                </div>
                <div className="grid gap-1.5">
                    <Label>
                        Qty <span className="text-destructive">*</span>
                    </Label>
                    <Input
                        type="number"
                        min={1}
                        value={data.qty}
                        onChange={(e) => setData('qty', parseInt(e.target.value) || 1)}
                    />
                    <InputError message={errors.qty} />
                </div>
                <div className="grid gap-1.5">
                    <Label>Status</Label>
                    <Select
                        value={data.status}
                        onValueChange={(v) => setData('status', v as DistribusiStatus)}
                    >
                        <SelectTrigger>
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="belum_diterima">Belum Diterima</SelectItem>
                            <SelectItem value="diterima">Diterima</SelectItem>
                        </SelectContent>
                    </Select>
                    <InputError message={errors.status} />
                </div>
                <div className="grid gap-1.5">
                    <Label>Tanggal Distribusi</Label>
                    <Input
                        type="date"
                        value={data.tanggal_distribusi}
                        onChange={(e) => setData('tanggal_distribusi', e.target.value)}
                    />
                    <InputError message={errors.tanggal_distribusi} />
                </div>
                <div className="grid gap-1.5">
                    <Label>Catatan</Label>
                    <Input
                        value={data.catatan}
                        onChange={(e) => setData('catatan', e.target.value)}
                    />
                    <InputError message={errors.catatan} />
                </div>
            </div>
            <div className="mt-4 flex justify-end">
                <Button type="submit" size="sm" disabled={processing}>
                    {processing && <Spinner />}
                    Simpan Distribusi
                </Button>
            </div>
        </form>
    );
}

PerlengkapanShow.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Perlengkapan', href: '/admin/perlengkapan' },
        { title: 'Detail', href: '#' },
    ],
};

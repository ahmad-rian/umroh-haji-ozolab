import { Head, Link, router } from '@inertiajs/react';
import { CalendarDays, MapPin, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { StatusBadge } from '@/components/status-badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { formatDateShort } from '@/lib/timezone';
import * as ManasikRoutes from '@/routes/manasik';
import type { Manasik, Paginated } from '@/types';

type KeberangkatanOption = { id: string; nama_grup: string; kode_keberangkatan: string };

type Props = {
    manasik: Paginated<Manasik>;
    filters: { q: string; keberangkatan_id: string };
    keberangkatanOptions: KeberangkatanOption[];
};

export default function ManasikIndex({ manasik, filters, keberangkatanOptions }: Props) {
    const [q, setQ] = useState(filters.q ?? '');
    const [keberangkatanId, setKeberangkatanId] = useState(filters.keberangkatan_id ?? 'all');

    const submit = (e?: React.FormEvent) => {
        e?.preventDefault();
        router.get(
            ManasikRoutes.index().url,
            {
                q: q || undefined,
                keberangkatan_id: keberangkatanId === 'all' ? undefined : keberangkatanId,
            },
            { preserveState: true, replace: true },
        );
    };

    const handleDelete = (m: Manasik) => {
        if (!confirm(`Arsipkan manasik "${m.judul}"?`)) {
            return;
        }

        router.delete(ManasikRoutes.destroy(m.slug).url);
    };

    return (
        <>
            <Head title="Manasik" />

            <div className="flex flex-1 flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-xl font-semibold sm:text-2xl">
                            Manajemen Manasik
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Total {manasik.total} manasik terdata
                        </p>
                    </div>
                    <Button asChild className="w-full sm:w-auto">
                        <Link href={ManasikRoutes.create().url}>
                            <Plus className="size-4" />
                            Tambah Manasik
                        </Link>
                    </Button>
                </div>

                <form
                    onSubmit={submit}
                    className="flex flex-col gap-2 sm:flex-row"
                >
                    <div className="relative flex-1">
                        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            value={q}
                            onChange={(e) => setQ(e.target.value)}
                            placeholder="Cari judul manasik..."
                            className="pl-9"
                        />
                    </div>
                    <Select
                        value={keberangkatanId}
                        onValueChange={(v) => {
                            setKeberangkatanId(v);
                            router.get(
                                ManasikRoutes.index().url,
                                {
                                    q: q || undefined,
                                    keberangkatan_id: v === 'all' ? undefined : v,
                                },
                                { preserveState: true, replace: true },
                            );
                        }}
                    >
                        <SelectTrigger className="sm:w-[260px]">
                            <SelectValue placeholder="Semua keberangkatan" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">Semua Keberangkatan</SelectItem>
                            {keberangkatanOptions.map((k) => (
                                <SelectItem key={k.id} value={k.id}>
                                    {k.nama_grup} ({k.kode_keberangkatan})
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <Button type="submit" variant="outline">
                        Cari
                    </Button>
                </form>

                {manasik.data.length === 0 ? (
                    <div className="rounded-lg border border-dashed border-border p-12 text-center text-muted-foreground">
                        Belum ada manasik.
                    </div>
                ) : (
                    <div className="overflow-x-auto rounded-lg border border-border">
                        <table className="w-full text-sm">
                            <thead className="border-b border-border bg-muted/50">
                                <tr>
                                    <th className="px-4 py-3 text-left font-medium">Judul</th>
                                    <th className="px-4 py-3 text-left font-medium">Keberangkatan</th>
                                    <th className="px-4 py-3 text-left font-medium">Tanggal</th>
                                    <th className="px-4 py-3 text-left font-medium">Lokasi</th>
                                    <th className="px-4 py-3 text-left font-medium">Pembimbing</th>
                                    <th className="px-4 py-3 text-right font-medium">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {manasik.data.map((m) => (
                                    <tr key={m.id} className="transition-colors hover:bg-muted/30">
                                        <td className="px-4 py-3">
                                            <Link
                                                href={ManasikRoutes.show(m.slug).url}
                                                className="font-medium hover:underline"
                                            >
                                                {m.judul}
                                            </Link>
                                        </td>
                                        <td className="px-4 py-3 text-muted-foreground">
                                            {m.keberangkatan ? (
                                                <StatusBadge tone="info">
                                                    {m.keberangkatan.nama_grup}
                                                </StatusBadge>
                                            ) : '-'}
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-1.5 text-muted-foreground">
                                                <CalendarDays className="size-3.5" />
                                                {formatDateShort(m.tanggal)}
                                            </div>
                                        </td>
                                        <td className="px-4 py-3">
                                            {m.lokasi ? (
                                                <div className="flex items-center gap-1.5 text-muted-foreground">
                                                    <MapPin className="size-3.5" />
                                                    {m.lokasi}
                                                </div>
                                            ) : (
                                                <span className="text-muted-foreground">-</span>
                                            )}
                                        </td>
                                        <td className="px-4 py-3 text-muted-foreground">
                                            {m.pembimbing?.nama ?? '-'}
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center justify-end gap-1">
                                                <Button size="icon" variant="ghost" asChild>
                                                    <Link
                                                        href={ManasikRoutes.edit(m.slug).url}
                                                        aria-label="Edit"
                                                    >
                                                        <Pencil className="size-4" />
                                                    </Link>
                                                </Button>
                                                <Button
                                                    size="icon"
                                                    variant="ghost"
                                                    onClick={() => handleDelete(m)}
                                                    aria-label="Hapus"
                                                    className="text-destructive hover:text-destructive"
                                                >
                                                    <Trash2 className="size-4" />
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {manasik.last_page > 1 && (
                    <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                        <span className="text-muted-foreground">
                            Menampilkan {manasik.from}&ndash;{manasik.to} dari {manasik.total}
                        </span>
                        <div className="flex flex-wrap gap-1">
                            {manasik.links.map((link, i) => (
                                <Link
                                    key={i}
                                    href={link.url ?? '#'}
                                    preserveScroll
                                    className={`rounded-md border border-border px-3 py-1 ${
                                        link.active
                                            ? 'border-primary-500 bg-primary-500 text-white'
                                            : 'bg-card hover:bg-muted'
                                    } ${!link.url ? 'cursor-not-allowed opacity-40' : ''}`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}

ManasikIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Manasik', href: '/admin/manasik' },
    ],
};

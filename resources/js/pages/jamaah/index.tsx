import { Head, Link, router } from '@inertiajs/react';
import { Eye, Pencil, Plus, Search, Trash2 } from 'lucide-react';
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
import * as JamaahRoutes from '@/routes/jamaah';
import {
    
    
    STATUS_LABELS,
    STATUS_TONES
    
} from '@/types';
import type {JamaahStatus, Paginated, Jamaah} from '@/types';

type Props = {
    jamaah: Paginated<Jamaah>;
    filters: { q: string; status: string };
};

export default function JamaahIndex({ jamaah, filters }: Props) {
    const [q, setQ] = useState(filters.q ?? '');
    const [status, setStatus] = useState(filters.status ?? 'all');

    const submit = (e?: React.FormEvent) => {
        e?.preventDefault();
        router.get(
            JamaahRoutes.index().url,
            {
                q: q || undefined,
                status: status === 'all' ? undefined : status,
            },
            { preserveState: true, replace: true },
        );
    };

    const handleDelete = (j: Jamaah) => {
        if (
            !confirm(
                `Arsipkan jamaah "${j.nama_lengkap}" (${j.kode_jamaah})?`,
            )
        ) {
            return;
        }

        router.delete(JamaahRoutes.destroy(j.slug).url);
    };

    return (
        <>
            <Head title="Jamaah" />

            <div className="flex flex-1 flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-xl font-semibold sm:text-2xl">
                            Manajemen Jamaah
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Total {jamaah.total} jamaah terdata
                        </p>
                    </div>
                    <Button asChild className="w-full sm:w-auto">
                        <Link href={JamaahRoutes.create().url}>
                            <Plus className="size-4" />
                            Tambah Jamaah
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
                            placeholder="Cari nama, kode, NIK, WhatsApp..."
                            className="pl-9"
                        />
                    </div>
                    <Select
                        value={status}
                        onValueChange={(v) => {
                            setStatus(v);
                            router.get(
                                JamaahRoutes.index().url,
                                {
                                    q: q || undefined,
                                    status: v === 'all' ? undefined : v,
                                },
                                { preserveState: true, replace: true },
                            );
                        }}
                    >
                        <SelectTrigger className="sm:w-[200px]">
                            <SelectValue placeholder="Semua status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">Semua Status</SelectItem>
                            {Object.entries(STATUS_LABELS).map(([k, v]) => (
                                <SelectItem key={k} value={k}>
                                    {v}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <Button type="submit" variant="outline">
                        Cari
                    </Button>
                </form>

                <div className="overflow-hidden rounded-lg border border-border bg-card">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="bg-muted/50 text-xs text-muted-foreground">
                                <tr>
                                    <th className="px-4 py-3 text-left">
                                        Kode
                                    </th>
                                    <th className="px-4 py-3 text-left">
                                        Nama
                                    </th>
                                    <th className="px-4 py-3 text-left">
                                        Kontak
                                    </th>
                                    <th className="px-4 py-3 text-left">
                                        Status
                                    </th>
                                    <th className="px-4 py-3 text-left">
                                        Terdaftar
                                    </th>
                                    <th className="px-4 py-3 text-right">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {jamaah.data.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={6}
                                            className="px-4 py-12 text-center text-muted-foreground"
                                        >
                                            Belum ada data jamaah.
                                        </td>
                                    </tr>
                                ) : (
                                    jamaah.data.map((j) => (
                                        <tr
                                            key={j.id}
                                            className="border-t border-border/60 transition-colors hover:bg-muted/30"
                                        >
                                            <td className="px-4 py-3 font-mono text-xs">
                                                {j.kode_jamaah}
                                            </td>
                                            <td className="px-4 py-3">
                                                <div className="font-medium">
                                                    {j.nama_lengkap}
                                                </div>
                                                <div className="text-xs text-muted-foreground">
                                                    {j.jenis_kelamin === 'L'
                                                        ? 'Laki-laki'
                                                        : 'Perempuan'}
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 text-xs">
                                                {j.whatsapp ? (
                                                    <a
                                                        href={`https://wa.me/${j.whatsapp.replace(/\D/g, '')}`}
                                                        className="text-primary-600 hover:underline"
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                    >
                                                        {j.whatsapp}
                                                    </a>
                                                ) : (
                                                    <span className="text-muted-foreground">
                                                        -
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-4 py-3">
                                                <StatusBadge
                                                    tone={STATUS_TONES[j.status]}
                                                >
                                                    {STATUS_LABELS[j.status]}
                                                </StatusBadge>
                                            </td>
                                            <td className="px-4 py-3 text-xs text-muted-foreground">
                                                {formatDateShort(j.created_at)}
                                            </td>
                                            <td className="px-4 py-3">
                                                <div className="flex items-center justify-end gap-1">
                                                    <Button
                                                        size="icon"
                                                        variant="ghost"
                                                        asChild
                                                    >
                                                        <Link
                                                            href={
                                                                JamaahRoutes.show(j.slug).url
                                                            }
                                                            aria-label="Lihat detail"
                                                        >
                                                            <Eye className="size-4" />
                                                        </Link>
                                                    </Button>
                                                    <Button
                                                        size="icon"
                                                        variant="ghost"
                                                        asChild
                                                    >
                                                        <Link
                                                            href={
                                                                JamaahRoutes.edit(j.slug).url
                                                            }
                                                            aria-label="Edit"
                                                        >
                                                            <Pencil className="size-4" />
                                                        </Link>
                                                    </Button>
                                                    <Button
                                                        size="icon"
                                                        variant="ghost"
                                                        onClick={() =>
                                                            handleDelete(j)
                                                        }
                                                        aria-label="Hapus"
                                                        className="text-destructive hover:text-destructive"
                                                    >
                                                        <Trash2 className="size-4" />
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                <Pagination paginated={jamaah} />
            </div>
        </>
    );
}

function Pagination({ paginated }: { paginated: Paginated<Jamaah> }) {
    if (paginated.last_page <= 1) {
        return null;
    }

    return (
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <span className="text-muted-foreground">
                Menampilkan {paginated.from}–{paginated.to} dari{' '}
                {paginated.total}
            </span>
            <div className="flex flex-wrap gap-1">
                {paginated.links.map((link, i) => (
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
    );
}

JamaahIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Jamaah', href: '/admin/jamaah' },
    ],
};

// Suppress unused import for JamaahStatus type
export type _UnusedJamaahStatus = JamaahStatus;

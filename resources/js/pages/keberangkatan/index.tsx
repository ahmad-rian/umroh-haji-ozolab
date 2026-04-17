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
import * as KeberangkatanRoutes from '@/routes/keberangkatan';
import {
    KEBERANGKATAN_STATUS_LABELS,
    KEBERANGKATAN_STATUS_TONES,
} from '@/types';
import type {
    Keberangkatan,
    KeberangkatanStatus,
    Paginated,
} from '@/types';

type Props = {
    keberangkatan: Paginated<Keberangkatan>;
    filters: { q: string; status: string };
};

export default function KeberangkatanIndex({
    keberangkatan,
    filters,
}: Props) {
    const [q, setQ] = useState(filters.q ?? '');
    const [status, setStatus] = useState(filters.status ?? 'all');

    const submit = (e?: React.FormEvent) => {
        e?.preventDefault();
        router.get(
            KeberangkatanRoutes.index().url,
            {
                q: q || undefined,
                status: status === 'all' ? undefined : status,
            },
            { preserveState: true, replace: true },
        );
    };

    const handleDelete = (k: Keberangkatan) => {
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
            <Head title="Keberangkatan" />

            <div className="flex flex-1 flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-xl font-semibold sm:text-2xl">
                            Manajemen Keberangkatan
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Total {keberangkatan.total} grup keberangkatan
                        </p>
                    </div>
                    <Button asChild className="w-full sm:w-auto">
                        <Link href={KeberangkatanRoutes.create().url}>
                            <Plus className="size-4" />
                            Tambah Keberangkatan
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
                            placeholder="Cari nama grup, kode..."
                            className="pl-9"
                        />
                    </div>
                    <Select
                        value={status}
                        onValueChange={(v) => {
                            setStatus(v);
                            router.get(
                                KeberangkatanRoutes.index().url,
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
                            {Object.entries(KEBERANGKATAN_STATUS_LABELS).map(
                                ([k, v]) => (
                                    <SelectItem key={k} value={k}>
                                        {v}
                                    </SelectItem>
                                ),
                            )}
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
                                        Nama Grup
                                    </th>
                                    <th className="px-4 py-3 text-left">
                                        Paket
                                    </th>
                                    <th className="px-4 py-3 text-left">
                                        Tanggal
                                    </th>
                                    <th className="px-4 py-3 text-left">
                                        Kuota
                                    </th>
                                    <th className="px-4 py-3 text-left">
                                        Status
                                    </th>
                                    <th className="px-4 py-3 text-right">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {keberangkatan.data.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={7}
                                            className="px-4 py-12 text-center text-muted-foreground"
                                        >
                                            Belum ada data keberangkatan.
                                        </td>
                                    </tr>
                                ) : (
                                    keberangkatan.data.map((k) => {
                                        const progressPercent =
                                            k.kuota > 0
                                                ? Math.round(
                                                      (k.terisi / k.kuota) *
                                                          100,
                                                  )
                                                : 0;

                                        return (
                                            <tr
                                                key={k.id}
                                                className="border-t border-border/60 transition-colors hover:bg-muted/30"
                                            >
                                                <td className="px-4 py-3 font-mono text-xs">
                                                    {k.kode_keberangkatan}
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="font-medium">
                                                        {k.nama_grup}
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3 text-xs">
                                                    {k.paket ? (
                                                        <span>
                                                            {
                                                                k.paket
                                                                    .nama_paket
                                                            }
                                                        </span>
                                                    ) : (
                                                        <span className="text-muted-foreground">
                                                            -
                                                        </span>
                                                    )}
                                                </td>
                                                <td className="px-4 py-3 text-xs">
                                                    {formatDateShort(
                                                        k.tanggal_berangkat,
                                                    )}{' '}
                                                    -{' '}
                                                    {formatDateShort(
                                                        k.tanggal_pulang,
                                                    )}
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="flex items-center gap-2">
                                                        <div className="h-2 w-20 rounded-full bg-muted">
                                                            <div
                                                                className="h-2 rounded-full bg-primary-500"
                                                                style={{
                                                                    width: `${progressPercent}%`,
                                                                }}
                                                            />
                                                        </div>
                                                        <span className="text-xs text-muted-foreground">
                                                            {k.terisi}/
                                                            {k.kuota}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <StatusBadge
                                                        tone={
                                                            KEBERANGKATAN_STATUS_TONES[
                                                                k.status
                                                            ]
                                                        }
                                                    >
                                                        {
                                                            KEBERANGKATAN_STATUS_LABELS[
                                                                k.status
                                                            ]
                                                        }
                                                    </StatusBadge>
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
                                                                    KeberangkatanRoutes.show(
                                                                        k.slug,
                                                                    ).url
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
                                                                    KeberangkatanRoutes.edit(
                                                                        k.slug,
                                                                    ).url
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
                                                                handleDelete(k)
                                                            }
                                                            aria-label="Hapus"
                                                            className="text-destructive hover:text-destructive"
                                                        >
                                                            <Trash2 className="size-4" />
                                                        </Button>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                <Pagination paginated={keberangkatan} />
            </div>
        </>
    );
}

function Pagination({
    paginated,
}: {
    paginated: Paginated<Keberangkatan>;
}) {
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

KeberangkatanIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Keberangkatan', href: '/admin/keberangkatan' },
    ],
};

// Suppress unused import for KeberangkatanStatus type
export type _UnusedKeberangkatanStatus = KeberangkatanStatus;

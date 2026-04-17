import { Head, Link, router } from '@inertiajs/react';
import { Eye, Pencil, Plane, Plus, Search, Trash2 } from 'lucide-react';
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
import { formatDateTime } from '@/lib/timezone';
import * as PenerbanganRoutes from '@/routes/penerbangan';
import { PENERBANGAN_TIPE_LABELS, PENERBANGAN_TIPE_TONES } from '@/types';
import type { Paginated, Penerbangan, PenerbanganTipe } from '@/types';

type Props = {
    penerbangan: Paginated<Penerbangan>;
    filters: { q: string; tipe: string };
};

export default function PenerbanganIndex({ penerbangan, filters }: Props) {
    const [q, setQ] = useState(filters.q ?? '');
    const [tipe, setTipe] = useState(filters.tipe ?? 'all');

    const submit = (e?: React.FormEvent) => {
        e?.preventDefault();
        router.get(
            PenerbanganRoutes.index().url,
            {
                q: q || undefined,
                tipe: tipe === 'all' ? undefined : tipe,
            },
            { preserveState: true, replace: true },
        );
    };

    const handleDelete = (p: Penerbangan) => {
        if (
            !confirm(
                `Arsipkan penerbangan "${p.nomor_penerbangan}" (${p.rute})?`,
            )
        ) {
            return;
        }

        router.delete(PenerbanganRoutes.destroy(p.slug).url);
    };

    return (
        <>
            <Head title="Penerbangan" />

            <div className="flex flex-1 flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-xl font-semibold sm:text-2xl">
                            Manajemen Penerbangan
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Total {penerbangan.total} penerbangan
                        </p>
                    </div>
                    <Button asChild className="w-full sm:w-auto">
                        <Link href={PenerbanganRoutes.create().url}>
                            <Plus className="size-4" />
                            Tambah Penerbangan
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
                            placeholder="Cari nomor penerbangan, maskapai, rute..."
                            className="pl-9"
                        />
                    </div>
                    <Select
                        value={tipe}
                        onValueChange={(v) => {
                            setTipe(v);
                            router.get(
                                PenerbanganRoutes.index().url,
                                {
                                    q: q || undefined,
                                    tipe: v === 'all' ? undefined : v,
                                },
                                { preserveState: true, replace: true },
                            );
                        }}
                    >
                        <SelectTrigger className="sm:w-[200px]">
                            <SelectValue placeholder="Semua tipe" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">Semua Tipe</SelectItem>
                            {Object.entries(PENERBANGAN_TIPE_LABELS).map(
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
                                        No. Penerbangan
                                    </th>
                                    <th className="px-4 py-3 text-left">
                                        Maskapai
                                    </th>
                                    <th className="px-4 py-3 text-left">
                                        Rute
                                    </th>
                                    <th className="px-4 py-3 text-left">
                                        Tipe
                                    </th>
                                    <th className="px-4 py-3 text-left">
                                        Keberangkatan
                                    </th>
                                    <th className="px-4 py-3 text-left">
                                        Jadwal
                                    </th>
                                    <th className="px-4 py-3 text-right">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {penerbangan.data.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={7}
                                            className="px-4 py-12 text-center text-muted-foreground"
                                        >
                                            <Plane className="mx-auto mb-2 size-8 opacity-40" />
                                            Belum ada data penerbangan.
                                        </td>
                                    </tr>
                                ) : (
                                    penerbangan.data.map((p) => (
                                        <tr
                                            key={p.id}
                                            className="border-t border-border/60 transition-colors hover:bg-muted/30"
                                        >
                                            <td className="px-4 py-3 font-mono text-xs font-medium">
                                                {p.nomor_penerbangan}
                                            </td>
                                            <td className="px-4 py-3">
                                                {p.maskapai}
                                            </td>
                                            <td className="px-4 py-3 font-mono text-xs">
                                                {p.rute}
                                            </td>
                                            <td className="px-4 py-3">
                                                <StatusBadge
                                                    tone={
                                                        PENERBANGAN_TIPE_TONES[
                                                            p.tipe as PenerbanganTipe
                                                        ]
                                                    }
                                                >
                                                    {
                                                        PENERBANGAN_TIPE_LABELS[
                                                            p.tipe as PenerbanganTipe
                                                        ]
                                                    }
                                                </StatusBadge>
                                            </td>
                                            <td className="px-4 py-3 text-xs">
                                                {p.keberangkatan ? (
                                                    <span>
                                                        {
                                                            p.keberangkatan
                                                                .nama_grup
                                                        }
                                                    </span>
                                                ) : (
                                                    <span className="text-muted-foreground">
                                                        -
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-4 py-3 text-xs">
                                                {formatDateTime(
                                                    p.jadwal_berangkat,
                                                )}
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
                                                                PenerbanganRoutes.show(
                                                                    p.slug,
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
                                                                PenerbanganRoutes.edit(
                                                                    p.slug,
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
                                                            handleDelete(p)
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

                <Pagination paginated={penerbangan} />
            </div>
        </>
    );
}

function Pagination({
    paginated,
}: {
    paginated: Paginated<Penerbangan>;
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

PenerbanganIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Penerbangan', href: '/admin/penerbangan' },
    ],
};

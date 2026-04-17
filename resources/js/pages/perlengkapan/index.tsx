import { Head, Link, router } from '@inertiajs/react';
import { Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { CurrencyDisplay } from '@/components/currency-display';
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
import * as PerlengkapanRoutes from '@/routes/perlengkapan';
import type { Paginated, Perlengkapan } from '@/types';

type Props = {
    perlengkapan: Paginated<Perlengkapan>;
    filters: { q: string; is_active: string };
};

export default function PerlengkapanIndex({ perlengkapan, filters }: Props) {
    const [q, setQ] = useState(filters.q ?? '');
    const [isActive, setIsActive] = useState(filters.is_active ?? 'all');

    const submit = (e?: React.FormEvent) => {
        e?.preventDefault();
        router.get(
            PerlengkapanRoutes.index().url,
            {
                q: q || undefined,
                is_active: isActive === 'all' ? undefined : isActive,
            },
            { preserveState: true, replace: true },
        );
    };

    const handleDelete = (p: Perlengkapan) => {
        if (!confirm(`Arsipkan perlengkapan "${p.nama_item}"?`)) {
            return;
        }

        router.delete(PerlengkapanRoutes.destroy(p.slug).url);
    };

    return (
        <>
            <Head title="Perlengkapan" />

            <div className="flex flex-1 flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-xl font-semibold sm:text-2xl">
                            Manajemen Perlengkapan
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Total {perlengkapan.total} item perlengkapan
                        </p>
                    </div>
                    <Button asChild className="w-full sm:w-auto">
                        <Link href={PerlengkapanRoutes.create().url}>
                            <Plus className="size-4" />
                            Tambah Perlengkapan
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
                            placeholder="Cari nama item..."
                            className="pl-9"
                        />
                    </div>
                    <Select
                        value={isActive}
                        onValueChange={(v) => {
                            setIsActive(v);
                            router.get(
                                PerlengkapanRoutes.index().url,
                                {
                                    q: q || undefined,
                                    is_active: v === 'all' ? undefined : v,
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
                            <SelectItem value="1">Aktif</SelectItem>
                            <SelectItem value="0">Tidak Aktif</SelectItem>
                        </SelectContent>
                    </Select>
                    <Button type="submit" variant="outline">
                        Cari
                    </Button>
                </form>

                {perlengkapan.data.length === 0 ? (
                    <div className="rounded-lg border border-dashed border-border p-12 text-center text-muted-foreground">
                        Belum ada perlengkapan.
                    </div>
                ) : (
                    <div className="overflow-x-auto rounded-lg border border-border">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-border bg-muted/50">
                                    <th className="px-4 py-3 text-left font-medium">Nama Item</th>
                                    <th className="px-4 py-3 text-right font-medium">Harga</th>
                                    <th className="px-4 py-3 text-right font-medium">Stok</th>
                                    <th className="px-4 py-3 text-center font-medium">Status</th>
                                    <th className="px-4 py-3 text-right font-medium">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {perlengkapan.data.map((p) => (
                                    <tr
                                        key={p.id}
                                        className="border-b border-border/60 transition-colors hover:bg-muted/30"
                                    >
                                        <td className="px-4 py-3">
                                            <Link
                                                href={PerlengkapanRoutes.show(p.slug).url}
                                                className="font-medium hover:underline"
                                            >
                                                {p.nama_item}
                                            </Link>
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <CurrencyDisplay amount={Number(p.harga)} />
                                        </td>
                                        <td className="px-4 py-3 text-right tabular-nums">
                                            {p.stok}
                                        </td>
                                        <td className="px-4 py-3 text-center">
                                            <StatusBadge tone={p.is_active ? 'success' : 'neutral'}>
                                                {p.is_active ? 'Aktif' : 'Tidak Aktif'}
                                            </StatusBadge>
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center justify-end gap-1">
                                                <Button size="icon" variant="ghost" asChild>
                                                    <Link
                                                        href={PerlengkapanRoutes.edit(p.slug).url}
                                                        aria-label="Edit"
                                                    >
                                                        <Pencil className="size-4" />
                                                    </Link>
                                                </Button>
                                                <Button
                                                    size="icon"
                                                    variant="ghost"
                                                    onClick={() => handleDelete(p)}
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

                <Pagination paginated={perlengkapan} />
            </div>
        </>
    );
}

function Pagination({ paginated }: { paginated: Paginated<Perlengkapan> }) {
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

PerlengkapanIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Perlengkapan', href: '/admin/perlengkapan' },
    ],
};

import { Head, Link, router } from '@inertiajs/react';
import { Mail, Pencil, Phone, Plus, Search, Trash2 } from 'lucide-react';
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
import * as PembimbingRoutes from '@/routes/pembimbing';
import {
    PEMBIMBING_TIPE_LABELS,
    PEMBIMBING_TIPE_TONES,
} from '@/types';
import type { Paginated, Pembimbing, PembimbingTipe } from '@/types';

type Props = {
    pembimbing: Paginated<Pembimbing>;
    filters: { q: string; tipe: string };
};

export default function PembimbingIndex({ pembimbing, filters }: Props) {
    const [q, setQ] = useState(filters.q ?? '');
    const [tipe, setTipe] = useState(filters.tipe ?? 'all');

    const submit = (e?: React.FormEvent) => {
        e?.preventDefault();
        router.get(
            PembimbingRoutes.index().url,
            {
                q: q || undefined,
                tipe: tipe === 'all' ? undefined : tipe,
            },
            { preserveState: true, replace: true },
        );
    };

    const handleDelete = (p: Pembimbing) => {
        if (!confirm(`Arsipkan pembimbing "${p.nama}"?`)) {
            return;
        }

        router.delete(PembimbingRoutes.destroy(p.slug).url);
    };

    return (
        <>
            <Head title="Pembimbing" />

            <div className="flex flex-1 flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-xl font-semibold sm:text-2xl">
                            Manajemen Pembimbing
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Total {pembimbing.total} pembimbing terdata
                        </p>
                    </div>
                    <Button asChild className="w-full sm:w-auto">
                        <Link href={PembimbingRoutes.create().url}>
                            <Plus className="size-4" />
                            Tambah Pembimbing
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
                            placeholder="Cari nama, email, WhatsApp..."
                            className="pl-9"
                        />
                    </div>
                    <Select
                        value={tipe}
                        onValueChange={(v) => {
                            setTipe(v);
                            router.get(
                                PembimbingRoutes.index().url,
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
                            {Object.entries(PEMBIMBING_TIPE_LABELS).map(([k, v]) => (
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

                {pembimbing.data.length === 0 ? (
                    <div className="rounded-lg border border-dashed border-border p-12 text-center text-muted-foreground">
                        Belum ada pembimbing.
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {pembimbing.data.map((p) => (
                            <div
                                key={p.id}
                                className="overflow-hidden rounded-lg border border-border bg-card transition-colors hover:bg-muted/30"
                            >
                                <div className="flex items-start gap-4 p-4">
                                    <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted">
                                        {p.foto ? (
                                            <img
                                                src={`/storage/${p.foto}`}
                                                alt={p.nama}
                                                className="size-full object-cover"
                                            />
                                        ) : (
                                            <span className="text-lg font-semibold text-muted-foreground">
                                                {p.nama.charAt(0).toUpperCase()}
                                            </span>
                                        )}
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <Link
                                            href={PembimbingRoutes.show(p.slug).url}
                                            className="font-medium hover:underline"
                                        >
                                            {p.nama}
                                        </Link>
                                        <div className="mt-1 flex flex-wrap items-center gap-1.5">
                                            <StatusBadge tone={PEMBIMBING_TIPE_TONES[p.tipe]}>
                                                {PEMBIMBING_TIPE_LABELS[p.tipe]}
                                            </StatusBadge>
                                            {!p.is_active && (
                                                <StatusBadge tone="neutral">
                                                    Tidak Aktif
                                                </StatusBadge>
                                            )}
                                        </div>
                                        <div className="mt-2 space-y-0.5 text-xs text-muted-foreground">
                                            {p.telepon && (
                                                <div className="flex items-center gap-1.5">
                                                    <Phone className="size-3" />
                                                    {p.telepon}
                                                </div>
                                            )}
                                            {p.whatsapp && (
                                                <div className="flex items-center gap-1.5">
                                                    <Phone className="size-3" />
                                                    <a
                                                        href={`https://wa.me/${p.whatsapp.replace(/\D/g, '')}`}
                                                        className="text-primary-600 hover:underline"
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                    >
                                                        {p.whatsapp}
                                                    </a>
                                                </div>
                                            )}
                                            {p.email && (
                                                <div className="flex items-center gap-1.5">
                                                    <Mail className="size-3" />
                                                    {p.email}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center justify-end gap-1 border-t border-border/60 px-4 py-2">
                                    <Button size="icon" variant="ghost" asChild>
                                        <Link
                                            href={PembimbingRoutes.edit(p.slug).url}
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
                            </div>
                        ))}
                    </div>
                )}

                <Pagination paginated={pembimbing} />
            </div>
        </>
    );
}

function Pagination({ paginated }: { paginated: Paginated<Pembimbing> }) {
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

PembimbingIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Pembimbing', href: '/admin/pembimbing' },
    ],
};

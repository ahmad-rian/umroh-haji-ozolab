import { Head, Link, router } from '@inertiajs/react';
import { Eye, Pencil, Plus, Search, Trash2 } from 'lucide-react';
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
import { formatDateShort } from '@/lib/timezone';
import * as PembayaranRoutes from '@/routes/pembayaran';
import {
    PEMBAYARAN_STATUS_LABELS,
    PEMBAYARAN_STATUS_TONES,
    PEMBAYARAN_TIPE_LABELS,
    PEMBAYARAN_METODE_LABELS,
} from '@/types';
import type { Pembayaran, PembayaranStatus, PembayaranTipe, Paginated } from '@/types';

type Props = {
    pembayaran: Paginated<Pembayaran>;
    filters: { q: string; status: string; tipe: string };
};

export default function PembayaranIndex({ pembayaran, filters }: Props) {
    const [q, setQ] = useState(filters.q ?? '');
    const [status, setStatus] = useState(filters.status ?? 'all');
    const [tipe, setTipe] = useState(filters.tipe ?? 'all');

    const applyFilters = (overrides: Record<string, string | undefined> = {}) => {
        const params: Record<string, string | undefined> = {
            q: q || undefined,
            status: status === 'all' ? undefined : status,
            tipe: tipe === 'all' ? undefined : tipe,
            ...overrides,
        };
        router.get(PembayaranRoutes.index().url, params, {
            preserveState: true,
            replace: true,
        });
    };

    const submit = (e?: React.FormEvent) => {
        e?.preventDefault();
        applyFilters();
    };

    const handleDelete = (p: Pembayaran) => {
        if (!confirm(`Arsipkan pembayaran "${p.kode_pembayaran}"?`)) {
            return;
        }
        router.delete(PembayaranRoutes.destroy(p.kode_pembayaran).url);
    };

    return (
        <>
            <Head title="Pembayaran" />

            <div className="flex flex-1 flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-xl font-semibold sm:text-2xl">
                            Manajemen Pembayaran
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Total {pembayaran.total} pembayaran
                        </p>
                    </div>
                    <Button asChild className="w-full sm:w-auto">
                        <Link href={PembayaranRoutes.create().url}>
                            <Plus className="size-4" />
                            Tambah Pembayaran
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
                            placeholder="Cari kode, pendaftaran, jamaah..."
                            className="pl-9"
                        />
                    </div>
                    <Select
                        value={status}
                        onValueChange={(v) => {
                            setStatus(v);
                            applyFilters({ status: v === 'all' ? undefined : v });
                        }}
                    >
                        <SelectTrigger className="sm:w-[180px]">
                            <SelectValue placeholder="Semua status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">Semua Status</SelectItem>
                            {Object.entries(PEMBAYARAN_STATUS_LABELS).map(([k, v]) => (
                                <SelectItem key={k} value={k}>
                                    {v}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <Select
                        value={tipe}
                        onValueChange={(v) => {
                            setTipe(v);
                            applyFilters({ tipe: v === 'all' ? undefined : v });
                        }}
                    >
                        <SelectTrigger className="sm:w-[160px]">
                            <SelectValue placeholder="Semua tipe" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">Semua Tipe</SelectItem>
                            {Object.entries(PEMBAYARAN_TIPE_LABELS).map(([k, v]) => (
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
                                    <th className="px-4 py-3 text-left">Kode</th>
                                    <th className="px-4 py-3 text-left">Jamaah / Pendaftaran</th>
                                    <th className="px-4 py-3 text-left">Tipe</th>
                                    <th className="px-4 py-3 text-right">Jumlah</th>
                                    <th className="px-4 py-3 text-left">Metode</th>
                                    <th className="px-4 py-3 text-left">Status</th>
                                    <th className="px-4 py-3 text-left">Tanggal</th>
                                    <th className="px-4 py-3 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pembayaran.data.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={8}
                                            className="px-4 py-12 text-center text-muted-foreground"
                                        >
                                            Belum ada data pembayaran.
                                        </td>
                                    </tr>
                                ) : (
                                    pembayaran.data.map((p) => (
                                        <tr
                                            key={p.id}
                                            className="border-t border-border/60 transition-colors hover:bg-muted/30"
                                        >
                                            <td className="px-4 py-3 font-mono text-xs">
                                                {p.kode_pembayaran}
                                            </td>
                                            <td className="px-4 py-3">
                                                <div className="font-medium">
                                                    {p.pendaftaran?.jamaah?.nama_lengkap ?? '-'}
                                                </div>
                                                <div className="text-xs text-muted-foreground">
                                                    {p.pendaftaran?.nomor_pendaftaran}
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 text-xs">
                                                {PEMBAYARAN_TIPE_LABELS[p.tipe]}
                                            </td>
                                            <td className="px-4 py-3 text-right">
                                                <CurrencyDisplay amount={Number(p.jumlah)} />
                                            </td>
                                            <td className="px-4 py-3 text-xs">
                                                {PEMBAYARAN_METODE_LABELS[p.metode]}
                                            </td>
                                            <td className="px-4 py-3">
                                                <StatusBadge tone={PEMBAYARAN_STATUS_TONES[p.status]}>
                                                    {PEMBAYARAN_STATUS_LABELS[p.status]}
                                                </StatusBadge>
                                            </td>
                                            <td className="px-4 py-3 text-xs text-muted-foreground">
                                                {formatDateShort(p.tanggal_bayar)}
                                            </td>
                                            <td className="px-4 py-3">
                                                <div className="flex items-center justify-end gap-1">
                                                    <Button size="icon" variant="ghost" asChild>
                                                        <Link
                                                            href={PembayaranRoutes.show(p.kode_pembayaran).url}
                                                            aria-label="Lihat detail"
                                                        >
                                                            <Eye className="size-4" />
                                                        </Link>
                                                    </Button>
                                                    <Button size="icon" variant="ghost" asChild>
                                                        <Link
                                                            href={PembayaranRoutes.edit(p.kode_pembayaran).url}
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
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                <Pagination paginated={pembayaran} />
            </div>
        </>
    );
}

function Pagination({ paginated }: { paginated: Paginated<Pembayaran> }) {
    if (paginated.last_page <= 1) {
        return null;
    }

    return (
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <span className="text-muted-foreground">
                Menampilkan {paginated.from}--{paginated.to} dari{' '}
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

PembayaranIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Pembayaran', href: '/admin/pembayaran' },
    ],
};

// Suppress unused imports for types
export type _UnusedPembayaranStatus = PembayaranStatus;
export type _UnusedPembayaranTipe = PembayaranTipe;

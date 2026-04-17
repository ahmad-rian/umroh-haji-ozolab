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
import * as DokumenRoutes from '@/routes/dokumen';
import {
    DOKUMEN_TIPE_LABELS,
    DOKUMEN_STATUS_LABELS,
    DOKUMEN_STATUS_TONES,
} from '@/types';
import type { DokumenJamaah, DokumenTipe, DokumenStatus, Paginated } from '@/types';

type Props = {
    dokumen: Paginated<DokumenJamaah>;
    filters: { q: string; tipe_dokumen: string; status: string };
};

function isExpiringSoon(tanggal: string | null): boolean {
    if (!tanggal) {
        return false;
    }
    const expiry = new Date(tanggal);
    const sevenMonths = new Date();
    sevenMonths.setMonth(sevenMonths.getMonth() + 7);
    return expiry < sevenMonths;
}

export default function DokumenIndex({ dokumen, filters }: Props) {
    const [q, setQ] = useState(filters.q ?? '');
    const [tipeDokumen, setTipeDokumen] = useState(filters.tipe_dokumen ?? 'all');
    const [status, setStatus] = useState(filters.status ?? 'all');

    const applyFilters = (overrides: Record<string, string | undefined> = {}) => {
        const params: Record<string, string | undefined> = {
            q: q || undefined,
            tipe_dokumen: tipeDokumen === 'all' ? undefined : tipeDokumen,
            status: status === 'all' ? undefined : status,
            ...overrides,
        };
        router.get(DokumenRoutes.index().url, params, {
            preserveState: true,
            replace: true,
        });
    };

    const submit = (e?: React.FormEvent) => {
        e?.preventDefault();
        applyFilters();
    };

    const handleDelete = (d: DokumenJamaah) => {
        if (!confirm(`Arsipkan dokumen ${DOKUMEN_TIPE_LABELS[d.tipe_dokumen]} milik ${d.jamaah?.nama_lengkap}?`)) {
            return;
        }
        router.delete(DokumenRoutes.destroy(d.id).url);
    };

    return (
        <>
            <Head title="Dokumen & Visa" />

            <div className="flex flex-1 flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-xl font-semibold sm:text-2xl">
                            Dokumen & Visa
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Total {dokumen.total} dokumen terdata
                        </p>
                    </div>
                    <Button asChild className="w-full sm:w-auto">
                        <Link href={DokumenRoutes.create().url}>
                            <Plus className="size-4" />
                            Tambah Dokumen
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
                            placeholder="Cari nama jamaah, kode, nomor dokumen..."
                            className="pl-9"
                        />
                    </div>
                    <Select
                        value={tipeDokumen}
                        onValueChange={(v) => {
                            setTipeDokumen(v);
                            applyFilters({ tipe_dokumen: v === 'all' ? undefined : v });
                        }}
                    >
                        <SelectTrigger className="sm:w-[200px]">
                            <SelectValue placeholder="Semua tipe" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">Semua Tipe</SelectItem>
                            {Object.entries(DOKUMEN_TIPE_LABELS).map(([k, v]) => (
                                <SelectItem key={k} value={k}>
                                    {v}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <Select
                        value={status}
                        onValueChange={(v) => {
                            setStatus(v);
                            applyFilters({ status: v === 'all' ? undefined : v });
                        }}
                    >
                        <SelectTrigger className="sm:w-[200px]">
                            <SelectValue placeholder="Semua status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">Semua Status</SelectItem>
                            {Object.entries(DOKUMEN_STATUS_LABELS).map(([k, v]) => (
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
                                    <th className="px-4 py-3 text-left">Jamaah</th>
                                    <th className="px-4 py-3 text-left">Tipe Dokumen</th>
                                    <th className="px-4 py-3 text-left">Nomor</th>
                                    <th className="px-4 py-3 text-left">Status</th>
                                    <th className="px-4 py-3 text-left">Kadaluarsa</th>
                                    <th className="px-4 py-3 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {dokumen.data.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={6}
                                            className="px-4 py-12 text-center text-muted-foreground"
                                        >
                                            Belum ada data dokumen.
                                        </td>
                                    </tr>
                                ) : (
                                    dokumen.data.map((d) => (
                                        <tr
                                            key={d.id}
                                            className="border-t border-border/60 transition-colors hover:bg-muted/30"
                                        >
                                            <td className="px-4 py-3">
                                                <div className="font-medium">
                                                    {d.jamaah?.nama_lengkap ?? '-'}
                                                </div>
                                                <div className="font-mono text-xs text-muted-foreground">
                                                    {d.jamaah?.kode_jamaah}
                                                </div>
                                            </td>
                                            <td className="px-4 py-3">
                                                {DOKUMEN_TIPE_LABELS[d.tipe_dokumen]}
                                            </td>
                                            <td className="px-4 py-3 font-mono text-xs">
                                                {d.nomor_dokumen || (
                                                    <span className="text-muted-foreground">-</span>
                                                )}
                                            </td>
                                            <td className="px-4 py-3">
                                                <StatusBadge tone={DOKUMEN_STATUS_TONES[d.status]}>
                                                    {DOKUMEN_STATUS_LABELS[d.status]}
                                                </StatusBadge>
                                            </td>
                                            <td className="px-4 py-3 text-xs">
                                                {d.tanggal_kadaluarsa ? (
                                                    <span
                                                        className={
                                                            isExpiringSoon(d.tanggal_kadaluarsa)
                                                                ? 'font-semibold text-red-600'
                                                                : ''
                                                        }
                                                    >
                                                        {formatDateShort(d.tanggal_kadaluarsa)}
                                                    </span>
                                                ) : (
                                                    <span className="text-muted-foreground">-</span>
                                                )}
                                            </td>
                                            <td className="px-4 py-3">
                                                <div className="flex items-center justify-end gap-1">
                                                    <Button size="icon" variant="ghost" asChild>
                                                        <Link
                                                            href={DokumenRoutes.show(d.id).url}
                                                            aria-label="Lihat detail"
                                                        >
                                                            <Eye className="size-4" />
                                                        </Link>
                                                    </Button>
                                                    <Button size="icon" variant="ghost" asChild>
                                                        <Link
                                                            href={DokumenRoutes.edit(d.id).url}
                                                            aria-label="Edit"
                                                        >
                                                            <Pencil className="size-4" />
                                                        </Link>
                                                    </Button>
                                                    <Button
                                                        size="icon"
                                                        variant="ghost"
                                                        onClick={() => handleDelete(d)}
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

                <Pagination paginated={dokumen} />
            </div>
        </>
    );
}

function Pagination({ paginated }: { paginated: Paginated<DokumenJamaah> }) {
    if (paginated.last_page <= 1) {
        return null;
    }

    return (
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <span className="text-muted-foreground">
                Menampilkan {paginated.from}–{paginated.to} dari {paginated.total}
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

DokumenIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Dokumen & Visa', href: '/admin/dokumen' },
    ],
};

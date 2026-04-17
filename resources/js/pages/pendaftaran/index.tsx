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
import * as PendaftaranRoutes from '@/routes/pendaftaran';
import {
    PENDAFTARAN_STATUS_LABELS,
    PENDAFTARAN_STATUS_TONES,
} from '@/types';
import type { Paginated, Pendaftaran, PendaftaranStatus } from '@/types';

type Props = {
    pendaftaran: Paginated<Pendaftaran>;
    filters: { q: string; status: string };
};

export default function PendaftaranIndex({ pendaftaran, filters }: Props) {
    const [q, setQ] = useState(filters.q ?? '');
    const [status, setStatus] = useState(filters.status ?? 'all');

    const submit = (e?: React.FormEvent) => {
        e?.preventDefault();
        router.get(
            PendaftaranRoutes.index().url,
            {
                q: q || undefined,
                status: status === 'all' ? undefined : status,
            },
            { preserveState: true, replace: true },
        );
    };

    const handleDelete = (p: Pendaftaran) => {
        if (
            !confirm(
                `Arsipkan pendaftaran "${p.nomor_pendaftaran}"?`,
            )
        ) {
            return;
        }

        router.delete(PendaftaranRoutes.destroy(p.slug).url);
    };

    return (
        <>
            <Head title="Pendaftaran" />

            <div className="flex flex-1 flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-xl font-semibold sm:text-2xl">
                            Manajemen Pendaftaran
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Total {pendaftaran.total} pendaftaran
                        </p>
                    </div>
                    <Button asChild className="w-full sm:w-auto">
                        <Link href={PendaftaranRoutes.create().url}>
                            <Plus className="size-4" />
                            Tambah Pendaftaran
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
                            placeholder="Cari nomor pendaftaran, nama jamaah..."
                            className="pl-9"
                        />
                    </div>
                    <Select
                        value={status}
                        onValueChange={(v) => {
                            setStatus(v);
                            router.get(
                                PendaftaranRoutes.index().url,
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
                            {(
                                Object.entries(PENDAFTARAN_STATUS_LABELS) as [
                                    PendaftaranStatus,
                                    string,
                                ][]
                            ).map(([k, v]) => (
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
                                        Nomor
                                    </th>
                                    <th className="px-4 py-3 text-left">
                                        Jamaah
                                    </th>
                                    <th className="px-4 py-3 text-left">
                                        Paket
                                    </th>
                                    <th className="px-4 py-3 text-left">
                                        Status
                                    </th>
                                    <th className="px-4 py-3 text-right">
                                        Total
                                    </th>
                                    <th className="px-4 py-3 text-right">
                                        Sisa
                                    </th>
                                    <th className="px-4 py-3 text-right">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {pendaftaran.data.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={7}
                                            className="px-4 py-12 text-center text-muted-foreground"
                                        >
                                            Belum ada data pendaftaran.
                                        </td>
                                    </tr>
                                ) : (
                                    pendaftaran.data.map((p) => (
                                        <tr
                                            key={p.id}
                                            className="border-t border-border/60 transition-colors hover:bg-muted/30"
                                        >
                                            <td className="px-4 py-3 font-mono text-xs">
                                                {p.nomor_pendaftaran}
                                            </td>
                                            <td className="px-4 py-3">
                                                <div className="font-medium">
                                                    {p.jamaah?.nama_lengkap ??
                                                        '-'}
                                                </div>
                                                <div className="text-xs text-muted-foreground">
                                                    {p.jamaah?.kode_jamaah}
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 text-xs">
                                                {p.paket?.nama_paket ?? '-'}
                                            </td>
                                            <td className="px-4 py-3">
                                                <StatusBadge
                                                    tone={
                                                        PENDAFTARAN_STATUS_TONES[
                                                            p.status
                                                        ]
                                                    }
                                                >
                                                    {
                                                        PENDAFTARAN_STATUS_LABELS[
                                                            p.status
                                                        ]
                                                    }
                                                </StatusBadge>
                                            </td>
                                            <td className="px-4 py-3 text-right">
                                                <CurrencyDisplay
                                                    amount={Number(
                                                        p.total_harga,
                                                    )}
                                                />
                                            </td>
                                            <td className="px-4 py-3 text-right">
                                                <CurrencyDisplay
                                                    amount={Number(
                                                        p.sisa_tagihan,
                                                    )}
                                                    className={
                                                        Number(
                                                            p.sisa_tagihan,
                                                        ) > 0
                                                            ? 'text-red-600 dark:text-red-400'
                                                            : 'text-primary-600'
                                                    }
                                                />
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
                                                                PendaftaranRoutes.show(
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
                                                                PendaftaranRoutes.edit(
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

                <Pagination paginated={pendaftaran} />
            </div>
        </>
    );
}

function Pagination({ paginated }: { paginated: Paginated<Pendaftaran> }) {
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

PendaftaranIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Pendaftaran', href: '/admin/pendaftaran' },
    ],
};

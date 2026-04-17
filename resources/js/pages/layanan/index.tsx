import { Head, Link, router } from '@inertiajs/react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { CurrencyDisplay } from '@/components/currency-display';
import { LucideIcon } from '@/components/icon-picker';
import { StatusBadge } from '@/components/status-badge';
import { Button } from '@/components/ui/button';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import * as LayananRoutes from '@/routes/layanan';
import { LAYANAN_KATEGORI_LABELS   } from '@/types';
import type {Layanan, Paginated} from '@/types';

type Props = {
    layanan: Paginated<Layanan>;
    filters: { kategori: string };
};

export default function LayananIndex({ layanan, filters }: Props) {
    const handleDelete = (l: Layanan) => {
        if (!confirm(`Arsipkan layanan "${l.nama}"?`)) {
return;
}

        router.delete(LayananRoutes.destroy(l.slug).url);
    };

    return (
        <>
            <Head title="Layanan" />

            <div className="flex flex-1 flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-xl font-semibold sm:text-2xl">
                            Layanan Tambahan
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {layanan.total} layanan tersedia
                        </p>
                    </div>
                    <Button asChild className="w-full sm:w-auto">
                        <Link href={LayananRoutes.create().url}>
                            <Plus className="size-4" />
                            Tambah Layanan
                        </Link>
                    </Button>
                </div>

                <div>
                    <Select
                        value={filters.kategori || 'all'}
                        onValueChange={(v) =>
                            router.get(
                                LayananRoutes.index().url,
                                { kategori: v === 'all' ? undefined : v },
                                { preserveState: true, replace: true },
                            )
                        }
                    >
                        <SelectTrigger className="w-full sm:w-[240px]">
                            <SelectValue placeholder="Filter kategori" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">Semua Kategori</SelectItem>
                            {Object.entries(LAYANAN_KATEGORI_LABELS).map(
                                ([k, v]) => (
                                    <SelectItem key={k} value={k}>
                                        {v}
                                    </SelectItem>
                                ),
                            )}
                        </SelectContent>
                    </Select>
                </div>

                {layanan.data.length === 0 ? (
                    <div className="rounded-lg border border-dashed border-border p-12 text-center text-muted-foreground">
                        Belum ada layanan.
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {layanan.data.map((l) => {
                            return (
                                <div
                                    key={l.id}
                                    className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4"
                                >
                                    <div className="flex items-start gap-3">
                                        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary-100 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300">
                                            <LucideIcon
                                                name={l.ikon}
                                                className="size-5"
                                                fallback={
                                                    <span className="text-xs">
                                                        ?
                                                    </span>
                                                }
                                            />
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <h3 className="truncate font-medium">
                                                {l.nama}
                                            </h3>
                                            <p className="text-xs text-muted-foreground">
                                                {LAYANAN_KATEGORI_LABELS[l.kategori]}
                                            </p>
                                        </div>
                                        {!l.is_active && (
                                            <StatusBadge tone="neutral">
                                                Nonaktif
                                            </StatusBadge>
                                        )}
                                    </div>
                                    {l.deskripsi && (
                                        <p className="line-clamp-2 text-sm text-muted-foreground">
                                            {l.deskripsi}
                                        </p>
                                    )}
                                    <div className="mt-auto flex items-center justify-between border-t border-border pt-3">
                                        <div>
                                            <CurrencyDisplay
                                                amount={Number(l.harga_default)}
                                                className="font-semibold"
                                            />
                                            <p className="text-xs text-muted-foreground">
                                                {l.satuan}
                                            </p>
                                        </div>
                                        <div className="flex gap-1">
                                            <Button
                                                size="icon"
                                                variant="ghost"
                                                asChild
                                            >
                                                <Link
                                                    href={
                                                        LayananRoutes.edit(l.slug).url
                                                    }
                                                >
                                                    <Pencil className="size-4" />
                                                </Link>
                                            </Button>
                                            <Button
                                                size="icon"
                                                variant="ghost"
                                                onClick={() => handleDelete(l)}
                                                className="text-destructive hover:text-destructive"
                                            >
                                                <Trash2 className="size-4" />
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </>
    );
}

LayananIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Layanan', href: '/admin/layanan' },
    ],
};

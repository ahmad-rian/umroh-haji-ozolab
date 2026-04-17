import { Head, Link, router } from '@inertiajs/react';
import { Plus, Search } from 'lucide-react';
import { useState } from 'react';
import { PaketCard } from '@/components/paket/paket-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import * as PaketRoutes from '@/routes/paket';
import {   PAKET_JENIS_LABELS } from '@/types';
import type {Paginated, Paket} from '@/types';

type Props = {
    paket: Paginated<Paket>;
    filters: { q: string; jenis: string };
};

export default function PaketIndex({ paket, filters }: Props) {
    const [q, setQ] = useState(filters.q ?? '');
    const [jenis, setJenis] = useState(filters.jenis || 'all');

    const apply = (next: { q?: string; jenis?: string }) => {
        router.get(
            PaketRoutes.index().url,
            {
                q: next.q ?? q ?? undefined,
                jenis:
                    (next.jenis ?? jenis) === 'all'
                        ? undefined
                        : (next.jenis ?? jenis),
            },
            { preserveState: true, replace: true },
        );
    };

    return (
        <>
            <Head title="Paket" />

            <div className="flex flex-1 flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-xl font-semibold sm:text-2xl">
                            Paket Umroh &amp; Haji
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {paket.total} paket terdaftar
                        </p>
                    </div>
                    <Button asChild className="w-full sm:w-auto">
                        <Link href={PaketRoutes.create().url}>
                            <Plus className="size-4" />
                            Tambah Paket
                        </Link>
                    </Button>
                </div>

                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        apply({});
                    }}
                    className="flex flex-col gap-2 sm:flex-row"
                >
                    <div className="relative flex-1">
                        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            value={q}
                            onChange={(e) => setQ(e.target.value)}
                            placeholder="Cari paket..."
                            className="pl-9"
                        />
                    </div>
                    <Select
                        value={jenis}
                        onValueChange={(v) => {
                            setJenis(v);
                            apply({ jenis: v });
                        }}
                    >
                        <SelectTrigger className="sm:w-[200px]">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">Semua Jenis</SelectItem>
                            {Object.entries(PAKET_JENIS_LABELS).map(([k, v]) => (
                                <SelectItem key={k} value={k}>
                                    {v}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </form>

                {paket.data.length === 0 ? (
                    <div className="rounded-lg border border-dashed border-border p-12 text-center text-muted-foreground">
                        Belum ada paket.
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {paket.data.map((p) => (
                            <PaketCard key={p.id} paket={p} />
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}

PaketIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Paket', href: '/admin/paket' },
    ],
};

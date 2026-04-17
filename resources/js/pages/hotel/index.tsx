import { Head, Link, router } from '@inertiajs/react';
import { ImageOff, MapPin, Plus, Search } from 'lucide-react';
import { useState } from 'react';
import { CurrencyDisplay } from '@/components/currency-display';
import { StarRating } from '@/components/star-rating';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import * as HotelRoutes from '@/routes/hotel';
import type { Hotel, Paginated } from '@/types';

type Props = {
    hotels: Paginated<Hotel>;
    filters: { q: string; kota: string };
};

export default function HotelIndex({ hotels, filters }: Props) {
    const [q, setQ] = useState(filters.q ?? '');
    const [kota, setKota] = useState(filters.kota || 'all');

    const apply = (next: { q?: string; kota?: string }) => {
        router.get(
            HotelRoutes.index().url,
            {
                q: next.q ?? q ?? undefined,
                kota:
                    (next.kota ?? kota) === 'all'
                        ? undefined
                        : (next.kota ?? kota),
            },
            { preserveState: true, replace: true },
        );
    };

    return (
        <>
            <Head title="Hotel" />

            <div className="flex flex-1 flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-xl font-semibold sm:text-2xl">
                            Hotel &amp; Akomodasi
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {hotels.total} hotel terdaftar
                        </p>
                    </div>
                    <Button asChild className="w-full sm:w-auto">
                        <Link href={HotelRoutes.create().url}>
                            <Plus className="size-4" />
                            Tambah Hotel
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
                            placeholder="Cari nama hotel..."
                            className="pl-9"
                        />
                    </div>
                    <Select
                        value={kota}
                        onValueChange={(v) => {
                            setKota(v);
                            apply({ kota: v });
                        }}
                    >
                        <SelectTrigger className="sm:w-[200px]">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">Semua Kota</SelectItem>
                            <SelectItem value="mekkah">Mekkah</SelectItem>
                            <SelectItem value="madinah">Madinah</SelectItem>
                        </SelectContent>
                    </Select>
                </form>

                {hotels.data.length === 0 ? (
                    <Card>
                        <CardContent className="flex flex-col items-center gap-2 py-12 text-muted-foreground">
                            <ImageOff className="size-8 opacity-40" />
                            <p>Belum ada hotel.</p>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {hotels.data.map((h) => (
                            <Link
                                key={h.id}
                                href={HotelRoutes.show(h.slug).url}
                                className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition hover:border-primary-300 hover:shadow-md"
                            >
                                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                                    {h.thumbnail ? (
                                        <img
                                            src={`/storage/${h.thumbnail}`}
                                            alt={h.nama_hotel}
                                            className="h-full w-full object-cover transition group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="flex h-full items-center justify-center text-muted-foreground">
                                            <ImageOff className="size-8" />
                                        </div>
                                    )}
                                    <span className="absolute top-2 left-2 rounded-md bg-black/60 px-2 py-0.5 text-xs font-medium text-white capitalize">
                                        {h.kota}
                                    </span>
                                </div>
                                <div className="flex flex-1 flex-col gap-2 p-4">
                                    <h3 className="line-clamp-2 font-semibold">
                                        {h.nama_hotel}
                                    </h3>
                                    <StarRating value={h.bintang} size="sm" />
                                    {h.jarak_ke_masjid && (
                                        <p className="flex items-center gap-1 text-xs text-muted-foreground">
                                            <MapPin className="size-3" />
                                            {h.jarak_ke_masjid} dari masjid
                                        </p>
                                    )}
                                    {h.harga_per_malam_double && (
                                        <p className="mt-auto text-xs text-muted-foreground">
                                            Mulai{' '}
                                            <span className="font-semibold text-primary-700 dark:text-primary-300">
                                                <CurrencyDisplay
                                                    amount={Number(
                                                        h.harga_per_malam_double,
                                                    )}
                                                    compact
                                                />
                                            </span>{' '}
                                            / malam
                                        </p>
                                    )}
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}

HotelIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Hotel', href: '/admin/hotel' },
    ],
};

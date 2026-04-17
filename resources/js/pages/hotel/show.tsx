import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft, MapPin, Pencil, Phone, Trash2 } from 'lucide-react';
import { CurrencyDisplay } from '@/components/currency-display';
import { ImageGallery } from '@/components/image-gallery';
import { StarRating } from '@/components/star-rating';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import * as HotelRoutes from '@/routes/hotel';
import type { Hotel } from '@/types';

type Props = { hotel: Hotel };

export default function HotelShow({ hotel }: Props) {
    const handleDelete = () => {
        if (!confirm(`Arsipkan hotel "${hotel.nama_hotel}"?`)) {
return;
}

        router.delete(HotelRoutes.destroy(hotel.slug).url);
    };

    return (
        <>
            <Head title={hotel.nama_hotel} />

            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <Button asChild variant="ghost" size="sm">
                            <Link href={HotelRoutes.index().url}>
                                <ArrowLeft className="size-4" />
                                Kembali
                            </Link>
                        </Button>
                        <div className="mt-2 flex items-center gap-3">
                            <h1 className="text-xl font-semibold sm:text-2xl">
                                {hotel.nama_hotel}
                            </h1>
                        </div>
                        <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                            <span className="capitalize">{hotel.kota}</span>
                            <StarRating value={hotel.bintang} size="sm" />
                            {hotel.jarak_ke_masjid && (
                                <span className="flex items-center gap-1">
                                    <MapPin className="size-3.5" />
                                    {hotel.jarak_ke_masjid} dari masjid
                                </span>
                            )}
                            {hotel.telepon && (
                                <span className="flex items-center gap-1">
                                    <Phone className="size-3.5" />
                                    {hotel.telepon}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Button asChild variant="outline">
                            <Link href={HotelRoutes.edit(hotel.slug).url}>
                                <Pencil className="size-4" />
                                Edit
                            </Link>
                        </Button>
                        <Button
                            variant="ghost"
                            onClick={handleDelete}
                            className="text-destructive hover:text-destructive"
                        >
                            <Trash2 className="size-4" />
                            Arsipkan
                        </Button>
                    </div>
                </div>

                {hotel.thumbnail && (
                    <img
                        src={`/storage/${hotel.thumbnail}`}
                        alt={hotel.nama_hotel}
                        className="aspect-[21/9] w-full rounded-lg object-cover"
                    />
                )}

                {hotel.deskripsi && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Deskripsi</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm whitespace-pre-line">
                                {hotel.deskripsi}
                            </p>
                        </CardContent>
                    </Card>
                )}

                <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Harga Referensi (per malam)</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="divide-y divide-border text-sm">
                                <PriceRow
                                    label="Double"
                                    amount={hotel.harga_per_malam_double}
                                />
                                <PriceRow
                                    label="Triple"
                                    amount={hotel.harga_per_malam_triple}
                                />
                                <PriceRow
                                    label="Quad"
                                    amount={hotel.harga_per_malam_quad}
                                />
                            </ul>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Fasilitas</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {hotel.fasilitas && hotel.fasilitas.length > 0 ? (
                                <ul className="grid grid-cols-2 gap-2 text-sm">
                                    {hotel.fasilitas.map((f, i) => (
                                        <li
                                            key={i}
                                            className="flex items-center gap-2 rounded-md bg-muted/40 px-3 py-1.5"
                                        >
                                            <span className="size-1.5 rounded-full bg-primary-500" />
                                            {f.label}
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-sm text-muted-foreground">
                                    Belum ada fasilitas tercatat.
                                </p>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {hotel.tipe_kamar_tersedia &&
                    hotel.tipe_kamar_tersedia.length > 0 && (
                        <Card>
                            <CardHeader>
                                <CardTitle>Tipe Kamar</CardTitle>
                            </CardHeader>
                            <CardContent className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead className="text-xs text-muted-foreground">
                                        <tr>
                                            <th className="py-2 text-left">
                                                Tipe
                                            </th>
                                            <th className="py-2 text-left">
                                                Kapasitas
                                            </th>
                                            <th className="py-2 text-left">
                                                Luas (m²)
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {hotel.tipe_kamar_tersedia.map(
                                            (k, i) => (
                                                <tr
                                                    key={i}
                                                    className="border-t border-border/60"
                                                >
                                                    <td className="py-2 capitalize">
                                                        {k.tipe}
                                                    </td>
                                                    <td className="py-2">
                                                        {k.kapasitas ?? '-'}
                                                    </td>
                                                    <td className="py-2">
                                                        {k.luas_m2 ?? '-'}
                                                    </td>
                                                </tr>
                                            ),
                                        )}
                                    </tbody>
                                </table>
                            </CardContent>
                        </Card>
                    )}

                <Card>
                    <CardHeader>
                        <CardTitle>Galeri Foto</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ImageGallery images={hotel.galeri ?? []} />
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

function PriceRow({
    label,
    amount,
}: {
    label: string;
    amount: string | number | null;
}) {
    return (
        <li className="flex items-center justify-between py-2.5">
            <span className="capitalize">{label}</span>
            <CurrencyDisplay
                amount={amount != null ? Number(amount) : null}
                className="font-semibold"
            />
        </li>
    );
}

HotelShow.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Hotel', href: '/admin/hotel' },
        { title: 'Detail', href: '#' },
    ],
};

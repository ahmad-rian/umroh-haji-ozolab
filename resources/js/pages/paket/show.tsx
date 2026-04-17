import { Head, Link, router } from '@inertiajs/react';
import {
    ArrowLeft,
    Calendar,
    Copy,
    Pencil,
    Plane,
    Trash2,
    Users,
} from 'lucide-react';
import { CurrencyDisplay } from '@/components/currency-display';
import { ImageGallery } from '@/components/image-gallery';
import { StarRating } from '@/components/star-rating';
import { StatusBadge } from '@/components/status-badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { formatDateShort } from '@/lib/timezone';
import * as PaketRoutes from '@/routes/paket';
import {
    
    PAKET_JENIS_LABELS,
    PAKET_KATEGORI_LABELS
} from '@/types';
import type {Paket} from '@/types';

type Props = { paket: Paket };

export default function PaketShow({ paket }: Props) {
    const handleDelete = () => {
        if (!confirm(`Arsipkan paket "${paket.nama_paket}"?`)) {
return;
}

        router.delete(PaketRoutes.destroy(paket.slug).url);
    };

    const handleDuplicate = () => {
        router.post(`/admin/paket/${paket.slug}/duplicate`);
    };

    const sisaKuota = paket.kuota_total - paket.kuota_terisi;

    return (
        <>
            <Head title={paket.nama_paket} />

            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <Button asChild variant="ghost" size="sm">
                            <Link href={PaketRoutes.index().url}>
                                <ArrowLeft className="size-4" />
                                Kembali
                            </Link>
                        </Button>
                        <div className="mt-2 flex flex-wrap items-center gap-2">
                            <span className="rounded-md bg-primary-100 px-2 py-0.5 text-xs font-medium text-primary-800 dark:bg-primary-900/40 dark:text-primary-300">
                                {PAKET_JENIS_LABELS[paket.jenis]}
                            </span>
                            <span className="text-xs text-muted-foreground">
                                {PAKET_KATEGORI_LABELS[paket.kategori]}
                            </span>
                            {paket.is_featured && (
                                <StatusBadge tone="info">Featured</StatusBadge>
                            )}
                            {!paket.is_active && (
                                <StatusBadge tone="neutral">
                                    Tidak Aktif
                                </StatusBadge>
                            )}
                        </div>
                        <h1 className="mt-2 text-xl font-semibold sm:text-2xl">
                            {paket.nama_paket}
                        </h1>
                        <p className="font-mono text-xs text-muted-foreground">
                            {paket.kode_paket}
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Button
                            variant="outline"
                            onClick={handleDuplicate}
                        >
                            <Copy className="size-4" />
                            Duplikasi
                        </Button>
                        <Button asChild variant="outline">
                            <Link href={PaketRoutes.edit(paket.slug).url}>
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

                {paket.thumbnail && (
                    <img
                        src={`/storage/${paket.thumbnail}`}
                        alt={paket.nama_paket}
                        className="aspect-[21/9] w-full rounded-lg object-cover"
                    />
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <InfoCard
                        icon={Calendar}
                        label="Durasi"
                        value={`${paket.durasi_hari} hari`}
                    />
                    <InfoCard
                        icon={Plane}
                        label="Maskapai"
                        value={paket.maskapai ?? '-'}
                    />
                    <InfoCard
                        icon={Users}
                        label="Kuota"
                        value={`Sisa ${sisaKuota} dari ${paket.kuota_total}`}
                    />
                </div>

                <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Harga per Tipe Kamar</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="divide-y divide-border text-sm">
                                <PriceRow
                                    label="Quad"
                                    amount={paket.harga_quad}
                                />
                                <PriceRow
                                    label="Triple"
                                    amount={paket.harga_triple}
                                />
                                <PriceRow
                                    label="Double"
                                    amount={paket.harga_double}
                                />
                                <PriceRow
                                    label="Single"
                                    amount={paket.harga_single}
                                />
                                <PriceRow
                                    label="Anak"
                                    amount={paket.harga_anak}
                                />
                                <PriceRow
                                    label="DP Minimum"
                                    amount={paket.dp_minimum}
                                />
                            </ul>

                            {paket.harga_coret && paket.label_promo && (
                                <div className="mt-3 rounded-md bg-marble-100 p-3 text-sm dark:bg-marble-900/30">
                                    <p className="font-medium">
                                        Promo: {paket.label_promo}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        Sebelumnya{' '}
                                        <CurrencyDisplay
                                            amount={Number(paket.harga_coret)}
                                            className="line-through"
                                        />
                                        {paket.promo_berlaku_sampai &&
                                            ` · berlaku sampai ${formatDateShort(paket.promo_berlaku_sampai)}`}
                                    </p>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Hotel</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <HotelInfo
                                label="Hotel Mekkah"
                                hotel={paket.hotel_mekkah}
                            />
                            <HotelInfo
                                label="Hotel Madinah"
                                hotel={paket.hotel_madinah}
                            />
                        </CardContent>
                    </Card>
                </div>

                {paket.fasilitas && paket.fasilitas.length > 0 && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Fasilitas Termasuk</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                                {paket.fasilitas.map((f, i) => (
                                    <li
                                        key={i}
                                        className="flex items-center gap-2 rounded-md bg-muted/40 px-3 py-2 text-sm"
                                    >
                                        <span className="size-1.5 rounded-full bg-primary-500" />
                                        {f.label}
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                )}

                {paket.tidak_termasuk &&
                    paket.tidak_termasuk.length > 0 && (
                        <Card>
                            <CardHeader>
                                <CardTitle>Tidak Termasuk</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-3 text-sm">
                                    {paket.tidak_termasuk.map((t, i) => (
                                        <li
                                            key={i}
                                            className="flex items-center gap-2"
                                        >
                                            <span className="size-1 rounded-full bg-muted-foreground" />
                                            {t}
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    )}

                {paket.itinerary && paket.itinerary.length > 0 && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Itinerary</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ol className="space-y-3">
                                {paket.itinerary.map((it, i) => (
                                    <li key={i} className="flex gap-3">
                                        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary-100 text-xs font-bold text-primary-700 dark:bg-primary-900/40 dark:text-primary-300">
                                            {it.hari}
                                        </span>
                                        <div className="flex-1">
                                            <p className="font-medium">
                                                {it.judul}
                                            </p>
                                            {it.detail && (
                                                <p className="mt-0.5 text-sm text-muted-foreground">
                                                    {it.detail}
                                                </p>
                                            )}
                                        </div>
                                    </li>
                                ))}
                            </ol>
                        </CardContent>
                    </Card>
                )}

                {paket.layanan && paket.layanan.length > 0 && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Layanan</CardTitle>
                        </CardHeader>
                        <CardContent className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead className="text-xs text-muted-foreground">
                                    <tr>
                                        <th className="py-2 text-left">
                                            Layanan
                                        </th>
                                        <th className="py-2 text-left">
                                            Status
                                        </th>
                                        <th className="py-2 text-right">
                                            Harga Tambahan
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {paket.layanan.map((l) => (
                                        <tr
                                            key={l.id}
                                            className="border-t border-border/60"
                                        >
                                            <td className="py-2">{l.nama}</td>
                                            <td className="py-2">
                                                {l.pivot.included ? (
                                                    <StatusBadge tone="success">
                                                        Termasuk
                                                    </StatusBadge>
                                                ) : (
                                                    <StatusBadge tone="warning">
                                                        Add-on
                                                    </StatusBadge>
                                                )}
                                            </td>
                                            <td className="py-2 text-right">
                                                <CurrencyDisplay
                                                    amount={Number(
                                                        l.pivot.harga_tambahan,
                                                    )}
                                                />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </CardContent>
                    </Card>
                )}

                {paket.syarat_ketentuan &&
                    paket.syarat_ketentuan.length > 0 && (
                        <Card>
                            <CardHeader>
                                <CardTitle>Syarat &amp; Ketentuan</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-1.5 text-sm">
                                    {paket.syarat_ketentuan.map((s, i) => (
                                        <li
                                            key={i}
                                            className="flex gap-2"
                                        >
                                            <span className="text-primary-600">
                                                ✓
                                            </span>
                                            <span>{s}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    )}

                {paket.galeri && paket.galeri.length > 0 && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Galeri</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ImageGallery images={paket.galeri} />
                        </CardContent>
                    </Card>
                )}
            </div>
        </>
    );
}

function InfoCard({
    icon: Icon,
    label,
    value,
}: {
    icon: typeof Calendar;
    label: string;
    value: string;
}) {
    return (
        <Card>
            <CardContent className="flex items-center gap-3 p-4">
                <span className="flex size-10 items-center justify-center rounded-lg bg-primary-100 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300">
                    <Icon className="size-5" />
                </span>
                <div>
                    <p className="text-xs text-muted-foreground">{label}</p>
                    <p className="text-sm font-medium">{value}</p>
                </div>
            </CardContent>
        </Card>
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
            <span>{label}</span>
            <CurrencyDisplay
                amount={amount != null ? Number(amount) : null}
                className="font-semibold"
            />
        </li>
    );
}

function HotelInfo({
    label,
    hotel,
}: {
    label: string;
    hotel: { nama_hotel: string; bintang: number } | null | undefined;
}) {
    return (
        <div>
            <p className="text-xs text-muted-foreground">{label}</p>
            {hotel ? (
                <div className="mt-1 flex items-center gap-2">
                    <span className="font-medium">{hotel.nama_hotel}</span>
                    <StarRating value={hotel.bintang} size="sm" />
                </div>
            ) : (
                <p className="mt-1 text-sm text-muted-foreground">
                    Belum ditentukan
                </p>
            )}
        </div>
    );
}

PaketShow.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Paket', href: '/admin/paket' },
        { title: 'Detail', href: '#' },
    ],
};

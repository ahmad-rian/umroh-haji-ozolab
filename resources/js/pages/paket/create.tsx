import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PaketForm } from '@/pages/paket/form';
import * as PaketRoutes from '@/routes/paket';

type HotelOption = { id: string; label: string; kota: string };
type LayananOption = {
    id: string;
    label: string;
    kategori: string;
    satuan: string;
    harga_default: number;
};

type Props = { hotels: HotelOption[]; layanan: LayananOption[] };

export default function PaketCreate({ hotels, layanan }: Props) {
    return (
        <>
            <Head title="Tambah Paket" />
            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start gap-2">
                    <Button asChild variant="ghost" size="sm">
                        <Link href={PaketRoutes.index().url}>
                            <ArrowLeft className="size-4" />
                            Kembali
                        </Link>
                    </Button>
                    <h1 className="text-xl font-semibold sm:text-2xl">
                        Tambah Paket
                    </h1>
                </div>
                <PaketForm hotels={hotels} layanan={layanan} />
            </div>
        </>
    );
}

PaketCreate.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Paket', href: '/admin/paket' },
        { title: 'Tambah', href: '#' },
    ],
};

import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HotelForm } from '@/pages/hotel/form';
import * as HotelRoutes from '@/routes/hotel';
import type { Hotel } from '@/types';

type Props = { hotel: Hotel };

export default function HotelEdit({ hotel }: Props) {
    return (
        <>
            <Head title={`Edit ${hotel.nama_hotel}`} />
            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start gap-2">
                    <Button asChild variant="ghost" size="sm">
                        <Link href={HotelRoutes.show(hotel.slug).url}>
                            <ArrowLeft className="size-4" />
                            Kembali
                        </Link>
                    </Button>
                    <h1 className="text-xl font-semibold sm:text-2xl">
                        Edit {hotel.nama_hotel}
                    </h1>
                </div>
                <HotelForm hotel={hotel} />
            </div>
        </>
    );
}

HotelEdit.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Hotel', href: '/admin/hotel' },
        { title: 'Edit', href: '#' },
    ],
};

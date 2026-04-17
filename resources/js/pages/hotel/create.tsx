import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HotelForm } from '@/pages/hotel/form';
import * as HotelRoutes from '@/routes/hotel';

export default function HotelCreate() {
    return (
        <>
            <Head title="Tambah Hotel" />
            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start gap-2">
                    <Button asChild variant="ghost" size="sm">
                        <Link href={HotelRoutes.index().url}>
                            <ArrowLeft className="size-4" />
                            Kembali
                        </Link>
                    </Button>
                    <h1 className="text-xl font-semibold sm:text-2xl">
                        Tambah Hotel
                    </h1>
                </div>
                <HotelForm />
            </div>
        </>
    );
}

HotelCreate.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Hotel', href: '/admin/hotel' },
        { title: 'Tambah', href: '#' },
    ],
};

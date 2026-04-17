import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PembayaranForm } from '@/pages/pembayaran/form';
import * as PembayaranRoutes from '@/routes/pembayaran';
import type { Pembayaran } from '@/types';

type PendaftaranOption = { id: string; label: string; sisa: number };

type Props = {
    pembayaran: Pembayaran;
    pendaftaranOptions: PendaftaranOption[];
};

export default function PembayaranEdit({ pembayaran, pendaftaranOptions }: Props) {
    return (
        <>
            <Head title={`Edit ${pembayaran.kode_pembayaran}`} />
            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start gap-2">
                    <Button asChild variant="ghost" size="sm">
                        <Link href={PembayaranRoutes.show(pembayaran.kode_pembayaran).url}>
                            <ArrowLeft className="size-4" />
                            Kembali ke detail
                        </Link>
                    </Button>
                    <h1 className="text-xl font-semibold sm:text-2xl">
                        Edit {pembayaran.kode_pembayaran}
                    </h1>
                </div>
                <PembayaranForm
                    pembayaran={pembayaran}
                    pendaftaranOptions={pendaftaranOptions}
                />
            </div>
        </>
    );
}

PembayaranEdit.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Pembayaran', href: '/admin/pembayaran' },
        { title: 'Edit', href: '#' },
    ],
};

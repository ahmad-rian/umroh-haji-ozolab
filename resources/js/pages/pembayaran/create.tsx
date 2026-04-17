import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PembayaranForm } from '@/pages/pembayaran/form';
import * as PembayaranRoutes from '@/routes/pembayaran';

type PendaftaranOption = { id: string; label: string; sisa: number };

type Props = {
    pendaftaranOptions: PendaftaranOption[];
};

export default function PembayaranCreate({ pendaftaranOptions }: Props) {
    return (
        <>
            <Head title="Tambah Pembayaran" />
            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start gap-2">
                    <Button asChild variant="ghost" size="sm">
                        <Link href={PembayaranRoutes.index().url}>
                            <ArrowLeft className="size-4" />
                            Kembali
                        </Link>
                    </Button>
                    <h1 className="text-xl font-semibold sm:text-2xl">
                        Tambah Pembayaran Baru
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Lengkapi data pembayaran. Field bertanda * wajib diisi.
                    </p>
                </div>
                <PembayaranForm pendaftaranOptions={pendaftaranOptions} />
            </div>
        </>
    );
}

PembayaranCreate.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Pembayaran', href: '/admin/pembayaran' },
        { title: 'Tambah', href: '/admin/pembayaran/create' },
    ],
};

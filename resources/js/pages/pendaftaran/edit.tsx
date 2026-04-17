import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PendaftaranForm } from '@/pages/pendaftaran/form';
import * as PendaftaranRoutes from '@/routes/pendaftaran';
import type { Pendaftaran } from '@/types';

type JamaahOption = { id: string; label: string; whatsapp: string | null };
type PaketOption = {
    id: string;
    label: string;
    jenis: string;
    harga_quad: number;
    harga_triple: number;
    harga_double: number;
    harga_single: number;
};
type KeberangkatanOption = {
    id: string;
    label: string;
    kode: string;
    tanggal_berangkat: string | null;
};
type LayananOption = {
    id: string;
    label: string;
    kategori: string;
    satuan: string | null;
    harga_default: number;
};

type Props = {
    pendaftaran: Pendaftaran;
    jamaahOptions: JamaahOption[];
    paketOptions: PaketOption[];
    keberangkatanOptions: KeberangkatanOption[];
    layananOptions: LayananOption[];
};

export default function PendaftaranEdit({
    pendaftaran,
    jamaahOptions,
    paketOptions,
    keberangkatanOptions,
    layananOptions,
}: Props) {
    return (
        <>
            <Head title={`Edit ${pendaftaran.nomor_pendaftaran}`} />
            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start gap-2">
                    <Button asChild variant="ghost" size="sm">
                        <Link
                            href={
                                PendaftaranRoutes.show(pendaftaran.slug).url
                            }
                        >
                            <ArrowLeft className="size-4" />
                            Kembali ke detail
                        </Link>
                    </Button>
                    <h1 className="text-xl font-semibold sm:text-2xl">
                        Edit Pendaftaran
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        {pendaftaran.nomor_pendaftaran}
                    </p>
                </div>
                <PendaftaranForm
                    pendaftaran={pendaftaran}
                    jamaahOptions={jamaahOptions}
                    paketOptions={paketOptions}
                    keberangkatanOptions={keberangkatanOptions}
                    layananOptions={layananOptions}
                />
            </div>
        </>
    );
}

PendaftaranEdit.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Pendaftaran', href: '/admin/pendaftaran' },
        { title: 'Edit', href: '#' },
    ],
};

import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PendaftaranForm } from '@/pages/pendaftaran/form';
import * as PendaftaranRoutes from '@/routes/pendaftaran';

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
    jamaahOptions: JamaahOption[];
    paketOptions: PaketOption[];
    keberangkatanOptions: KeberangkatanOption[];
    layananOptions: LayananOption[];
};

export default function PendaftaranCreate({
    jamaahOptions,
    paketOptions,
    keberangkatanOptions,
    layananOptions,
}: Props) {
    return (
        <>
            <Head title="Tambah Pendaftaran" />
            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start gap-2">
                    <Button asChild variant="ghost" size="sm">
                        <Link href={PendaftaranRoutes.index().url}>
                            <ArrowLeft className="size-4" />
                            Kembali
                        </Link>
                    </Button>
                    <h1 className="text-xl font-semibold sm:text-2xl">
                        Tambah Pendaftaran Baru
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Lengkapi data pendaftaran. Field bertanda * wajib diisi.
                    </p>
                </div>
                <PendaftaranForm
                    jamaahOptions={jamaahOptions}
                    paketOptions={paketOptions}
                    keberangkatanOptions={keberangkatanOptions}
                    layananOptions={layananOptions}
                />
            </div>
        </>
    );
}

PendaftaranCreate.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Pendaftaran', href: '/admin/pendaftaran' },
        { title: 'Tambah', href: '/admin/pendaftaran/create' },
    ],
};

import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DokumenForm } from '@/pages/dokumen/form';
import * as DokumenRoutes from '@/routes/dokumen';

type SelectOption = { id: string; label: string };

type Props = {
    jamaahOptions: SelectOption[];
    pendaftaranOptions: SelectOption[];
};

export default function DokumenCreate({ jamaahOptions, pendaftaranOptions }: Props) {
    return (
        <>
            <Head title="Tambah Dokumen" />
            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start gap-2">
                    <Button asChild variant="ghost" size="sm">
                        <Link href={DokumenRoutes.index().url}>
                            <ArrowLeft className="size-4" />
                            Kembali
                        </Link>
                    </Button>
                    <h1 className="text-xl font-semibold sm:text-2xl">
                        Tambah Dokumen Baru
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Upload dan catat dokumen jamaah. Field bertanda * wajib diisi.
                    </p>
                </div>
                <DokumenForm
                    jamaahOptions={jamaahOptions}
                    pendaftaranOptions={pendaftaranOptions}
                />
            </div>
        </>
    );
}

DokumenCreate.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Dokumen & Visa', href: '/admin/dokumen' },
        { title: 'Tambah', href: '/admin/dokumen/create' },
    ],
};

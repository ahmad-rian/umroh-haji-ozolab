import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DokumenForm } from '@/pages/dokumen/form';
import * as DokumenRoutes from '@/routes/dokumen';
import { DOKUMEN_TIPE_LABELS } from '@/types';
import type { DokumenJamaah } from '@/types';

type SelectOption = { id: string; label: string };

type Props = {
    dokumen: DokumenJamaah;
    jamaahOptions: SelectOption[];
    pendaftaranOptions: SelectOption[];
};

export default function DokumenEdit({ dokumen, jamaahOptions, pendaftaranOptions }: Props) {
    return (
        <>
            <Head title={`Edit ${DOKUMEN_TIPE_LABELS[dokumen.tipe_dokumen]}`} />
            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start gap-2">
                    <Button asChild variant="ghost" size="sm">
                        <Link href={DokumenRoutes.show(dokumen.id).url}>
                            <ArrowLeft className="size-4" />
                            Kembali ke detail
                        </Link>
                    </Button>
                    <h1 className="text-xl font-semibold sm:text-2xl">
                        Edit {DOKUMEN_TIPE_LABELS[dokumen.tipe_dokumen]}
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        {dokumen.jamaah?.nama_lengkap}
                    </p>
                </div>
                <DokumenForm
                    dokumen={dokumen}
                    jamaahOptions={jamaahOptions}
                    pendaftaranOptions={pendaftaranOptions}
                />
            </div>
        </>
    );
}

DokumenEdit.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Dokumen & Visa', href: '/admin/dokumen' },
        { title: 'Edit', href: '#' },
    ],
};

import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AgenForm } from '@/pages/agen/form';
import * as AgenRoutes from '@/routes/agen';
import type { Agen } from '@/types';

type Props = { agen: Agen };

export default function AgenEdit({ agen }: Props) {
    return (
        <>
            <Head title={`Edit ${agen.nama}`} />
            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start gap-2">
                    <Button asChild variant="ghost" size="sm">
                        <Link href={AgenRoutes.show(agen.slug).url}>
                            <ArrowLeft className="size-4" />
                            Kembali
                        </Link>
                    </Button>
                    <h1 className="text-xl font-semibold sm:text-2xl">
                        Edit {agen.nama}
                    </h1>
                </div>
                <AgenForm agen={agen} />
            </div>
        </>
    );
}

AgenEdit.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Agen', href: '/admin/agen' },
        { title: 'Edit', href: '#' },
    ],
};

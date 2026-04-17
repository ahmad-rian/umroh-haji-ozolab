import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PerlengkapanForm } from '@/pages/perlengkapan/form';
import * as PerlengkapanRoutes from '@/routes/perlengkapan';
import type { Perlengkapan } from '@/types';

type Props = { perlengkapan: Perlengkapan };

export default function PerlengkapanEdit({ perlengkapan }: Props) {
    return (
        <>
            <Head title={`Edit ${perlengkapan.nama_item}`} />
            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start gap-2">
                    <Button asChild variant="ghost" size="sm">
                        <Link href={PerlengkapanRoutes.show(perlengkapan.slug).url}>
                            <ArrowLeft className="size-4" />
                            Kembali
                        </Link>
                    </Button>
                    <h1 className="text-xl font-semibold sm:text-2xl">
                        Edit {perlengkapan.nama_item}
                    </h1>
                </div>
                <PerlengkapanForm perlengkapan={perlengkapan} />
            </div>
        </>
    );
}

PerlengkapanEdit.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Perlengkapan', href: '/admin/perlengkapan' },
        { title: 'Edit', href: '#' },
    ],
};

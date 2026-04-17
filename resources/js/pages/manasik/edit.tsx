import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ManasikForm } from '@/pages/manasik/form';
import * as ManasikRoutes from '@/routes/manasik';
import type { Manasik } from '@/types';

type KeberangkatanOption = { id: string; nama_grup: string; kode_keberangkatan: string };
type PembimbingOption = { id: string; nama: string };

type Props = {
    manasik: Manasik;
    keberangkatanOptions: KeberangkatanOption[];
    pembimbingOptions: PembimbingOption[];
};

export default function ManasikEdit({ manasik, keberangkatanOptions, pembimbingOptions }: Props) {
    return (
        <>
            <Head title={`Edit ${manasik.judul}`} />
            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start gap-2">
                    <Button asChild variant="ghost" size="sm">
                        <Link href={ManasikRoutes.show(manasik.slug).url}>
                            <ArrowLeft className="size-4" />
                            Kembali
                        </Link>
                    </Button>
                    <h1 className="text-xl font-semibold sm:text-2xl">
                        Edit {manasik.judul}
                    </h1>
                </div>
                <ManasikForm
                    manasik={manasik}
                    keberangkatanOptions={keberangkatanOptions}
                    pembimbingOptions={pembimbingOptions}
                />
            </div>
        </>
    );
}

ManasikEdit.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Manasik', href: '/admin/manasik' },
        { title: 'Edit', href: '#' },
    ],
};

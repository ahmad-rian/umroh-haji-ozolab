import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ManasikForm } from '@/pages/manasik/form';
import * as ManasikRoutes from '@/routes/manasik';

type KeberangkatanOption = { id: string; nama_grup: string; kode_keberangkatan: string };
type PembimbingOption = { id: string; nama: string };

type Props = {
    keberangkatanOptions: KeberangkatanOption[];
    pembimbingOptions: PembimbingOption[];
};

export default function ManasikCreate({ keberangkatanOptions, pembimbingOptions }: Props) {
    return (
        <>
            <Head title="Tambah Manasik" />
            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start gap-2">
                    <Button asChild variant="ghost" size="sm">
                        <Link href={ManasikRoutes.index().url}>
                            <ArrowLeft className="size-4" />
                            Kembali
                        </Link>
                    </Button>
                    <h1 className="text-xl font-semibold sm:text-2xl">
                        Tambah Manasik
                    </h1>
                </div>
                <ManasikForm
                    keberangkatanOptions={keberangkatanOptions}
                    pembimbingOptions={pembimbingOptions}
                />
            </div>
        </>
    );
}

ManasikCreate.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Manasik', href: '/admin/manasik' },
        { title: 'Tambah', href: '#' },
    ],
};

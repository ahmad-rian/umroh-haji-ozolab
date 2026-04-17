import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { KeberangkatanForm } from '@/pages/keberangkatan/form';
import * as KeberangkatanRoutes from '@/routes/keberangkatan';
import type { Keberangkatan } from '@/types';

type Props = {
    keberangkatan: Keberangkatan;
    paketOptions: { id: string; label: string; jenis: string }[];
    pembimbingOptions: { id: string; label: string; tipe: string }[];
};

export default function KeberangkatanEdit({
    keberangkatan,
    paketOptions,
    pembimbingOptions,
}: Props) {
    return (
        <>
            <Head title={`Edit ${keberangkatan.nama_grup}`} />
            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start gap-2">
                    <Button asChild variant="ghost" size="sm">
                        <Link
                            href={
                                KeberangkatanRoutes.show(keberangkatan.slug).url
                            }
                        >
                            <ArrowLeft className="size-4" />
                            Kembali
                        </Link>
                    </Button>
                    <h1 className="text-xl font-semibold sm:text-2xl">
                        Edit {keberangkatan.nama_grup}
                    </h1>
                </div>
                <KeberangkatanForm
                    keberangkatan={keberangkatan}
                    paketOptions={paketOptions}
                    pembimbingOptions={pembimbingOptions}
                />
            </div>
        </>
    );
}

KeberangkatanEdit.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Keberangkatan', href: '/admin/keberangkatan' },
        { title: 'Edit', href: '#' },
    ],
};

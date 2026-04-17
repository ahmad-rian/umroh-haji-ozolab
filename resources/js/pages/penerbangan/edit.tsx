import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PenerbanganForm } from '@/pages/penerbangan/form';
import * as PenerbanganRoutes from '@/routes/penerbangan';
import type { Penerbangan } from '@/types';

type Props = {
    penerbangan: Penerbangan;
    keberangkatanOptions: Array<{ id: string; label: string; kode: string }>;
};

export default function PenerbanganEdit({
    penerbangan,
    keberangkatanOptions,
}: Props) {
    return (
        <>
            <Head title={`Edit ${penerbangan.nomor_penerbangan}`} />
            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start gap-2">
                    <Button asChild variant="ghost" size="sm">
                        <Link
                            href={
                                PenerbanganRoutes.show(penerbangan.slug).url
                            }
                        >
                            <ArrowLeft className="size-4" />
                            Kembali
                        </Link>
                    </Button>
                    <h1 className="text-xl font-semibold sm:text-2xl">
                        Edit {penerbangan.nomor_penerbangan}
                    </h1>
                </div>
                <PenerbanganForm
                    penerbangan={penerbangan}
                    keberangkatanOptions={keberangkatanOptions}
                />
            </div>
        </>
    );
}

PenerbanganEdit.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Penerbangan', href: '/admin/penerbangan' },
        { title: 'Edit', href: '#' },
    ],
};

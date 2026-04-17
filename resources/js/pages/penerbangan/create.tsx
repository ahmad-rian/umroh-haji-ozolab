import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PenerbanganForm } from '@/pages/penerbangan/form';
import * as PenerbanganRoutes from '@/routes/penerbangan';

type Props = {
    keberangkatanOptions: Array<{ id: string; label: string; kode: string }>;
};

export default function PenerbanganCreate({ keberangkatanOptions }: Props) {
    return (
        <>
            <Head title="Tambah Penerbangan" />
            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start gap-2">
                    <Button asChild variant="ghost" size="sm">
                        <Link href={PenerbanganRoutes.index().url}>
                            <ArrowLeft className="size-4" />
                            Kembali
                        </Link>
                    </Button>
                    <h1 className="text-xl font-semibold sm:text-2xl">
                        Tambah Penerbangan
                    </h1>
                </div>
                <PenerbanganForm keberangkatanOptions={keberangkatanOptions} />
            </div>
        </>
    );
}

PenerbanganCreate.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Penerbangan', href: '/admin/penerbangan' },
        { title: 'Tambah', href: '#' },
    ],
};

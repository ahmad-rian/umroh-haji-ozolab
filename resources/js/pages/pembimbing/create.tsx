import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PembimbingForm } from '@/pages/pembimbing/form';
import * as PembimbingRoutes from '@/routes/pembimbing';

export default function PembimbingCreate() {
    return (
        <>
            <Head title="Tambah Pembimbing" />
            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start gap-2">
                    <Button asChild variant="ghost" size="sm">
                        <Link href={PembimbingRoutes.index().url}>
                            <ArrowLeft className="size-4" />
                            Kembali
                        </Link>
                    </Button>
                    <h1 className="text-xl font-semibold sm:text-2xl">
                        Tambah Pembimbing
                    </h1>
                </div>
                <PembimbingForm />
            </div>
        </>
    );
}

PembimbingCreate.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Pembimbing', href: '/admin/pembimbing' },
        { title: 'Tambah', href: '#' },
    ],
};

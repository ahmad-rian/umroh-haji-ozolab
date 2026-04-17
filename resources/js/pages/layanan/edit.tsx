import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LayananForm } from '@/pages/layanan/form';
import * as LayananRoutes from '@/routes/layanan';
import type { Layanan } from '@/types';

export default function LayananEdit({ layanan }: { layanan: Layanan }) {
    return (
        <>
            <Head title={`Edit ${layanan.nama}`} />
            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start gap-2">
                    <Button asChild variant="ghost" size="sm">
                        <Link href={LayananRoutes.index().url}>
                            <ArrowLeft className="size-4" />
                            Kembali
                        </Link>
                    </Button>
                    <h1 className="text-xl font-semibold sm:text-2xl">
                        Edit {layanan.nama}
                    </h1>
                </div>
                <LayananForm layanan={layanan} />
            </div>
        </>
    );
}

LayananEdit.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Layanan', href: '/admin/layanan' },
        { title: 'Edit', href: '#' },
    ],
};

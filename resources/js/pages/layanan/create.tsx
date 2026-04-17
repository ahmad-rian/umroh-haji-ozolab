import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LayananForm } from '@/pages/layanan/form';
import * as LayananRoutes from '@/routes/layanan';

export default function LayananCreate() {
    return (
        <>
            <Head title="Tambah Layanan" />
            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start gap-2">
                    <Button asChild variant="ghost" size="sm">
                        <Link href={LayananRoutes.index().url}>
                            <ArrowLeft className="size-4" />
                            Kembali
                        </Link>
                    </Button>
                    <h1 className="text-xl font-semibold sm:text-2xl">
                        Tambah Layanan
                    </h1>
                </div>
                <LayananForm />
            </div>
        </>
    );
}

LayananCreate.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Layanan', href: '/admin/layanan' },
        { title: 'Tambah', href: '#' },
    ],
};

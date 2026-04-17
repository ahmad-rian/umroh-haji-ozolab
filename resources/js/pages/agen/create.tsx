import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AgenForm } from '@/pages/agen/form';
import * as AgenRoutes from '@/routes/agen';

export default function AgenCreate() {
    return (
        <>
            <Head title="Tambah Agen" />
            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start gap-2">
                    <Button asChild variant="ghost" size="sm">
                        <Link href={AgenRoutes.index().url}>
                            <ArrowLeft className="size-4" />
                            Kembali
                        </Link>
                    </Button>
                    <h1 className="text-xl font-semibold sm:text-2xl">
                        Tambah Agen
                    </h1>
                </div>
                <AgenForm />
            </div>
        </>
    );
}

AgenCreate.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Agen', href: '/admin/agen' },
        { title: 'Tambah', href: '#' },
    ],
};

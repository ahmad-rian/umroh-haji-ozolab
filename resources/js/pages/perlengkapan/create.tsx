import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PerlengkapanForm } from '@/pages/perlengkapan/form';
import * as PerlengkapanRoutes from '@/routes/perlengkapan';

export default function PerlengkapanCreate() {
    return (
        <>
            <Head title="Tambah Perlengkapan" />
            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start gap-2">
                    <Button asChild variant="ghost" size="sm">
                        <Link href={PerlengkapanRoutes.index().url}>
                            <ArrowLeft className="size-4" />
                            Kembali
                        </Link>
                    </Button>
                    <h1 className="text-xl font-semibold sm:text-2xl">
                        Tambah Perlengkapan
                    </h1>
                </div>
                <PerlengkapanForm />
            </div>
        </>
    );
}

PerlengkapanCreate.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Perlengkapan', href: '/admin/perlengkapan' },
        { title: 'Tambah', href: '#' },
    ],
};

import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { JamaahForm } from '@/pages/jamaah/form';
import * as JamaahRoutes from '@/routes/jamaah';

type MahramOption = { id: string; label: string };

type Props = {
    mahramOptions: MahramOption[];
};

export default function JamaahCreate({ mahramOptions }: Props) {
    return (
        <>
            <Head title="Tambah Jamaah" />
            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start gap-2">
                    <Button asChild variant="ghost" size="sm">
                        <Link href={JamaahRoutes.index().url}>
                            <ArrowLeft className="size-4" />
                            Kembali
                        </Link>
                    </Button>
                    <h1 className="text-xl font-semibold sm:text-2xl">
                        Tambah Jamaah Baru
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Lengkapi data jamaah. Field bertanda * wajib diisi.
                    </p>
                </div>
                <JamaahForm mahramOptions={mahramOptions} />
            </div>
        </>
    );
}

JamaahCreate.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Jamaah', href: '/admin/jamaah' },
        { title: 'Tambah', href: '/admin/jamaah/create' },
    ],
};

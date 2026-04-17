import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { JamaahForm } from '@/pages/jamaah/form';
import * as JamaahRoutes from '@/routes/jamaah';
import type { Jamaah } from '@/types';

type MahramOption = { id: string; label: string };

type Props = {
    jamaah: Jamaah;
    mahramOptions: MahramOption[];
};

export default function JamaahEdit({ jamaah, mahramOptions }: Props) {
    return (
        <>
            <Head title={`Edit ${jamaah.nama_lengkap}`} />
            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start gap-2">
                    <Button asChild variant="ghost" size="sm">
                        <Link href={JamaahRoutes.show(jamaah.slug).url}>
                            <ArrowLeft className="size-4" />
                            Kembali ke detail
                        </Link>
                    </Button>
                    <h1 className="text-xl font-semibold sm:text-2xl">
                        Edit {jamaah.nama_lengkap}
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Kode {jamaah.kode_jamaah}
                    </p>
                </div>
                <JamaahForm jamaah={jamaah} mahramOptions={mahramOptions} />
            </div>
        </>
    );
}

JamaahEdit.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Jamaah', href: '/admin/jamaah' },
        { title: 'Edit', href: '#' },
    ],
};

import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PembimbingForm } from '@/pages/pembimbing/form';
import * as PembimbingRoutes from '@/routes/pembimbing';
import type { Pembimbing } from '@/types';

type Props = { pembimbing: Pembimbing };

export default function PembimbingEdit({ pembimbing }: Props) {
    return (
        <>
            <Head title={`Edit ${pembimbing.nama}`} />
            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col items-start gap-2">
                    <Button asChild variant="ghost" size="sm">
                        <Link href={PembimbingRoutes.show(pembimbing.slug).url}>
                            <ArrowLeft className="size-4" />
                            Kembali
                        </Link>
                    </Button>
                    <h1 className="text-xl font-semibold sm:text-2xl">
                        Edit {pembimbing.nama}
                    </h1>
                </div>
                <PembimbingForm pembimbing={pembimbing} />
            </div>
        </>
    );
}

PembimbingEdit.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Pembimbing', href: '/admin/pembimbing' },
        { title: 'Edit', href: '#' },
    ],
};

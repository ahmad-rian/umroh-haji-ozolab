import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Pencil } from 'lucide-react';
import { CurrencyDisplay } from '@/components/currency-display';
import { LucideIcon } from '@/components/icon-picker';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import * as LayananRoutes from '@/routes/layanan';
import { LAYANAN_KATEGORI_LABELS  } from '@/types';
import type {Layanan} from '@/types';

export default function LayananShow({ layanan }: { layanan: Layanan }) {
    return (
        <>
            <Head title={layanan.nama} />

            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <Button asChild variant="ghost" size="sm">
                            <Link href={LayananRoutes.index().url}>
                                <ArrowLeft className="size-4" />
                                Kembali
                            </Link>
                        </Button>
                        <div className="mt-2 flex items-center gap-3">
                            <span className="flex size-10 items-center justify-center rounded-lg bg-primary-100 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300">
                                <LucideIcon
                                    name={layanan.ikon}
                                    className="size-5"
                                />
                            </span>
                            <h1 className="text-xl font-semibold sm:text-2xl">
                                {layanan.nama}
                            </h1>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">
                            {LAYANAN_KATEGORI_LABELS[layanan.kategori]}
                        </p>
                    </div>
                    <Button asChild variant="outline">
                        <Link href={LayananRoutes.edit(layanan.slug).url}>
                            <Pencil className="size-4" />
                            Edit
                        </Link>
                    </Button>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Harga &amp; Detail</CardTitle>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <p className="text-xs text-muted-foreground">
                                Harga Default
                            </p>
                            <CurrencyDisplay
                                amount={Number(layanan.harga_default)}
                                className="text-lg font-semibold"
                            />
                            <p className="text-xs text-muted-foreground">
                                {layanan.satuan}
                            </p>
                        </div>
                        <div>
                            <p className="text-xs text-muted-foreground">
                                Status
                            </p>
                            <p className="text-sm">
                                {layanan.is_active ? 'Aktif' : 'Nonaktif'}
                            </p>
                        </div>
                        {layanan.deskripsi && (
                            <div className="sm:col-span-2">
                                <p className="text-xs text-muted-foreground">
                                    Deskripsi
                                </p>
                                <p className="mt-1 text-sm whitespace-pre-line">
                                    {layanan.deskripsi}
                                </p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

LayananShow.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Layanan', href: '/admin/layanan' },
        { title: 'Detail', href: '#' },
    ],
};

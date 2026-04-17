import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft, Download, Printer } from 'lucide-react';
import { useState } from 'react';
import { CurrencyDisplay } from '@/components/currency-display';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { formatDateShort } from '@/lib/timezone';
import type { Paginated } from '@/types';

type PembayaranRow = {
    id: string;
    kode_pembayaran: string;
    tanggal_bayar: string;
    tipe: string;
    metode: string;
    jumlah: string;
    pendaftaran?: {
        jamaah?: { nama_lengkap: string };
        paket?: { nama_paket: string };
    };
};

type Props = {
    pembayaran: Paginated<PembayaranRow>;
    filters: { from: string; to: string };
    summary: { total_pemasukan: number; total_piutang: number };
};

export default function LaporanKeuangan({ pembayaran, filters, summary }: Props) {
    const [from, setFrom] = useState(filters.from ?? '');
    const [to, setTo] = useState(filters.to ?? '');

    const submit = (e?: React.FormEvent) => {
        e?.preventDefault();
        router.get(
            '/admin/laporan/keuangan',
            { from, to },
            { preserveState: true, replace: true },
        );
    };

    const exportUrl = `/admin/laporan/keuangan?from=${from}&to=${to}&export=1`;

    return (
        <>
            <Head title="Laporan Keuangan" />
            <div className="flex flex-col gap-5 p-4 sm:p-6 print:p-0">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center print:hidden">
                    <div>
                        <Button asChild variant="ghost" size="sm">
                            <Link href="/admin/laporan">
                                <ArrowLeft className="size-4" />
                                Kembali
                            </Link>
                        </Button>
                        <h1 className="mt-2 text-xl font-semibold sm:text-2xl">
                            Laporan Keuangan
                        </h1>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" onClick={() => window.print()}>
                            <Printer className="size-4" />
                            Print
                        </Button>
                        <Button asChild>
                            <a href={exportUrl}>
                                <Download className="size-4" />
                                Export CSV
                            </a>
                        </Button>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Total Pemasukan</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                <CurrencyDisplay amount={summary.total_pemasukan} />
                            </div>
                            <p className="text-sm text-muted-foreground">
                                Periode {filters.from} s/d {filters.to}
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Total Piutang</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                <CurrencyDisplay amount={summary.total_piutang} />
                            </div>
                            <p className="text-sm text-muted-foreground">
                                Sisa tagihan aktif
                            </p>
                        </CardContent>
                    </Card>
                </div>

                <form
                    onSubmit={submit}
                    className="flex flex-col gap-2 sm:flex-row print:hidden"
                >
                    <Input
                        type="date"
                        value={from}
                        onChange={(e) => setFrom(e.target.value)}
                    />
                    <Input
                        type="date"
                        value={to}
                        onChange={(e) => setTo(e.target.value)}
                    />
                    <Button type="submit" variant="outline">
                        Filter
                    </Button>
                </form>

                <div className="overflow-x-auto rounded-lg border border-border">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-border bg-muted/50">
                                <th className="px-4 py-3 text-left font-medium">Kode</th>
                                <th className="px-4 py-3 text-left font-medium">Tanggal</th>
                                <th className="px-4 py-3 text-left font-medium">Jamaah</th>
                                <th className="px-4 py-3 text-left font-medium">Paket</th>
                                <th className="px-4 py-3 text-left font-medium">Tipe</th>
                                <th className="px-4 py-3 text-right font-medium">Jumlah</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pembayaran.data.map((p) => (
                                <tr key={p.id} className="border-b border-border/60">
                                    <td className="px-4 py-2 font-mono text-xs">
                                        {p.kode_pembayaran}
                                    </td>
                                    <td className="px-4 py-2">
                                        {formatDateShort(p.tanggal_bayar)}
                                    </td>
                                    <td className="px-4 py-2">
                                        {p.pendaftaran?.jamaah?.nama_lengkap ?? '-'}
                                    </td>
                                    <td className="px-4 py-2">
                                        {p.pendaftaran?.paket?.nama_paket ?? '-'}
                                    </td>
                                    <td className="px-4 py-2">{p.tipe}</td>
                                    <td className="px-4 py-2 text-right">
                                        <CurrencyDisplay amount={Number(p.jumlah)} />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}

LaporanKeuangan.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Laporan', href: '/admin/laporan' },
        { title: 'Keuangan', href: '/admin/laporan/keuangan' },
    ],
};

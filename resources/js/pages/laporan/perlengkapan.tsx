import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft, Download, Printer } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { formatDateShort } from '@/lib/timezone';
import type { Paginated } from '@/types';

type DistRow = {
    id: string;
    qty: number;
    status: string;
    tanggal_distribusi: string | null;
    perlengkapan?: { nama_item: string };
    jamaah?: { nama_lengkap: string; kode_jamaah: string };
    keberangkatan?: { nama_grup: string };
};

type Props = {
    distribusi: Paginated<DistRow>;
    filters: { status: string };
};

export default function LaporanPerlengkapan({ distribusi, filters }: Props) {
    const [status, setStatus] = useState(filters.status ?? '');

    const submit = (e?: React.FormEvent) => {
        e?.preventDefault();
        router.get(
            '/admin/laporan/perlengkapan',
            { status: status || undefined },
            { preserveState: true, replace: true },
        );
    };

    const exportUrl = `/admin/laporan/perlengkapan?${status ? `status=${status}&` : ''}export=1`;

    return (
        <>
            <Head title="Laporan Perlengkapan" />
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
                            Laporan Perlengkapan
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

                <form
                    onSubmit={submit}
                    className="flex flex-col gap-2 sm:flex-row print:hidden"
                >
                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        className="rounded-md border border-input bg-transparent px-3 py-2 text-sm"
                    >
                        <option value="">Semua Status</option>
                        <option value="belum_diterima">Belum Diterima</option>
                        <option value="diterima">Diterima</option>
                    </select>
                    <Button type="submit" variant="outline">
                        Filter
                    </Button>
                </form>

                <div className="overflow-x-auto rounded-lg border border-border">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-border bg-muted/50">
                                <th className="px-4 py-3 text-left font-medium">Kode Jamaah</th>
                                <th className="px-4 py-3 text-left font-medium">Nama</th>
                                <th className="px-4 py-3 text-left font-medium">Item</th>
                                <th className="px-4 py-3 text-right font-medium">Qty</th>
                                <th className="px-4 py-3 text-left font-medium">Status</th>
                                <th className="px-4 py-3 text-left font-medium">Tanggal Distribusi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {distribusi.data.map((d) => (
                                <tr key={d.id} className="border-b border-border/60">
                                    <td className="px-4 py-2 font-mono text-xs">
                                        {d.jamaah?.kode_jamaah ?? '-'}
                                    </td>
                                    <td className="px-4 py-2">
                                        {d.jamaah?.nama_lengkap ?? '-'}
                                    </td>
                                    <td className="px-4 py-2">
                                        {d.perlengkapan?.nama_item ?? '-'}
                                    </td>
                                    <td className="px-4 py-2 text-right">{d.qty}</td>
                                    <td className="px-4 py-2">{d.status}</td>
                                    <td className="px-4 py-2">
                                        {d.tanggal_distribusi
                                            ? formatDateShort(d.tanggal_distribusi)
                                            : '-'}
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

LaporanPerlengkapan.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Laporan', href: '/admin/laporan' },
        { title: 'Perlengkapan', href: '/admin/laporan/perlengkapan' },
    ],
};

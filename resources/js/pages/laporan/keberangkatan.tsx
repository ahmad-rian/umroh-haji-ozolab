import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft, Download, Printer } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { formatDateShort } from '@/lib/timezone';
import type { Paginated } from '@/types';

type KebRow = {
    id: string;
    slug: string;
    kode_keberangkatan: string;
    nama_grup: string;
    tanggal_berangkat: string;
    tanggal_pulang: string;
    kuota: number;
    terisi: number;
    status: string;
    pendaftaran_count?: number;
    paket?: { nama_paket: string };
};

type Props = {
    keberangkatan: Paginated<KebRow>;
    filters: { status: string };
};

export default function LaporanKeberangkatan({ keberangkatan, filters }: Props) {
    const [status, setStatus] = useState(filters.status ?? '');

    const submit = (e?: React.FormEvent) => {
        e?.preventDefault();
        router.get(
            '/admin/laporan/keberangkatan',
            { status: status || undefined },
            { preserveState: true, replace: true },
        );
    };

    const exportUrl = `/admin/laporan/keberangkatan?${status ? `status=${status}&` : ''}export=1`;

    return (
        <>
            <Head title="Laporan Keberangkatan" />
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
                            Laporan Keberangkatan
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
                        <option value="draft">Draft</option>
                        <option value="open">Open</option>
                        <option value="closed">Closed</option>
                        <option value="departed">Departed</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                    </select>
                    <Button type="submit" variant="outline">
                        Filter
                    </Button>
                </form>

                <div className="overflow-x-auto rounded-lg border border-border">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-border bg-muted/50">
                                <th className="px-4 py-3 text-left font-medium">Kode</th>
                                <th className="px-4 py-3 text-left font-medium">Nama Grup</th>
                                <th className="px-4 py-3 text-left font-medium">Paket</th>
                                <th className="px-4 py-3 text-left font-medium">Tgl Berangkat</th>
                                <th className="px-4 py-3 text-right font-medium">Kuota</th>
                                <th className="px-4 py-3 text-right font-medium">Terdaftar</th>
                                <th className="px-4 py-3 text-left font-medium">Status</th>
                                <th className="px-4 py-3 text-right font-medium">Manifest</th>
                            </tr>
                        </thead>
                        <tbody>
                            {keberangkatan.data.map((k) => (
                                <tr key={k.id} className="border-b border-border/60">
                                    <td className="px-4 py-2 font-mono text-xs">
                                        {k.kode_keberangkatan}
                                    </td>
                                    <td className="px-4 py-2">{k.nama_grup}</td>
                                    <td className="px-4 py-2">
                                        {k.paket?.nama_paket ?? '-'}
                                    </td>
                                    <td className="px-4 py-2">
                                        {formatDateShort(k.tanggal_berangkat)}
                                    </td>
                                    <td className="px-4 py-2 text-right">{k.kuota}</td>
                                    <td className="px-4 py-2 text-right">
                                        {k.pendaftaran_count ?? 0}
                                    </td>
                                    <td className="px-4 py-2">{k.status}</td>
                                    <td className="px-4 py-2 text-right">
                                        <Link
                                            href={`/admin/laporan/manifest/${k.slug}`}
                                            className="text-primary-500 hover:underline"
                                        >
                                            Lihat
                                        </Link>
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

LaporanKeberangkatan.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Laporan', href: '/admin/laporan' },
        { title: 'Keberangkatan', href: '/admin/laporan/keberangkatan' },
    ],
};

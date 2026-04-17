import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft, Download, Printer } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { formatDateShort } from '@/lib/timezone';
import type { Paginated } from '@/types';

type DokumenRow = {
    id: string;
    tipe_dokumen: string;
    status: string;
    created_at: string;
    jamaah?: { nama_lengkap: string; kode_jamaah: string };
};

type Props = {
    dokumen: Paginated<DokumenRow>;
    filters: { status: string };
};

export default function LaporanDokumen({ dokumen, filters }: Props) {
    const [status, setStatus] = useState(filters.status ?? '');

    const submit = (e?: React.FormEvent) => {
        e?.preventDefault();
        router.get(
            '/admin/laporan/dokumen',
            { status: status || undefined },
            { preserveState: true, replace: true },
        );
    };

    const exportUrl = `/admin/laporan/dokumen?${status ? `status=${status}&` : ''}export=1`;

    return (
        <>
            <Head title="Laporan Dokumen" />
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
                            Laporan Dokumen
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
                        <option value="belum_upload">Belum Upload</option>
                        <option value="diupload">Diupload</option>
                        <option value="diverifikasi">Diverifikasi</option>
                        <option value="ditolak">Ditolak</option>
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
                                <th className="px-4 py-3 text-left font-medium">Tipe Dokumen</th>
                                <th className="px-4 py-3 text-left font-medium">Status</th>
                                <th className="px-4 py-3 text-left font-medium">Tanggal</th>
                            </tr>
                        </thead>
                        <tbody>
                            {dokumen.data.map((d) => (
                                <tr key={d.id} className="border-b border-border/60">
                                    <td className="px-4 py-2 font-mono text-xs">
                                        {d.jamaah?.kode_jamaah ?? '-'}
                                    </td>
                                    <td className="px-4 py-2">
                                        {d.jamaah?.nama_lengkap ?? '-'}
                                    </td>
                                    <td className="px-4 py-2">{d.tipe_dokumen}</td>
                                    <td className="px-4 py-2">{d.status}</td>
                                    <td className="px-4 py-2">
                                        {formatDateShort(d.created_at)}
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

LaporanDokumen.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Laporan', href: '/admin/laporan' },
        { title: 'Dokumen', href: '/admin/laporan/dokumen' },
    ],
};

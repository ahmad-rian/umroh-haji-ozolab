import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft, Download, Printer, Search } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { formatDateShort } from '@/lib/timezone';
import type { Jamaah, Paginated } from '@/types';

type Props = {
    jamaah: Paginated<Jamaah>;
    filters: { q: string; keberangkatan_id: string };
    keberangkatanOptions: Array<{
        id: string;
        nama_grup: string;
        kode_keberangkatan: string;
    }>;
};

export default function LaporanJamaah({ jamaah, filters, keberangkatanOptions }: Props) {
    const [q, setQ] = useState(filters.q ?? '');
    const [kebId, setKebId] = useState(filters.keberangkatan_id ?? '');

    const submit = (e?: React.FormEvent) => {
        e?.preventDefault();
        router.get(
            '/admin/laporan/jamaah',
            { q: q || undefined, keberangkatan_id: kebId || undefined },
            { preserveState: true, replace: true },
        );
    };

    const exportUrl = () => {
        const params = new URLSearchParams();
        if (q) {
            params.set('q', q);
        }
        if (kebId) {
            params.set('keberangkatan_id', kebId);
        }
        params.set('export', '1');
        return `/admin/laporan/jamaah?${params.toString()}`;
    };

    return (
        <>
            <Head title="Laporan Jamaah" />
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
                            Laporan Jamaah
                        </h1>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" onClick={() => window.print()}>
                            <Printer className="size-4" />
                            Print
                        </Button>
                        <Button asChild>
                            <a href={exportUrl()}>
                                <Download className="size-4" />
                                Export CSV
                            </a>
                        </Button>
                    </div>
                </div>

                <div className="hidden print:block">
                    <h1 className="text-xl font-semibold">Laporan Jamaah</h1>
                </div>

                <form
                    onSubmit={submit}
                    className="flex flex-col gap-2 sm:flex-row print:hidden"
                >
                    <div className="relative flex-1">
                        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            value={q}
                            onChange={(e) => setQ(e.target.value)}
                            placeholder="Cari nama / kode..."
                            className="pl-9"
                        />
                    </div>
                    <select
                        value={kebId}
                        onChange={(e) => setKebId(e.target.value)}
                        className="rounded-md border border-input bg-transparent px-3 py-2 text-sm"
                    >
                        <option value="">Semua Keberangkatan</option>
                        {keberangkatanOptions.map((k) => (
                            <option key={k.id} value={k.id}>
                                {k.nama_grup} ({k.kode_keberangkatan})
                            </option>
                        ))}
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
                                <th className="px-4 py-3 text-left font-medium">Nama Lengkap</th>
                                <th className="px-4 py-3 text-left font-medium">Tanggal Lahir</th>
                                <th className="px-4 py-3 text-left font-medium">JK</th>
                                <th className="px-4 py-3 text-left font-medium">Kota</th>
                                <th className="px-4 py-3 text-left font-medium">WhatsApp</th>
                            </tr>
                        </thead>
                        <tbody>
                            {jamaah.data.map((j) => (
                                <tr key={j.id} className="border-b border-border/60">
                                    <td className="px-4 py-2 font-mono text-xs">
                                        {j.kode_jamaah}
                                    </td>
                                    <td className="px-4 py-2">{j.nama_lengkap}</td>
                                    <td className="px-4 py-2">
                                        {j.tanggal_lahir
                                            ? formatDateShort(j.tanggal_lahir)
                                            : '-'}
                                    </td>
                                    <td className="px-4 py-2">{j.jenis_kelamin}</td>
                                    <td className="px-4 py-2">{j.kabupaten ?? '-'}</td>
                                    <td className="px-4 py-2">{j.whatsapp ?? '-'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className="text-sm text-muted-foreground print:hidden">
                    Total {jamaah.total} jamaah
                </p>
            </div>
        </>
    );
}

LaporanJamaah.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Laporan', href: '/admin/laporan' },
        { title: 'Jamaah', href: '/admin/laporan/jamaah' },
    ],
};

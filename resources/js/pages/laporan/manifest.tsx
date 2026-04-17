import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Printer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatDateShort } from '@/lib/timezone';

type Pendaftaran = {
    id: string;
    nomor_pendaftaran: string;
    tipe_kamar: string;
    jamaah?: {
        kode_jamaah: string;
        nama_lengkap: string;
        jenis_kelamin: string;
        tanggal_lahir: string;
        nomor_paspor: string | null;
        whatsapp: string | null;
    };
};

type Keb = {
    id: string;
    slug: string;
    kode_keberangkatan: string;
    nama_grup: string;
    tanggal_berangkat: string;
    tanggal_pulang: string;
    paket?: { nama_paket: string };
    pembimbing?: { nama: string };
    pendaftaran?: Pendaftaran[];
};

type Props = { keberangkatan: Keb };

export default function LaporanManifest({ keberangkatan }: Props) {
    const list = keberangkatan.pendaftaran ?? [];

    return (
        <>
            <Head title={`Manifest ${keberangkatan.kode_keberangkatan}`} />
            <div className="flex flex-col gap-5 p-4 sm:p-6 print:p-0">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center print:hidden">
                    <div>
                        <Button asChild variant="ghost" size="sm">
                            <Link href="/admin/laporan/keberangkatan">
                                <ArrowLeft className="size-4" />
                                Kembali
                            </Link>
                        </Button>
                        <h1 className="mt-2 text-xl font-semibold sm:text-2xl">
                            Manifest Keberangkatan
                        </h1>
                    </div>
                    <Button onClick={() => window.print()}>
                        <Printer className="size-4" />
                        Print
                    </Button>
                </div>

                <div className="rounded-lg border border-border p-4">
                    <h2 className="text-lg font-semibold">
                        {keberangkatan.nama_grup}
                    </h2>
                    <p className="font-mono text-sm text-muted-foreground">
                        {keberangkatan.kode_keberangkatan}
                    </p>
                    <div className="mt-3 grid grid-cols-1 gap-2 text-sm sm:grid-cols-3">
                        <div>
                            <span className="text-muted-foreground">Paket: </span>
                            <span className="font-medium">
                                {keberangkatan.paket?.nama_paket ?? '-'}
                            </span>
                        </div>
                        <div>
                            <span className="text-muted-foreground">
                                Berangkat:{' '}
                            </span>
                            <span className="font-medium">
                                {formatDateShort(keberangkatan.tanggal_berangkat)}
                            </span>
                        </div>
                        <div>
                            <span className="text-muted-foreground">Pulang: </span>
                            <span className="font-medium">
                                {formatDateShort(keberangkatan.tanggal_pulang)}
                            </span>
                        </div>
                        {keberangkatan.pembimbing && (
                            <div className="sm:col-span-3">
                                <span className="text-muted-foreground">
                                    Pembimbing:{' '}
                                </span>
                                <span className="font-medium">
                                    {keberangkatan.pembimbing.nama}
                                </span>
                            </div>
                        )}
                    </div>
                </div>

                <div className="overflow-x-auto rounded-lg border border-border">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-border bg-muted/50">
                                <th className="px-4 py-3 text-left font-medium">No</th>
                                <th className="px-4 py-3 text-left font-medium">
                                    Kode Jamaah
                                </th>
                                <th className="px-4 py-3 text-left font-medium">
                                    Nama Lengkap
                                </th>
                                <th className="px-4 py-3 text-left font-medium">JK</th>
                                <th className="px-4 py-3 text-left font-medium">
                                    Tanggal Lahir
                                </th>
                                <th className="px-4 py-3 text-left font-medium">
                                    Nomor Paspor
                                </th>
                                <th className="px-4 py-3 text-left font-medium">
                                    Tipe Kamar
                                </th>
                                <th className="px-4 py-3 text-left font-medium">
                                    WhatsApp
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {list.map((p, i) => (
                                <tr key={p.id} className="border-b border-border/60">
                                    <td className="px-4 py-2">{i + 1}</td>
                                    <td className="px-4 py-2 font-mono text-xs">
                                        {p.jamaah?.kode_jamaah ?? '-'}
                                    </td>
                                    <td className="px-4 py-2 font-medium">
                                        {p.jamaah?.nama_lengkap ?? '-'}
                                    </td>
                                    <td className="px-4 py-2">
                                        {p.jamaah?.jenis_kelamin ?? '-'}
                                    </td>
                                    <td className="px-4 py-2">
                                        {p.jamaah?.tanggal_lahir
                                            ? formatDateShort(p.jamaah.tanggal_lahir)
                                            : '-'}
                                    </td>
                                    <td className="px-4 py-2">
                                        {p.jamaah?.nomor_paspor ?? '-'}
                                    </td>
                                    <td className="px-4 py-2">{p.tipe_kamar}</td>
                                    <td className="px-4 py-2">
                                        {p.jamaah?.whatsapp ?? '-'}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className="text-sm text-muted-foreground print:mt-4">
                    Total {list.length} jamaah terdaftar
                </p>
            </div>
        </>
    );
}

LaporanManifest.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Laporan', href: '/admin/laporan' },
        { title: 'Manifest', href: '#' },
    ],
};

import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Save } from 'lucide-react';
import { StatusBadge } from '@/components/status-badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';
import * as ManasikRoutes from '@/routes/manasik';
import {
    ABSENSI_STATUS_LABELS,
    ABSENSI_STATUS_TONES,
} from '@/types';
import type { AbsensiStatus, Manasik } from '@/types';

type JamaahRow = {
    id: string;
    nama_lengkap: string;
    kode_jamaah: string;
    status: AbsensiStatus;
    catatan: string | null;
};

type Props = {
    manasik: Manasik;
    jamaahList: JamaahRow[];
};

type AbsensiItem = {
    jamaah_id: string;
    status: AbsensiStatus;
    catatan: string;
};

export default function ManasikAbsensiPage({ manasik, jamaahList }: Props) {
    const { data, setData, post, processing } = useForm<{ absensi: AbsensiItem[] }>({
        absensi: jamaahList.map((j) => ({
            jamaah_id: j.id,
            status: j.status,
            catatan: j.catatan ?? '',
        })),
    });

    const updateItem = (index: number, field: keyof AbsensiItem, value: string) => {
        const updated = [...data.absensi];
        updated[index] = { ...updated[index], [field]: value };
        setData('absensi', updated);
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(`/admin/manasik/${manasik.slug}/absensi`);
    };

    const statuses: AbsensiStatus[] = ['hadir', 'tidak_hadir', 'izin'];

    return (
        <>
            <Head title={`Absensi - ${manasik.judul}`} />

            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <Button asChild variant="ghost" size="sm">
                            <Link href={ManasikRoutes.show(manasik.slug).url}>
                                <ArrowLeft className="size-4" />
                                Kembali
                            </Link>
                        </Button>
                        <h1 className="mt-2 text-xl font-semibold sm:text-2xl">
                            Absensi: {manasik.judul}
                        </h1>
                        {manasik.keberangkatan && (
                            <p className="text-sm text-muted-foreground">
                                {manasik.keberangkatan.nama_grup} ({manasik.keberangkatan.kode_keberangkatan})
                            </p>
                        )}
                    </div>
                </div>

                <form onSubmit={submit}>
                    <Card>
                        <CardHeader>
                            <CardTitle>
                                Daftar Jamaah ({jamaahList.length} orang)
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {jamaahList.length === 0 ? (
                                <p className="text-sm text-muted-foreground">
                                    Belum ada jamaah terdaftar di keberangkatan ini.
                                </p>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead className="border-b border-border bg-muted/50">
                                            <tr>
                                                <th className="px-3 py-2 text-left font-medium">No</th>
                                                <th className="px-3 py-2 text-left font-medium">Jamaah</th>
                                                <th className="px-3 py-2 text-left font-medium">Kode</th>
                                                {statuses.map((s) => (
                                                    <th key={s} className="px-3 py-2 text-center font-medium">
                                                        <StatusBadge tone={ABSENSI_STATUS_TONES[s]}>
                                                            {ABSENSI_STATUS_LABELS[s]}
                                                        </StatusBadge>
                                                    </th>
                                                ))}
                                                <th className="px-3 py-2 text-left font-medium">Catatan</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-border">
                                            {jamaahList.map((j, index) => (
                                                <tr key={j.id} className="transition-colors hover:bg-muted/30">
                                                    <td className="px-3 py-2 text-muted-foreground">{index + 1}</td>
                                                    <td className="px-3 py-2 font-medium">{j.nama_lengkap}</td>
                                                    <td className="px-3 py-2 font-mono text-xs text-muted-foreground">
                                                        {j.kode_jamaah}
                                                    </td>
                                                    {statuses.map((s) => (
                                                        <td key={s} className="px-3 py-2 text-center">
                                                            <input
                                                                type="radio"
                                                                name={`status-${j.id}`}
                                                                checked={data.absensi[index]?.status === s}
                                                                onChange={() => updateItem(index, 'status', s)}
                                                                className="size-4 accent-primary-500"
                                                            />
                                                        </td>
                                                    ))}
                                                    <td className="px-3 py-2">
                                                        <input
                                                            type="text"
                                                            className="w-full min-w-[120px] rounded-md border border-input bg-transparent px-2 py-1 text-sm"
                                                            value={data.absensi[index]?.catatan ?? ''}
                                                            onChange={(e) => updateItem(index, 'catatan', e.target.value)}
                                                            placeholder="Catatan..."
                                                        />
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {jamaahList.length > 0 && (
                        <div className="mt-4 flex justify-end">
                            <Button type="submit" disabled={processing}>
                                {processing && <Spinner />}
                                <Save className="size-4" />
                                Simpan Absensi
                            </Button>
                        </div>
                    )}
                </form>
            </div>
        </>
    );
}

ManasikAbsensiPage.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Manasik', href: '/admin/manasik' },
        { title: 'Absensi', href: '#' },
    ],
};

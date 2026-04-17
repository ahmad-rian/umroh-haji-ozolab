import { useForm } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Spinner } from '@/components/ui/spinner';
import * as KeberangkatanRoutes from '@/routes/keberangkatan';
import type { Keberangkatan, KeberangkatanStatus } from '@/types';
import { KEBERANGKATAN_STATUS_LABELS } from '@/types';

type Option = { id: string; label: string };
type PaketOption = Option & { jenis: string };
type PembimbingOption = Option & { tipe: string };

type Props = {
    keberangkatan?: Keberangkatan;
    paketOptions: PaketOption[];
    pembimbingOptions: PembimbingOption[];
};

type FormShape = {
    paket_id: string;
    nama_grup: string;
    tanggal_berangkat: string;
    tanggal_pulang: string;
    kuota: number | string;
    status: KeberangkatanStatus;
    pembimbing_id: string;
    muthawwif_id: string;
    handling_id: string;
    catatan: string;
    _method?: string;
};

const statusOptions: KeberangkatanStatus[] = [
    'draft',
    'open',
    'closed',
    'departed',
    'completed',
    'cancelled',
];

export function KeberangkatanForm({
    keberangkatan,
    paketOptions,
    pembimbingOptions,
}: Props) {
    const isEdit = !!keberangkatan;

    const formatDate = (val: string | undefined | null): string => {
        if (!val) {
            return '';
        }
        // Handle ISO date strings - extract YYYY-MM-DD
        return val.substring(0, 10);
    };

    const initial: FormShape = {
        paket_id: keberangkatan?.paket_id ?? '',
        nama_grup: keberangkatan?.nama_grup ?? '',
        tanggal_berangkat: formatDate(keberangkatan?.tanggal_berangkat),
        tanggal_pulang: formatDate(keberangkatan?.tanggal_pulang),
        kuota: keberangkatan?.kuota ?? '',
        status: keberangkatan?.status ?? 'draft',
        pembimbing_id: keberangkatan?.pembimbing_id ?? '',
        muthawwif_id: keberangkatan?.muthawwif_id ?? '',
        handling_id: keberangkatan?.handling_id ?? '',
        catatan: keberangkatan?.catatan ?? '',
    };

    if (isEdit) {
        initial._method = 'put';
    }

    const { data, setData, post, processing, errors } = useForm(initial);

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        const url = isEdit
            ? KeberangkatanRoutes.update(keberangkatan!.slug).url
            : KeberangkatanRoutes.store().url;
        post(url);
    };

    const pembimbingList = pembimbingOptions.filter(
        (p) => p.tipe === 'pembimbing',
    );
    const muthawwifList = pembimbingOptions.filter(
        (p) => p.tipe === 'muthawwif',
    );
    const handlingList = pembimbingOptions.filter(
        (p) => p.tipe === 'handling',
    );

    return (
        <form onSubmit={submit} className="flex flex-col gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Informasi Keberangkatan</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field label="Paket" required error={errors.paket_id}>
                        <Select
                            value={data.paket_id}
                            onValueChange={(v) => setData('paket_id', v)}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Pilih paket" />
                            </SelectTrigger>
                            <SelectContent>
                                {paketOptions.map((p) => (
                                    <SelectItem key={p.id} value={p.id}>
                                        {p.label} ({p.jenis})
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </Field>
                    <Field
                        label="Nama Grup"
                        required
                        error={errors.nama_grup}
                    >
                        <Input
                            value={data.nama_grup}
                            onChange={(e) =>
                                setData('nama_grup', e.target.value)
                            }
                            placeholder="Contoh: Grup Januari 2026"
                        />
                    </Field>
                    <Field
                        label="Tanggal Berangkat"
                        required
                        error={errors.tanggal_berangkat}
                    >
                        <Input
                            type="date"
                            value={data.tanggal_berangkat}
                            onChange={(e) =>
                                setData('tanggal_berangkat', e.target.value)
                            }
                        />
                    </Field>
                    <Field
                        label="Tanggal Pulang"
                        required
                        error={errors.tanggal_pulang}
                    >
                        <Input
                            type="date"
                            value={data.tanggal_pulang}
                            onChange={(e) =>
                                setData('tanggal_pulang', e.target.value)
                            }
                        />
                    </Field>
                    <Field label="Kuota" required error={errors.kuota}>
                        <Input
                            type="number"
                            min={1}
                            value={data.kuota}
                            onChange={(e) =>
                                setData('kuota', e.target.value)
                            }
                        />
                    </Field>
                    <Field label="Status" required error={errors.status}>
                        <Select
                            value={data.status}
                            onValueChange={(v) =>
                                setData('status', v as KeberangkatanStatus)
                            }
                        >
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {statusOptions.map((s) => (
                                    <SelectItem key={s} value={s}>
                                        {KEBERANGKATAN_STATUS_LABELS[s]}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </Field>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Petugas</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <Field label="Pembimbing" error={errors.pembimbing_id}>
                        <Select
                            value={data.pembimbing_id}
                            onValueChange={(v) =>
                                setData(
                                    'pembimbing_id',
                                    v === '__none__' ? '' : v,
                                )
                            }
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Pilih pembimbing" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="__none__">
                                    Tidak ada
                                </SelectItem>
                                {pembimbingList.map((p) => (
                                    <SelectItem key={p.id} value={p.id}>
                                        {p.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </Field>
                    <Field label="Muthawwif" error={errors.muthawwif_id}>
                        <Select
                            value={data.muthawwif_id}
                            onValueChange={(v) =>
                                setData(
                                    'muthawwif_id',
                                    v === '__none__' ? '' : v,
                                )
                            }
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Pilih muthawwif" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="__none__">
                                    Tidak ada
                                </SelectItem>
                                {muthawwifList.map((p) => (
                                    <SelectItem key={p.id} value={p.id}>
                                        {p.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </Field>
                    <Field label="Handling" error={errors.handling_id}>
                        <Select
                            value={data.handling_id}
                            onValueChange={(v) =>
                                setData(
                                    'handling_id',
                                    v === '__none__' ? '' : v,
                                )
                            }
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Pilih handling" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="__none__">
                                    Tidak ada
                                </SelectItem>
                                {handlingList.map((p) => (
                                    <SelectItem key={p.id} value={p.id}>
                                        {p.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </Field>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Catatan</CardTitle>
                </CardHeader>
                <CardContent>
                    <Field label="Catatan" error={errors.catatan} full>
                        <textarea
                            rows={4}
                            className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm"
                            value={data.catatan}
                            onChange={(e) =>
                                setData('catatan', e.target.value)
                            }
                            placeholder="Catatan tambahan untuk keberangkatan ini..."
                        />
                    </Field>
                </CardContent>
            </Card>

            <div className="flex justify-end">
                <Button type="submit" disabled={processing}>
                    {processing && <Spinner />}
                    {isEdit ? 'Simpan Perubahan' : 'Tambah Keberangkatan'}
                </Button>
            </div>
        </form>
    );
}

function Field({
    label,
    required,
    error,
    full,
    children,
}: {
    label: string;
    required?: boolean;
    error?: string;
    full?: boolean;
    children: React.ReactNode;
}) {
    return (
        <div className={`grid gap-1.5 ${full ? 'sm:col-span-2' : ''}`}>
            <Label>
                {label}
                {required && (
                    <span className="ml-0.5 text-destructive">*</span>
                )}
            </Label>
            {children}
            <InputError message={error} />
        </div>
    );
}

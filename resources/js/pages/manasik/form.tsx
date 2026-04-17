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
import * as ManasikRoutes from '@/routes/manasik';
import type { Manasik } from '@/types';

type KeberangkatanOption = { id: string; nama_grup: string; kode_keberangkatan: string };
type PembimbingOption = { id: string; nama: string };

type Props = {
    manasik?: Manasik;
    keberangkatanOptions: KeberangkatanOption[];
    pembimbingOptions: PembimbingOption[];
};

type FormShape = {
    keberangkatan_id: string;
    judul: string;
    tanggal: string;
    waktu_mulai: string;
    waktu_selesai: string;
    lokasi: string;
    pembimbing_id: string;
    materi: string;
    catatan: string;
    _method?: string;
};

export function ManasikForm({ manasik, keberangkatanOptions, pembimbingOptions }: Props) {
    const isEdit = !!manasik;

    const initial: FormShape = {
        keberangkatan_id: manasik?.keberangkatan_id ?? '',
        judul: manasik?.judul ?? '',
        tanggal: manasik?.tanggal?.split('T')[0] ?? '',
        waktu_mulai: manasik?.waktu_mulai ?? '',
        waktu_selesai: manasik?.waktu_selesai ?? '',
        lokasi: manasik?.lokasi ?? '',
        pembimbing_id: manasik?.pembimbing_id ?? '',
        materi: manasik?.materi ?? '',
        catatan: manasik?.catatan ?? '',
    };

    if (isEdit) {
        initial._method = 'put';
    }

    const { data, setData, post, processing, errors } = useForm(initial);

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        const url = isEdit
            ? ManasikRoutes.update(manasik!.slug).url
            : ManasikRoutes.store().url;
        post(url);
    };

    return (
        <form onSubmit={submit} className="flex flex-col gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Informasi Manasik</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field label="Keberangkatan" required error={errors.keberangkatan_id}>
                        <Select
                            value={data.keberangkatan_id}
                            onValueChange={(v) => setData('keberangkatan_id', v)}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Pilih keberangkatan" />
                            </SelectTrigger>
                            <SelectContent>
                                {keberangkatanOptions.map((k) => (
                                    <SelectItem key={k.id} value={k.id}>
                                        {k.nama_grup} ({k.kode_keberangkatan})
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </Field>
                    <Field label="Judul" required error={errors.judul}>
                        <Input
                            value={data.judul}
                            onChange={(e) => setData('judul', e.target.value)}
                        />
                    </Field>
                    <Field label="Tanggal" required error={errors.tanggal}>
                        <Input
                            type="date"
                            value={data.tanggal}
                            onChange={(e) => setData('tanggal', e.target.value)}
                        />
                    </Field>
                    <Field label="Lokasi" error={errors.lokasi}>
                        <Input
                            value={data.lokasi}
                            onChange={(e) => setData('lokasi', e.target.value)}
                        />
                    </Field>
                    <Field label="Waktu Mulai" error={errors.waktu_mulai}>
                        <Input
                            type="time"
                            value={data.waktu_mulai}
                            onChange={(e) => setData('waktu_mulai', e.target.value)}
                        />
                    </Field>
                    <Field label="Waktu Selesai" error={errors.waktu_selesai}>
                        <Input
                            type="time"
                            value={data.waktu_selesai}
                            onChange={(e) => setData('waktu_selesai', e.target.value)}
                        />
                    </Field>
                    <Field label="Pembimbing" error={errors.pembimbing_id}>
                        <Select
                            value={data.pembimbing_id || 'none'}
                            onValueChange={(v) => setData('pembimbing_id', v === 'none' ? '' : v)}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Pilih pembimbing" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="none">Tidak ada</SelectItem>
                                {pembimbingOptions.map((p) => (
                                    <SelectItem key={p.id} value={p.id}>
                                        {p.nama}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </Field>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Detail</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-4">
                    <Field label="Materi" error={errors.materi}>
                        <textarea
                            rows={4}
                            className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm"
                            value={data.materi}
                            onChange={(e) => setData('materi', e.target.value)}
                        />
                    </Field>
                    <Field label="Catatan" error={errors.catatan}>
                        <textarea
                            rows={3}
                            className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm"
                            value={data.catatan}
                            onChange={(e) => setData('catatan', e.target.value)}
                        />
                    </Field>
                </CardContent>
            </Card>

            <div className="flex justify-end">
                <Button type="submit" disabled={processing}>
                    {processing && <Spinner />}
                    {isEdit ? 'Simpan Perubahan' : 'Tambah Manasik'}
                </Button>
            </div>
        </form>
    );
}

function Field({
    label,
    required,
    error,
    children,
}: {
    label: string;
    required?: boolean;
    error?: string;
    children: React.ReactNode;
}) {
    return (
        <div className="grid gap-1.5">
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

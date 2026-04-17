import { useForm } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { CurrencyInput } from '@/components/ui/currency-input';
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
import * as PembayaranRoutes from '@/routes/pembayaran';
import type { Pembayaran } from '@/types';
import { PEMBAYARAN_TIPE_LABELS, PEMBAYARAN_METODE_LABELS } from '@/types';

type PendaftaranOption = { id: string; label: string; sisa: number };

type Props = {
    pembayaran?: Pembayaran;
    pendaftaranOptions: PendaftaranOption[];
};

type FormShape = {
    pendaftaran_id: string;
    tipe: string;
    jumlah: number;
    metode: string;
    rekening_pengirim: string;
    tanggal_bayar: string;
    bukti_bayar: File | null;
    keterangan: string;
    _method?: string;
};

export function PembayaranForm({ pembayaran, pendaftaranOptions }: Props) {
    const isEdit = !!pembayaran;

    const initial: FormShape = {
        pendaftaran_id: pembayaran?.pendaftaran_id ?? '',
        tipe: pembayaran?.tipe ?? '',
        jumlah: Number(pembayaran?.jumlah ?? 0),
        metode: pembayaran?.metode ?? '',
        rekening_pengirim: pembayaran?.rekening_pengirim ?? '',
        tanggal_bayar: pembayaran?.tanggal_bayar?.split('T')[0] ?? '',
        bukti_bayar: null,
        keterangan: pembayaran?.keterangan ?? '',
    };

    if (isEdit) {
        initial._method = 'put';
    }

    const { data, setData, post, processing, errors } = useForm(initial);

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        const url = isEdit
            ? PembayaranRoutes.update(pembayaran!.kode_pembayaran).url
            : PembayaranRoutes.store().url;
        post(url, { forceFormData: true });
    };

    return (
        <form onSubmit={submit} className="flex flex-col gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Data Pembayaran</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field label="Pendaftaran" required error={errors.pendaftaran_id}>
                        <Select
                            value={data.pendaftaran_id}
                            onValueChange={(v) => setData('pendaftaran_id', v)}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Pilih pendaftaran..." />
                            </SelectTrigger>
                            <SelectContent>
                                {pendaftaranOptions.map((opt) => (
                                    <SelectItem key={opt.id} value={opt.id}>
                                        {opt.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </Field>
                    <Field label="Tipe Pembayaran" required error={errors.tipe}>
                        <Select
                            value={data.tipe}
                            onValueChange={(v) => setData('tipe', v)}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Pilih tipe..." />
                            </SelectTrigger>
                            <SelectContent>
                                {Object.entries(PEMBAYARAN_TIPE_LABELS).map(([k, v]) => (
                                    <SelectItem key={k} value={k}>
                                        {v}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </Field>
                    <Field label="Jumlah" required error={errors.jumlah}>
                        <CurrencyInput
                            value={data.jumlah}
                            onChange={(v) => setData('jumlah', v)}
                        />
                    </Field>
                    <Field label="Metode Pembayaran" required error={errors.metode}>
                        <Select
                            value={data.metode}
                            onValueChange={(v) => setData('metode', v)}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Pilih metode..." />
                            </SelectTrigger>
                            <SelectContent>
                                {Object.entries(PEMBAYARAN_METODE_LABELS).map(([k, v]) => (
                                    <SelectItem key={k} value={k}>
                                        {v}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </Field>
                    <Field label="Rekening Pengirim" error={errors.rekening_pengirim}>
                        <Input
                            value={data.rekening_pengirim}
                            onChange={(e) => setData('rekening_pengirim', e.target.value)}
                            placeholder="Nama bank / No. rekening"
                        />
                    </Field>
                    <Field label="Tanggal Bayar" required error={errors.tanggal_bayar}>
                        <Input
                            type="date"
                            value={data.tanggal_bayar}
                            onChange={(e) => setData('tanggal_bayar', e.target.value)}
                        />
                    </Field>
                    <Field label="Bukti Bayar" error={errors.bukti_bayar}>
                        <Input
                            type="file"
                            accept="image/*"
                            onChange={(e) =>
                                setData('bukti_bayar', e.target.files?.[0] ?? null)
                            }
                        />
                        {pembayaran?.bukti_bayar && (
                            <a
                                href={`/storage/${pembayaran.bukti_bayar}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-1 text-xs text-primary-600 hover:underline"
                            >
                                Lihat bukti saat ini
                            </a>
                        )}
                    </Field>
                    <Field label="Keterangan" error={errors.keterangan} full>
                        <textarea
                            rows={3}
                            className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm"
                            value={data.keterangan}
                            onChange={(e) => setData('keterangan', e.target.value)}
                            placeholder="Catatan tambahan..."
                        />
                    </Field>
                </CardContent>
            </Card>

            <div className="flex justify-end">
                <Button type="submit" disabled={processing}>
                    {processing && <Spinner />}
                    {isEdit ? 'Simpan Perubahan' : 'Simpan Pembayaran'}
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

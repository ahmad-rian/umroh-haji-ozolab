import { useForm } from '@inertiajs/react';
import { Plus, Trash2 } from 'lucide-react';
import { useEffect } from 'react';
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
import * as PendaftaranRoutes from '@/routes/pendaftaran';
import type { Pendaftaran, PendaftaranStatus, TipeKamar } from '@/types';
import {
    PENDAFTARAN_STATUS_LABELS,
    TIPE_KAMAR_LABELS,
} from '@/types';

type JamaahOption = { id: string; label: string; whatsapp: string | null };
type PaketOption = {
    id: string;
    label: string;
    jenis: string;
    harga_quad: number;
    harga_triple: number;
    harga_double: number;
    harga_single: number;
};
type KeberangkatanOption = {
    id: string;
    label: string;
    kode: string;
    tanggal_berangkat: string | null;
};
type LayananOption = {
    id: string;
    label: string;
    kategori: string;
    satuan: string | null;
    harga_default: number;
};

type LayananRow = {
    id: string;
    harga: number;
    qty: number;
    catatan: string;
};

type Props = {
    pendaftaran?: Pendaftaran;
    jamaahOptions: JamaahOption[];
    paketOptions: PaketOption[];
    keberangkatanOptions: KeberangkatanOption[];
    layananOptions: LayananOption[];
};

type FormShape = {
    jamaah_id: string;
    paket_id: string;
    keberangkatan_id: string;
    tipe_kamar: TipeKamar | '';
    harga_paket: number;
    diskon: number;
    status: PendaftaranStatus;
    catatan: string;
    layanan: LayananRow[];
    _method?: string;
};

export function PendaftaranForm({
    pendaftaran,
    jamaahOptions,
    paketOptions,
    keberangkatanOptions,
    layananOptions,
}: Props) {
    const isEdit = !!pendaftaran;

    const initial: FormShape = {
        jamaah_id: pendaftaran?.jamaah_id ?? '',
        paket_id: pendaftaran?.paket_id ?? '',
        keberangkatan_id: pendaftaran?.keberangkatan_id ?? '',
        tipe_kamar: (pendaftaran?.tipe_kamar as TipeKamar) ?? '',
        harga_paket: Number(pendaftaran?.harga_paket ?? 0),
        diskon: Number(pendaftaran?.diskon ?? 0),
        status: pendaftaran?.status ?? 'pending',
        catatan: pendaftaran?.catatan ?? '',
        layanan:
            pendaftaran?.layanan?.map((l) => ({
                id: l.id,
                harga: Number(l.pivot.harga),
                qty: l.pivot.qty,
                catatan: l.pivot.catatan ?? '',
            })) ?? [],
    };

    if (isEdit) {
        initial._method = 'put';
    }

    const { data, setData, post, processing, errors } = useForm(initial);

    const selectedPaket = paketOptions.find((p) => p.id === data.paket_id);

    useEffect(() => {
        if (!selectedPaket || !data.tipe_kamar) {
            return;
        }

        const priceKey = `harga_${data.tipe_kamar}` as keyof PaketOption;
        const price = selectedPaket[priceKey] as number;
        if (price !== undefined) {
            setData('harga_paket', price);
        }
    }, [data.paket_id, data.tipe_kamar]);

    const layananTotal = data.layanan.reduce(
        (sum, l) => sum + l.harga * l.qty,
        0,
    );
    const totalHarga = data.harga_paket + layananTotal - data.diskon;

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        const url = isEdit
            ? PendaftaranRoutes.update(pendaftaran!.slug).url
            : PendaftaranRoutes.store().url;
        post(url, { forceFormData: true });
    };

    const addLayanan = () => {
        setData('layanan', [
            ...data.layanan,
            { id: '', harga: 0, qty: 1, catatan: '' },
        ]);
    };

    const removeLayanan = (index: number) => {
        setData(
            'layanan',
            data.layanan.filter((_, i) => i !== index),
        );
    };

    const updateLayanan = (
        index: number,
        field: keyof LayananRow,
        value: string | number,
    ) => {
        const next = [...data.layanan];
        next[index] = { ...next[index], [field]: value };

        if (field === 'id') {
            const opt = layananOptions.find((l) => l.id === value);
            if (opt) {
                next[index].harga = opt.harga_default;
            }
        }

        setData('layanan', next);
    };

    return (
        <form onSubmit={submit} className="flex flex-col gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Data Jamaah & Paket</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field label="Jamaah" required error={errors.jamaah_id}>
                        <Select
                            value={data.jamaah_id}
                            onValueChange={(v) => setData('jamaah_id', v)}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Pilih jamaah..." />
                            </SelectTrigger>
                            <SelectContent>
                                {jamaahOptions.map((j) => (
                                    <SelectItem key={j.id} value={j.id}>
                                        {j.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </Field>
                    <Field label="Paket" required error={errors.paket_id}>
                        <Select
                            value={data.paket_id}
                            onValueChange={(v) => setData('paket_id', v)}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Pilih paket..." />
                            </SelectTrigger>
                            <SelectContent>
                                {paketOptions.map((p) => (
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
                    <CardTitle>Tipe Kamar & Keberangkatan</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field
                        label="Tipe Kamar"
                        required
                        error={errors.tipe_kamar}
                    >
                        <Select
                            value={data.tipe_kamar}
                            onValueChange={(v) =>
                                setData('tipe_kamar', v as TipeKamar)
                            }
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Pilih tipe kamar..." />
                            </SelectTrigger>
                            <SelectContent>
                                {(
                                    Object.entries(TIPE_KAMAR_LABELS) as [
                                        TipeKamar,
                                        string,
                                    ][]
                                ).map(([k, v]) => (
                                    <SelectItem key={k} value={k}>
                                        {v}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </Field>
                    <Field
                        label="Keberangkatan"
                        error={errors.keberangkatan_id}
                    >
                        <Select
                            value={data.keberangkatan_id}
                            onValueChange={(v) =>
                                setData('keberangkatan_id', v)
                            }
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Pilih keberangkatan..." />
                            </SelectTrigger>
                            <SelectContent>
                                {keberangkatanOptions.map((k) => (
                                    <SelectItem key={k.id} value={k.id}>
                                        {k.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </Field>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Layanan Tambahan</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                    {data.layanan.map((row, i) => (
                        <div
                            key={i}
                            className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_140px_80px_1fr_auto]"
                        >
                            <Select
                                value={row.id}
                                onValueChange={(v) =>
                                    updateLayanan(i, 'id', v)
                                }
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Pilih layanan..." />
                                </SelectTrigger>
                                <SelectContent>
                                    {layananOptions.map((l) => (
                                        <SelectItem key={l.id} value={l.id}>
                                            {l.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <CurrencyInput
                                value={row.harga}
                                onChange={(v) => updateLayanan(i, 'harga', v)}
                            />
                            <Input
                                type="number"
                                min={1}
                                value={row.qty}
                                onChange={(e) =>
                                    updateLayanan(
                                        i,
                                        'qty',
                                        Number(e.target.value),
                                    )
                                }
                                placeholder="Qty"
                            />
                            <Input
                                value={row.catatan}
                                onChange={(e) =>
                                    updateLayanan(i, 'catatan', e.target.value)
                                }
                                placeholder="Catatan..."
                            />
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                onClick={() => removeLayanan(i)}
                                className="text-destructive"
                            >
                                <Trash2 className="size-4" />
                            </Button>
                        </div>
                    ))}
                    <InputError
                        message={
                            (errors as Record<string, string>)['layanan']
                        }
                    />
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={addLayanan}
                    >
                        <Plus className="size-4" />
                        Tambah Layanan
                    </Button>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Ringkasan Harga</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <Field
                        label="Harga Paket"
                        required
                        error={errors.harga_paket}
                    >
                        <CurrencyInput
                            value={data.harga_paket}
                            onChange={(v) => setData('harga_paket', v)}
                        />
                    </Field>
                    <Field label="Diskon" error={errors.diskon}>
                        <CurrencyInput
                            value={data.diskon}
                            onChange={(v) => setData('diskon', v)}
                        />
                    </Field>
                    <div className="grid gap-1.5">
                        <Label>Estimasi Total</Label>
                        <div className="flex h-9 items-center rounded-md border border-input bg-muted/50 px-3 text-sm font-semibold tabular-nums">
                            Rp{' '}
                            {totalHarga.toLocaleString('id-ID')}
                        </div>
                        <p className="text-xs text-muted-foreground">
                            Paket + Layanan (Rp{' '}
                            {layananTotal.toLocaleString('id-ID')}) - Diskon
                        </p>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Status & Catatan</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field label="Status" required error={errors.status}>
                        <Select
                            value={data.status}
                            onValueChange={(v) =>
                                setData('status', v as PendaftaranStatus)
                            }
                        >
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {(
                                    Object.entries(
                                        PENDAFTARAN_STATUS_LABELS,
                                    ) as [PendaftaranStatus, string][]
                                ).map(([k, v]) => (
                                    <SelectItem key={k} value={k}>
                                        {v}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </Field>
                    <Field label="Catatan" error={errors.catatan} full>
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
                    {isEdit ? 'Simpan Perubahan' : 'Buat Pendaftaran'}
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

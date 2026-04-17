import { useForm } from '@inertiajs/react';
import { IconPicker } from '@/components/icon-picker';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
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
import * as LayananRoutes from '@/routes/layanan';
import { LAYANAN_KATEGORI_LABELS   } from '@/types';
import type {Layanan, LayananKategori} from '@/types';

type Props = { layanan?: Layanan };

export function LayananForm({ layanan }: Props) {
    const isEdit = !!layanan;

    const initial: {
        nama: string;
        deskripsi: string;
        ikon: string;
        kategori: LayananKategori;
        harga_default: number;
        satuan: string;
        is_active: boolean;
        _method?: string;
    } = {
        nama: layanan?.nama ?? '',
        deskripsi: layanan?.deskripsi ?? '',
        ikon: layanan?.ikon ?? 'sparkles',
        kategori: layanan?.kategori ?? 'lainnya',
        harga_default: Number(layanan?.harga_default ?? 0),
        satuan: layanan?.satuan ?? 'per orang',
        is_active: layanan?.is_active ?? true,
    };

    if (isEdit) {
initial._method = 'put';
}

    const { data, setData, post, processing, errors } = useForm(initial);

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(
            isEdit
                ? LayananRoutes.update(layanan!.slug).url
                : LayananRoutes.store().url,
        );
    };

    return (
        <form onSubmit={submit} className="flex flex-col gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Informasi Layanan</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field label="Nama Layanan" required error={errors.nama}>
                        <Input
                            value={data.nama}
                            onChange={(e) => setData('nama', e.target.value)}
                        />
                    </Field>
                    <Field label="Kategori" required error={errors.kategori}>
                        <Select
                            value={data.kategori}
                            onValueChange={(v) =>
                                setData('kategori', v as LayananKategori)
                            }
                        >
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {Object.entries(LAYANAN_KATEGORI_LABELS).map(
                                    ([k, v]) => (
                                        <SelectItem key={k} value={k}>
                                            {v}
                                        </SelectItem>
                                    ),
                                )}
                            </SelectContent>
                        </Select>
                    </Field>
                    <Field
                        label="Harga Default"
                        required
                        error={errors.harga_default}
                    >
                        <CurrencyInput
                            value={data.harga_default}
                            onChange={(v) => setData('harga_default', v)}
                        />
                    </Field>
                    <Field label="Satuan" required error={errors.satuan}>
                        <Input
                            placeholder="per orang / per grup / per hari"
                            value={data.satuan}
                            onChange={(e) => setData('satuan', e.target.value)}
                        />
                    </Field>
                    <Field label="Deskripsi" error={errors.deskripsi} full>
                        <textarea
                            rows={3}
                            className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm"
                            value={data.deskripsi}
                            onChange={(e) =>
                                setData('deskripsi', e.target.value)
                            }
                        />
                    </Field>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Ikon</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                    <p className="text-sm text-muted-foreground">
                        Ikon terpilih:{' '}
                        <span className="font-mono text-foreground">
                            {data.ikon || '-'}
                        </span>
                    </p>
                    <IconPicker
                        value={data.ikon}
                        onChange={(v) => setData('ikon', v)}
                    />
                    <InputError message={errors.ikon} />
                </CardContent>
            </Card>

            <Card>
                <CardContent className="flex items-center gap-3 p-4">
                    <Checkbox
                        id="is_active"
                        checked={data.is_active}
                        onCheckedChange={(v) =>
                            setData('is_active', v === true)
                        }
                    />
                    <Label htmlFor="is_active">
                        Layanan aktif (bisa dipilih untuk paket)
                    </Label>
                </CardContent>
            </Card>

            <div className="flex justify-end">
                <Button type="submit" disabled={processing}>
                    {processing && <Spinner />}
                    {isEdit ? 'Simpan Perubahan' : 'Tambah Layanan'}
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

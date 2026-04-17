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
import { Spinner } from '@/components/ui/spinner';
import * as PerlengkapanRoutes from '@/routes/perlengkapan';
import type { Perlengkapan } from '@/types';

type Props = { perlengkapan?: Perlengkapan };

type FormShape = {
    nama_item: string;
    harga: number;
    stok: number;
    deskripsi: string;
    is_active: boolean;
    _method?: string;
};

export function PerlengkapanForm({ perlengkapan }: Props) {
    const isEdit = !!perlengkapan;

    const initial: FormShape = {
        nama_item: perlengkapan?.nama_item ?? '',
        harga: perlengkapan ? Number(perlengkapan.harga) : 0,
        stok: perlengkapan?.stok ?? 0,
        deskripsi: perlengkapan?.deskripsi ?? '',
        is_active: perlengkapan?.is_active ?? true,
    };

    if (isEdit) {
        initial._method = 'put';
    }

    const { data, setData, post, processing, errors } = useForm(initial);

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        const url = isEdit
            ? PerlengkapanRoutes.update(perlengkapan!.slug).url
            : PerlengkapanRoutes.store().url;
        post(url);
    };

    return (
        <form onSubmit={submit} className="flex flex-col gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Informasi Perlengkapan</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field label="Nama Item" required error={errors.nama_item} full>
                        <Input
                            value={data.nama_item}
                            onChange={(e) => setData('nama_item', e.target.value)}
                        />
                    </Field>
                    <Field label="Harga" required error={errors.harga}>
                        <CurrencyInput
                            value={data.harga}
                            onChange={(v) => setData('harga', v)}
                        />
                    </Field>
                    <Field label="Stok" required error={errors.stok}>
                        <Input
                            type="number"
                            min={0}
                            value={data.stok}
                            onChange={(e) => setData('stok', parseInt(e.target.value) || 0)}
                        />
                    </Field>
                    <Field label="Deskripsi" error={errors.deskripsi} full>
                        <textarea
                            rows={4}
                            className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm"
                            value={data.deskripsi}
                            onChange={(e) => setData('deskripsi', e.target.value)}
                        />
                    </Field>
                    <Field label="Status Aktif" error={errors.is_active}>
                        <label className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={data.is_active}
                                onChange={(e) => setData('is_active', e.target.checked)}
                                className="size-4 rounded border-input"
                            />
                            <span className="text-sm">Aktif</span>
                        </label>
                    </Field>
                </CardContent>
            </Card>

            <div className="flex justify-end">
                <Button type="submit" disabled={processing}>
                    {processing && <Spinner />}
                    {isEdit ? 'Simpan Perubahan' : 'Tambah Perlengkapan'}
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

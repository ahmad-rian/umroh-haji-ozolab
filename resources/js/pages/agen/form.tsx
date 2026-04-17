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
import { Spinner } from '@/components/ui/spinner';
import * as AgenRoutes from '@/routes/agen';
import type { Agen } from '@/types';

type Props = { agen?: Agen };

type FormShape = {
    nama: string;
    kontak: string;
    whatsapp: string;
    email: string;
    alamat: string;
    komisi_persen: number;
    is_active: boolean;
    catatan: string;
    _method?: string;
};

export function AgenForm({ agen }: Props) {
    const isEdit = !!agen;

    const initial: FormShape = {
        nama: agen?.nama ?? '',
        kontak: agen?.kontak ?? '',
        whatsapp: agen?.whatsapp ?? '',
        email: agen?.email ?? '',
        alamat: agen?.alamat ?? '',
        komisi_persen: agen ? Number(agen.komisi_persen) : 0,
        is_active: agen?.is_active ?? true,
        catatan: agen?.catatan ?? '',
    };

    if (isEdit) {
        initial._method = 'put';
    }

    const { data, setData, post, processing, errors } = useForm(initial);

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        const url = isEdit
            ? AgenRoutes.update(agen!.slug).url
            : AgenRoutes.store().url;
        post(url);
    };

    return (
        <form onSubmit={submit} className="flex flex-col gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Informasi Agen</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field label="Nama" required error={errors.nama}>
                        <Input
                            value={data.nama}
                            onChange={(e) => setData('nama', e.target.value)}
                        />
                    </Field>
                    <Field label="Kontak" error={errors.kontak}>
                        <Input
                            value={data.kontak}
                            onChange={(e) => setData('kontak', e.target.value)}
                        />
                    </Field>
                    <Field label="WhatsApp" error={errors.whatsapp}>
                        <Input
                            value={data.whatsapp}
                            onChange={(e) => setData('whatsapp', e.target.value)}
                            placeholder="6281234567890"
                        />
                    </Field>
                    <Field label="Email" error={errors.email}>
                        <Input
                            type="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                        />
                    </Field>
                    <Field label="Alamat" error={errors.alamat} full>
                        <Input
                            value={data.alamat}
                            onChange={(e) => setData('alamat', e.target.value)}
                        />
                    </Field>
                    <Field label="Komisi (%)" required error={errors.komisi_persen}>
                        <div className="relative">
                            <Input
                                type="number"
                                step="0.01"
                                min={0}
                                max={100}
                                value={data.komisi_persen}
                                onChange={(e) =>
                                    setData('komisi_persen', parseFloat(e.target.value) || 0)
                                }
                                className="pr-8"
                            />
                            <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-sm text-muted-foreground">
                                %
                            </span>
                        </div>
                    </Field>
                    {isEdit && (
                        <Field label="Kode Referral">
                            <Input
                                value={agen.kode_referral}
                                readOnly
                                className="bg-muted"
                            />
                        </Field>
                    )}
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
                    {isEdit ? 'Simpan Perubahan' : 'Tambah Agen'}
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

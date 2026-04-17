import { useForm } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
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
import * as DokumenRoutes from '@/routes/dokumen';
import { DOKUMEN_TIPE_LABELS } from '@/types';
import type { DokumenJamaah } from '@/types';

type SelectOption = { id: string; label: string };

type Props = {
    dokumen?: DokumenJamaah;
    jamaahOptions: SelectOption[];
    pendaftaranOptions: SelectOption[];
};

export function DokumenForm({ dokumen, jamaahOptions, pendaftaranOptions }: Props) {
    const isEdit = !!dokumen;

    const initial: Record<string, string | File | null> = {
        jamaah_id: dokumen?.jamaah_id ?? '',
        pendaftaran_id: dokumen?.pendaftaran_id ?? '',
        tipe_dokumen: dokumen?.tipe_dokumen ?? 'ktp',
        file: null,
        nomor_dokumen: dokumen?.nomor_dokumen ?? '',
        tanggal_terbit: dokumen?.tanggal_terbit ?? '',
        tanggal_kadaluarsa: dokumen?.tanggal_kadaluarsa ?? '',
        catatan: dokumen?.catatan ?? '',
    };

    if (isEdit) {
        initial._method = 'put';
    }

    const { data, setData, post, processing, errors } = useForm(initial);

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        const url = isEdit
            ? DokumenRoutes.update(dokumen!.id).url
            : DokumenRoutes.store().url;

        post(url, { forceFormData: true });
    };

    return (
        <form onSubmit={submit} className="flex flex-col gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Informasi Dokumen</CardTitle>
                    <CardDescription>
                        Data dokumen jamaah. Field bertanda * wajib diisi.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        <Field
                            label="Jamaah"
                            name="jamaah_id"
                            required
                            error={errors.jamaah_id}
                        >
                            <Select
                                value={String(data.jamaah_id ?? '')}
                                onValueChange={(v) => setData('jamaah_id', v)}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Pilih jamaah..." />
                                </SelectTrigger>
                                <SelectContent>
                                    {jamaahOptions.map((o) => (
                                        <SelectItem key={o.id} value={o.id}>
                                            {o.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </Field>

                        <Field
                            label="Pendaftaran"
                            name="pendaftaran_id"
                            error={errors.pendaftaran_id}
                        >
                            <Select
                                value={String(data.pendaftaran_id ?? '')}
                                onValueChange={(v) =>
                                    setData('pendaftaran_id', v === 'none' ? '' : v)
                                }
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Opsional..." />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="none">Tidak ada</SelectItem>
                                    {pendaftaranOptions.map((o) => (
                                        <SelectItem key={o.id} value={o.id}>
                                            {o.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </Field>

                        <Field
                            label="Tipe Dokumen"
                            name="tipe_dokumen"
                            required
                            error={errors.tipe_dokumen}
                        >
                            <Select
                                value={String(data.tipe_dokumen ?? 'ktp')}
                                onValueChange={(v) => setData('tipe_dokumen', v)}
                            >
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {Object.entries(DOKUMEN_TIPE_LABELS).map(([k, v]) => (
                                        <SelectItem key={k} value={k}>
                                            {v}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </Field>

                        <Field
                            label="File Dokumen"
                            name="file"
                            error={errors.file}
                        >
                            <Input
                                id="file"
                                type="file"
                                accept=".jpg,.jpeg,.png,.pdf"
                                onChange={(e) =>
                                    setData('file', e.target.files?.[0] ?? null)
                                }
                            />
                            {isEdit && dokumen?.file_path && (
                                <a
                                    href={`/storage/${dokumen.file_path}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-xs text-primary-600 hover:underline"
                                >
                                    Lihat berkas saat ini
                                </a>
                            )}
                        </Field>

                        <Field
                            label="Nomor Dokumen"
                            name="nomor_dokumen"
                            error={errors.nomor_dokumen}
                        >
                            <Input
                                value={String(data.nomor_dokumen ?? '')}
                                onChange={(e) =>
                                    setData('nomor_dokumen', e.target.value)
                                }
                                placeholder="Contoh: nomor paspor"
                            />
                        </Field>

                        <Field
                            label="Tanggal Terbit"
                            name="tanggal_terbit"
                            error={errors.tanggal_terbit}
                        >
                            <Input
                                type="date"
                                value={String(data.tanggal_terbit ?? '')}
                                onChange={(e) =>
                                    setData('tanggal_terbit', e.target.value)
                                }
                            />
                        </Field>

                        <Field
                            label="Tanggal Kadaluarsa"
                            name="tanggal_kadaluarsa"
                            error={errors.tanggal_kadaluarsa}
                        >
                            <Input
                                type="date"
                                value={String(data.tanggal_kadaluarsa ?? '')}
                                onChange={(e) =>
                                    setData('tanggal_kadaluarsa', e.target.value)
                                }
                            />
                        </Field>

                        <Field
                            label="Catatan"
                            name="catatan"
                            error={errors.catatan}
                            full
                        >
                            <textarea
                                rows={3}
                                className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs"
                                value={String(data.catatan ?? '')}
                                onChange={(e) => setData('catatan', e.target.value)}
                            />
                        </Field>
                    </div>
                </CardContent>
            </Card>

            <div className="flex items-center justify-end gap-3">
                <Button type="submit" disabled={processing}>
                    {processing && <Spinner />}
                    {isEdit ? 'Simpan Perubahan' : 'Tambah Dokumen'}
                </Button>
            </div>
        </form>
    );
}

function Field({
    label,
    name,
    required,
    error,
    full,
    children,
}: {
    label: string;
    name: string;
    required?: boolean;
    error?: string;
    full?: boolean;
    children: React.ReactNode;
}) {
    return (
        <div
            className={`grid gap-1.5 ${full ? 'sm:col-span-2 lg:col-span-3' : ''}`}
        >
            <Label htmlFor={name}>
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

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
import * as PembimbingRoutes from '@/routes/pembimbing';
import type { Pembimbing } from '@/types';

type Props = { pembimbing?: Pembimbing };

type FormShape = {
    nama: string;
    tipe: 'pembimbing' | 'muthawwif' | 'handling';
    telepon: string;
    whatsapp: string;
    email: string;
    bio: string;
    sertifikasi: string;
    foto: File | null;
    is_active: boolean;
    _method?: string;
};

export function PembimbingForm({ pembimbing }: Props) {
    const isEdit = !!pembimbing;

    const initial: FormShape = {
        nama: pembimbing?.nama ?? '',
        tipe: pembimbing?.tipe ?? 'pembimbing',
        telepon: pembimbing?.telepon ?? '',
        whatsapp: pembimbing?.whatsapp ?? '',
        email: pembimbing?.email ?? '',
        bio: pembimbing?.bio ?? '',
        sertifikasi: pembimbing?.sertifikasi ?? '',
        foto: null,
        is_active: pembimbing?.is_active ?? true,
    };

    if (isEdit) {
        initial._method = 'put';
    }

    const { data, setData, post, processing, errors } = useForm(initial);

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        const url = isEdit
            ? PembimbingRoutes.update(pembimbing!.slug).url
            : PembimbingRoutes.store().url;
        post(url, { forceFormData: true });
    };

    return (
        <form onSubmit={submit} className="flex flex-col gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Informasi Dasar</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field label="Nama" required error={errors.nama}>
                        <Input
                            value={data.nama}
                            onChange={(e) => setData('nama', e.target.value)}
                        />
                    </Field>
                    <Field label="Tipe" required error={errors.tipe}>
                        <Select
                            value={data.tipe}
                            onValueChange={(v) =>
                                setData('tipe', v as FormShape['tipe'])
                            }
                        >
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="pembimbing">Pembimbing</SelectItem>
                                <SelectItem value="muthawwif">Muthawwif</SelectItem>
                                <SelectItem value="handling">Handling</SelectItem>
                            </SelectContent>
                        </Select>
                    </Field>
                    <Field label="Telepon" error={errors.telepon}>
                        <Input
                            value={data.telepon}
                            onChange={(e) => setData('telepon', e.target.value)}
                        />
                    </Field>
                    <Field label="WhatsApp" error={errors.whatsapp}>
                        <Input
                            value={data.whatsapp}
                            onChange={(e) => setData('whatsapp', e.target.value)}
                        />
                    </Field>
                    <Field label="Email" error={errors.email} full>
                        <Input
                            type="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                        />
                    </Field>
                    <Field label="Sertifikasi" error={errors.sertifikasi} full>
                        <Input
                            value={data.sertifikasi}
                            onChange={(e) => setData('sertifikasi', e.target.value)}
                        />
                    </Field>
                    <Field label="Bio" error={errors.bio} full>
                        <textarea
                            rows={4}
                            className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm"
                            value={data.bio}
                            onChange={(e) => setData('bio', e.target.value)}
                        />
                    </Field>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Foto</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field label="Foto" error={errors.foto}>
                        <Input
                            type="file"
                            accept="image/*"
                            onChange={(e) =>
                                setData('foto', e.target.files?.[0] ?? null)
                            }
                        />
                        {pembimbing?.foto && (
                            <a
                                href={`/storage/${pembimbing.foto}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-1 text-xs text-primary-600 hover:underline"
                            >
                                Foto saat ini
                            </a>
                        )}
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
                    {isEdit ? 'Simpan Perubahan' : 'Tambah Pembimbing'}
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

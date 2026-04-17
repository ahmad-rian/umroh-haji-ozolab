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
import { Head, router, useForm } from '@inertiajs/react';
import { Trash2, Upload } from 'lucide-react';
import { useRef, useState } from 'react';

type Definition = {
    key: string;
    label: string;
    type: string;
    group: string;
    input?: string;
    hint?: string;
};

type Props = {
    definitions: Definition[];
    values: Record<string, string>;
    assetUrls: Record<string, string>;
};

const GROUP_LABELS: Record<string, string> = {
    umum: 'Informasi Umum',
    branding: 'Logo & Favicon',
    whatsapp: 'WhatsApp',
    rekening: 'Rekening Bank',
};

type FormData = Record<string, string | File | boolean | null>;

export default function PengaturanIndex({
    definitions,
    values,
    assetUrls,
}: Props) {
    const initial: FormData = { _method: 'put' };

    for (const d of definitions) {
        if (d.input === 'image') {
            initial[d.key] = null;
            initial[`${d.key}_remove`] = false;
        } else {
            initial[d.key] = values[d.key] ?? '';
        }
    }

    const { data, setData, post, processing, errors, reset } =
        useForm<FormData>(initial);

    const [previews, setPreviews] = useState<Record<string, string | null>>(
        () =>
            Object.fromEntries(
                definitions
                    .filter((d) => d.input === 'image')
                    .map((d) => [d.key, assetUrls[d.key] ?? null]),
            ),
    );

    const fileRefs = useRef<Record<string, HTMLInputElement | null>>({});

    const groups: Record<string, Definition[]> = {};
    for (const d of definitions) {
        if (!groups[d.group]) {
            groups[d.group] = [];
        }
        groups[d.group].push(d);
    }

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/admin/pengaturan', {
            forceFormData: true,
            onSuccess: () => {
                definitions
                    .filter((d) => d.input === 'image')
                    .forEach((d) => {
                        setData(d.key, null);
                        setData(`${d.key}_remove`, false);
                        if (fileRefs.current[d.key]) {
                            fileRefs.current[d.key]!.value = '';
                        }
                    });
                router.reload({ only: ['values', 'assetUrls'] });
            },
        });
    };

    const handleFileChange = (key: string, file: File | null) => {
        setData(key, file);
        setData(`${key}_remove`, false);

        if (!file) {
            setPreviews((p) => ({ ...p, [key]: assetUrls[key] ?? null }));

            return;
        }

        const reader = new FileReader();
        reader.onload = () =>
            setPreviews((p) => ({ ...p, [key]: reader.result as string }));
        reader.readAsDataURL(file);
    };

    const handleRemove = (key: string) => {
        setData(key, null);
        setData(`${key}_remove`, true);
        setPreviews((p) => ({ ...p, [key]: null }));
        if (fileRefs.current[key]) {
            fileRefs.current[key]!.value = '';
        }
    };

    return (
        <>
            <Head title="Pengaturan Situs" />
            <div className="flex flex-col gap-5 p-4 sm:p-6">
                <div>
                    <h1 className="text-xl font-semibold sm:text-2xl">
                        Pengaturan Situs
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Identitas perusahaan, logo, favicon, kontak, dan
                        rekening pembayaran. Perubahan langsung tersinkronisasi
                        ke seluruh halaman.
                    </p>
                </div>

                <form onSubmit={submit} className="flex flex-col gap-5">
                    {Object.entries(groups).map(([groupKey, defs]) => (
                        <Card key={groupKey}>
                            <CardHeader>
                                <CardTitle>
                                    {GROUP_LABELS[groupKey] ?? groupKey}
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                {defs.map((d) => {
                                    if (d.input === 'image') {
                                        const preview = previews[d.key];

                                        return (
                                            <div
                                                key={d.key}
                                                className="sm:col-span-2 grid gap-2"
                                            >
                                                <Label>{d.label}</Label>
                                                <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                                                    <div
                                                        className={`flex size-24 items-center justify-center overflow-hidden rounded-md border bg-muted/40 ${
                                                            d.key ===
                                                            'company_favicon'
                                                                ? 'size-16'
                                                                : ''
                                                        }`}
                                                    >
                                                        {preview ? (
                                                            <img
                                                                src={preview}
                                                                alt={d.label}
                                                                className="size-full object-contain"
                                                            />
                                                        ) : (
                                                            <span className="text-xs text-muted-foreground">
                                                                Belum ada
                                                            </span>
                                                        )}
                                                    </div>

                                                    <div className="flex flex-wrap gap-2">
                                                        <input
                                                            ref={(el) => {
                                                                fileRefs.current[
                                                                    d.key
                                                                ] = el;
                                                            }}
                                                            type="file"
                                                            accept="image/*"
                                                            className="hidden"
                                                            onChange={(e) =>
                                                                handleFileChange(
                                                                    d.key,
                                                                    e.target
                                                                        .files?.[0] ??
                                                                        null,
                                                                )
                                                            }
                                                        />
                                                        <Button
                                                            type="button"
                                                            variant="outline"
                                                            size="sm"
                                                            onClick={() =>
                                                                fileRefs.current[
                                                                    d.key
                                                                ]?.click()
                                                            }
                                                        >
                                                            <Upload className="size-4" />
                                                            Unggah
                                                        </Button>
                                                        {preview && (
                                                            <Button
                                                                type="button"
                                                                variant="outline"
                                                                size="sm"
                                                                onClick={() =>
                                                                    handleRemove(
                                                                        d.key,
                                                                    )
                                                                }
                                                            >
                                                                <Trash2 className="size-4" />
                                                                Hapus
                                                            </Button>
                                                        )}
                                                    </div>
                                                </div>
                                                {d.hint && (
                                                    <p className="text-xs text-muted-foreground">
                                                        {d.hint}
                                                    </p>
                                                )}
                                                <InputError
                                                    message={errors[d.key]}
                                                />
                                            </div>
                                        );
                                    }

                                    if (d.input === 'textarea') {
                                        return (
                                            <div
                                                key={d.key}
                                                className="sm:col-span-2 grid gap-1.5"
                                            >
                                                <Label>{d.label}</Label>
                                                <textarea
                                                    rows={3}
                                                    className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none"
                                                    value={
                                                        (data[d.key] as string) ??
                                                        ''
                                                    }
                                                    onChange={(e) =>
                                                        setData(
                                                            d.key,
                                                            e.target.value,
                                                        )
                                                    }
                                                />
                                                <InputError
                                                    message={errors[d.key]}
                                                />
                                            </div>
                                        );
                                    }

                                    return (
                                        <div
                                            key={d.key}
                                            className="grid gap-1.5"
                                        >
                                            <Label>{d.label}</Label>
                                            <Input
                                                value={
                                                    (data[d.key] as string) ??
                                                    ''
                                                }
                                                onChange={(e) =>
                                                    setData(
                                                        d.key,
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                            <InputError
                                                message={errors[d.key]}
                                            />
                                        </div>
                                    );
                                })}
                            </CardContent>
                        </Card>
                    ))}

                    <div className="flex justify-end">
                        <Button type="submit" disabled={processing}>
                            {processing && <Spinner />}
                            Simpan Pengaturan
                        </Button>
                    </div>
                </form>
            </div>
        </>
    );
}

PengaturanIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Pengaturan Situs', href: '/admin/pengaturan' },
    ],
};

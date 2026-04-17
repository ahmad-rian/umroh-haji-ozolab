import { useForm } from '@inertiajs/react';
import { Plus, Trash2 } from 'lucide-react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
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
import * as HotelRoutes from '@/routes/hotel';
import type { Hotel, HotelFasilitas, HotelTipeKamar } from '@/types';

type Props = { hotel?: Hotel };

type FormShape = {
    nama_hotel: string;
    kota: 'mekkah' | 'madinah';
    bintang: number;
    alamat: string;
    jarak_ke_masjid: string;
    jarak_meter: number | string;
    latitude: string;
    longitude: string;
    telepon: string;
    website: string;
    thumbnail: File | null;
    galeri: File[];
    fasilitas: HotelFasilitas[];
    tipe_kamar_tersedia: HotelTipeKamar[];
    harga_per_malam_double: number;
    harga_per_malam_triple: number;
    harga_per_malam_quad: number;
    rating: string;
    deskripsi: string;
    is_active: boolean;
    _method?: string;
};

export function HotelForm({ hotel }: Props) {
    const isEdit = !!hotel;

    const initial: FormShape = {
        nama_hotel: hotel?.nama_hotel ?? '',
        kota: hotel?.kota ?? 'mekkah',
        bintang: hotel?.bintang ?? 4,
        alamat: hotel?.alamat ?? '',
        jarak_ke_masjid: hotel?.jarak_ke_masjid ?? '',
        jarak_meter: hotel?.jarak_meter ?? '',
        latitude: hotel?.latitude?.toString() ?? '',
        longitude: hotel?.longitude?.toString() ?? '',
        telepon: hotel?.telepon ?? '',
        website: hotel?.website ?? '',
        thumbnail: null,
        galeri: [],
        fasilitas: hotel?.fasilitas ?? [],
        tipe_kamar_tersedia: hotel?.tipe_kamar_tersedia ?? [],
        harga_per_malam_double: Number(hotel?.harga_per_malam_double ?? 0),
        harga_per_malam_triple: Number(hotel?.harga_per_malam_triple ?? 0),
        harga_per_malam_quad: Number(hotel?.harga_per_malam_quad ?? 0),
        rating: hotel?.rating?.toString() ?? '',
        deskripsi: hotel?.deskripsi ?? '',
        is_active: hotel?.is_active ?? true,
    };

    if (isEdit) {
initial._method = 'put';
}

    const { data, setData, post, processing, errors } = useForm(initial);

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        const url = isEdit
            ? HotelRoutes.update(hotel!.slug).url
            : HotelRoutes.store().url;
        post(url, { forceFormData: true });
    };

    return (
        <form onSubmit={submit} className="flex flex-col gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Informasi Dasar</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field label="Nama Hotel" required error={errors.nama_hotel}>
                        <Input
                            value={data.nama_hotel}
                            onChange={(e) => setData('nama_hotel', e.target.value)}
                        />
                    </Field>
                    <Field label="Kota" required error={errors.kota}>
                        <Select
                            value={data.kota}
                            onValueChange={(v) =>
                                setData('kota', v as 'mekkah' | 'madinah')
                            }
                        >
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="mekkah">Mekkah</SelectItem>
                                <SelectItem value="madinah">Madinah</SelectItem>
                            </SelectContent>
                        </Select>
                    </Field>
                    <Field label="Bintang (1-5)" required error={errors.bintang}>
                        <Input
                            type="number"
                            min={1}
                            max={5}
                            value={data.bintang}
                            onChange={(e) =>
                                setData('bintang', Number(e.target.value))
                            }
                        />
                    </Field>
                    <Field label="Jarak ke Masjid" error={errors.jarak_ke_masjid}>
                        <Input
                            placeholder="200m / 1km"
                            value={data.jarak_ke_masjid}
                            onChange={(e) =>
                                setData('jarak_ke_masjid', e.target.value)
                            }
                        />
                    </Field>
                    <Field label="Jarak (meter)" error={errors.jarak_meter}>
                        <Input
                            type="number"
                            min={0}
                            value={data.jarak_meter}
                            onChange={(e) =>
                                setData('jarak_meter', e.target.value)
                            }
                        />
                    </Field>
                    <Field label="Telepon" error={errors.telepon}>
                        <Input
                            value={data.telepon}
                            onChange={(e) => setData('telepon', e.target.value)}
                        />
                    </Field>
                    <Field label="Website" error={errors.website} full>
                        <Input
                            type="url"
                            placeholder="https://"
                            value={data.website}
                            onChange={(e) => setData('website', e.target.value)}
                        />
                    </Field>
                    <Field label="Alamat" error={errors.alamat} full>
                        <textarea
                            rows={2}
                            className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm"
                            value={data.alamat}
                            onChange={(e) => setData('alamat', e.target.value)}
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
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Foto Hotel</CardTitle>
                    <CardDescription>
                        Thumbnail tampil di kartu hotel; galeri tampil di halaman detail.
                    </CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field label="Thumbnail" error={errors.thumbnail}>
                        <Input
                            type="file"
                            accept="image/*"
                            onChange={(e) =>
                                setData(
                                    'thumbnail',
                                    e.target.files?.[0] ?? null,
                                )
                            }
                        />
                        {hotel?.thumbnail && (
                            <a
                                href={`/storage/${hotel.thumbnail}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-1 text-xs text-primary-600 hover:underline"
                            >
                                Thumbnail saat ini
                            </a>
                        )}
                    </Field>
                    <Field
                        label="Tambah Foto Galeri"
                        error={(errors as Record<string, string>)['galeri']}
                    >
                        <Input
                            type="file"
                            multiple
                            accept="image/*"
                            onChange={(e) =>
                                setData(
                                    'galeri',
                                    Array.from(e.target.files ?? []),
                                )
                            }
                        />
                    </Field>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Harga Referensi (per malam, IDR)</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <Field
                        label="Double"
                        error={errors.harga_per_malam_double}
                    >
                        <CurrencyInput
                            value={data.harga_per_malam_double}
                            onChange={(v) =>
                                setData('harga_per_malam_double', v)
                            }
                        />
                    </Field>
                    <Field
                        label="Triple"
                        error={errors.harga_per_malam_triple}
                    >
                        <CurrencyInput
                            value={data.harga_per_malam_triple}
                            onChange={(v) =>
                                setData('harga_per_malam_triple', v)
                            }
                        />
                    </Field>
                    <Field label="Quad" error={errors.harga_per_malam_quad}>
                        <CurrencyInput
                            value={data.harga_per_malam_quad}
                            onChange={(v) =>
                                setData('harga_per_malam_quad', v)
                            }
                        />
                    </Field>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Fasilitas</CardTitle>
                    <CardDescription>
                        Daftar fasilitas yang tersedia di hotel.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                    {data.fasilitas.map((f, i) => (
                        <div
                            key={i}
                            className="grid grid-cols-1 gap-2 sm:grid-cols-[140px_1fr_auto]"
                        >
                            <Input
                                placeholder="ikon (wifi, bath, ...)"
                                value={f.icon ?? ''}
                                onChange={(e) => {
                                    const next = [...data.fasilitas];
                                    next[i] = { ...f, icon: e.target.value };
                                    setData('fasilitas', next);
                                }}
                            />
                            <Input
                                placeholder="WiFi Gratis"
                                value={f.label}
                                onChange={(e) => {
                                    const next = [...data.fasilitas];
                                    next[i] = { ...f, label: e.target.value };
                                    setData('fasilitas', next);
                                }}
                            />
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                onClick={() =>
                                    setData(
                                        'fasilitas',
                                        data.fasilitas.filter(
                                            (_, j) => j !== i,
                                        ),
                                    )
                                }
                                className="text-destructive"
                            >
                                <Trash2 className="size-4" />
                            </Button>
                        </div>
                    ))}
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                            setData('fasilitas', [
                                ...data.fasilitas,
                                { icon: '', label: '' },
                            ])
                        }
                    >
                        <Plus className="size-4" />
                        Tambah Fasilitas
                    </Button>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Tipe Kamar Tersedia</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                    {data.tipe_kamar_tersedia.map((k, i) => (
                        <div
                            key={i}
                            className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_120px_120px_auto]"
                        >
                            <Input
                                placeholder="double / triple / quad"
                                value={k.tipe}
                                onChange={(e) => {
                                    const next = [
                                        ...data.tipe_kamar_tersedia,
                                    ];
                                    next[i] = { ...k, tipe: e.target.value };
                                    setData('tipe_kamar_tersedia', next);
                                }}
                            />
                            <Input
                                type="number"
                                min={1}
                                placeholder="kapasitas"
                                value={k.kapasitas ?? ''}
                                onChange={(e) => {
                                    const next = [
                                        ...data.tipe_kamar_tersedia,
                                    ];
                                    next[i] = {
                                        ...k,
                                        kapasitas: Number(e.target.value),
                                    };
                                    setData('tipe_kamar_tersedia', next);
                                }}
                            />
                            <Input
                                type="number"
                                min={0}
                                placeholder="luas (m²)"
                                value={k.luas_m2 ?? ''}
                                onChange={(e) => {
                                    const next = [
                                        ...data.tipe_kamar_tersedia,
                                    ];
                                    next[i] = {
                                        ...k,
                                        luas_m2: Number(e.target.value),
                                    };
                                    setData('tipe_kamar_tersedia', next);
                                }}
                            />
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                onClick={() =>
                                    setData(
                                        'tipe_kamar_tersedia',
                                        data.tipe_kamar_tersedia.filter(
                                            (_, j) => j !== i,
                                        ),
                                    )
                                }
                                className="text-destructive"
                            >
                                <Trash2 className="size-4" />
                            </Button>
                        </div>
                    ))}
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                            setData('tipe_kamar_tersedia', [
                                ...data.tipe_kamar_tersedia,
                                { tipe: '', kapasitas: 2 },
                            ])
                        }
                    >
                        <Plus className="size-4" />
                        Tambah Tipe Kamar
                    </Button>
                </CardContent>
            </Card>

            <div className="flex justify-end">
                <Button type="submit" disabled={processing}>
                    {processing && <Spinner />}
                    {isEdit ? 'Simpan Perubahan' : 'Tambah Hotel'}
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

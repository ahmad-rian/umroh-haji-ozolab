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
import * as PaketRoutes from '@/routes/paket';
import {
    
    
    
    
    
    
    PAKET_JENIS_LABELS,
    PAKET_KATEGORI_LABELS
} from '@/types';
import type {Paket, PaketFasilitas, PaketItineraryItem, PaketJenis, PaketKategori, PaketKelasPenerbangan} from '@/types';

type HotelOption = { id: string; label: string; kota: string };
type LayananOption = {
    id: string;
    label: string;
    kategori: string;
    satuan: string;
    harga_default: number;
};

type LayananRow = {
    id: string;
    included: boolean;
    harga_tambahan: number;
    catatan: string;
};

type Props = {
    paket?: Paket;
    hotels: HotelOption[];
    layanan: LayananOption[];
};

export function PaketForm({ paket, hotels, layanan }: Props) {
    const isEdit = !!paket;

    const initialLayanan: LayananRow[] =
        paket?.layanan?.map((l) => ({
            id: l.id,
            included: l.pivot.included,
            harga_tambahan: Number(l.pivot.harga_tambahan ?? 0),
            catatan: l.pivot.catatan ?? '',
        })) ?? [];

    const initial: {
        jenis: PaketJenis;
        kategori: PaketKategori;
        nama_paket: string;
        deskripsi: string;
        deskripsi_singkat: string;
        durasi_hari: number;
        harga_double: number;
        harga_triple: number;
        harga_quad: number;
        harga_single: number;
        dp_minimum: number;
        harga_anak: number;
        harga_termasuk_handling: boolean;
        hotel_mekkah_id: string;
        hotel_madinah_id: string;
        maskapai: string;
        rute_penerbangan: string;
        kelas_penerbangan: PaketKelasPenerbangan;
        kuota_total: number;
        thumbnail: File | null;
        galeri: File[];
        fasilitas: PaketFasilitas[];
        tidak_termasuk: string[];
        itinerary: PaketItineraryItem[];
        syarat_ketentuan: string[];
        harga_coret: number;
        label_promo: string;
        promo_berlaku_sampai: string;
        is_active: boolean;
        is_featured: boolean;
        layanan: LayananRow[];
        _method?: string;
    } = {
        jenis: paket?.jenis ?? 'umroh',
        kategori: paket?.kategori ?? 'standard',
        nama_paket: paket?.nama_paket ?? '',
        deskripsi: paket?.deskripsi ?? '',
        deskripsi_singkat: paket?.deskripsi_singkat ?? '',
        durasi_hari: paket?.durasi_hari ?? 9,
        harga_double: Number(paket?.harga_double ?? 0),
        harga_triple: Number(paket?.harga_triple ?? 0),
        harga_quad: Number(paket?.harga_quad ?? 0),
        harga_single: Number(paket?.harga_single ?? 0),
        dp_minimum: Number(paket?.dp_minimum ?? 5_000_000),
        harga_anak: Number(paket?.harga_anak ?? 0),
        harga_termasuk_handling: paket?.harga_termasuk_handling ?? true,
        hotel_mekkah_id: paket?.hotel_mekkah_id ?? '',
        hotel_madinah_id: paket?.hotel_madinah_id ?? '',
        maskapai: paket?.maskapai ?? '',
        rute_penerbangan: paket?.rute_penerbangan ?? 'CGK-JED-CGK',
        kelas_penerbangan: paket?.kelas_penerbangan ?? 'economy',
        kuota_total: paket?.kuota_total ?? 45,
        thumbnail: null,
        galeri: [],
        fasilitas: paket?.fasilitas ?? [],
        tidak_termasuk: paket?.tidak_termasuk ?? [],
        itinerary: paket?.itinerary ?? [],
        syarat_ketentuan: paket?.syarat_ketentuan ?? [],
        harga_coret: Number(paket?.harga_coret ?? 0),
        label_promo: paket?.label_promo ?? '',
        promo_berlaku_sampai: paket?.promo_berlaku_sampai ?? '',
        is_active: paket?.is_active ?? true,
        is_featured: paket?.is_featured ?? false,
        layanan: initialLayanan,
    };

    if (isEdit) {
initial._method = 'put';
}

    const { data, setData, post, processing, errors } = useForm(initial);

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(
            isEdit
                ? PaketRoutes.update(paket!.slug).url
                : PaketRoutes.store().url,
            { forceFormData: true },
        );
    };

    const hotelMekkahOptions = hotels.filter((h) => h.kota === 'mekkah');
    const hotelMadinahOptions = hotels.filter((h) => h.kota === 'madinah');

    return (
        <form onSubmit={submit} className="flex flex-col gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Informasi Dasar</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field label="Jenis" required error={errors.jenis}>
                        <Select
                            value={data.jenis}
                            onValueChange={(v) =>
                                setData('jenis', v as PaketJenis)
                            }
                        >
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {Object.entries(PAKET_JENIS_LABELS).map(
                                    ([k, v]) => (
                                        <SelectItem key={k} value={k}>
                                            {v}
                                        </SelectItem>
                                    ),
                                )}
                            </SelectContent>
                        </Select>
                    </Field>
                    <Field label="Kategori" required error={errors.kategori}>
                        <Select
                            value={data.kategori}
                            onValueChange={(v) =>
                                setData('kategori', v as PaketKategori)
                            }
                        >
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {Object.entries(PAKET_KATEGORI_LABELS).map(
                                    ([k, v]) => (
                                        <SelectItem key={k} value={k}>
                                            {v}
                                        </SelectItem>
                                    ),
                                )}
                            </SelectContent>
                        </Select>
                    </Field>
                    <Field label="Nama Paket" required error={errors.nama_paket} full>
                        <Input
                            value={data.nama_paket}
                            onChange={(e) =>
                                setData('nama_paket', e.target.value)
                            }
                        />
                    </Field>
                    <Field label="Durasi (hari)" required error={errors.durasi_hari}>
                        <Input
                            type="number"
                            min={1}
                            value={data.durasi_hari}
                            onChange={(e) =>
                                setData(
                                    'durasi_hari',
                                    Number(e.target.value),
                                )
                            }
                        />
                    </Field>
                    <Field label="Kuota Total" required error={errors.kuota_total}>
                        <Input
                            type="number"
                            min={1}
                            value={data.kuota_total}
                            onChange={(e) =>
                                setData('kuota_total', Number(e.target.value))
                            }
                        />
                    </Field>
                    <Field
                        label="Deskripsi Singkat"
                        error={errors.deskripsi_singkat}
                        full
                    >
                        <Input
                            value={data.deskripsi_singkat}
                            onChange={(e) =>
                                setData('deskripsi_singkat', e.target.value)
                            }
                            placeholder="1-2 kalimat ringkasan"
                        />
                    </Field>
                    <Field label="Deskripsi Lengkap" error={errors.deskripsi} full>
                        <textarea
                            rows={4}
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
                    <CardTitle>Harga per Tipe Kamar (IDR)</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <Field label="Double" required error={errors.harga_double}>
                        <CurrencyInput
                            value={data.harga_double}
                            onChange={(v) => setData('harga_double', v)}
                        />
                    </Field>
                    <Field label="Triple" required error={errors.harga_triple}>
                        <CurrencyInput
                            value={data.harga_triple}
                            onChange={(v) => setData('harga_triple', v)}
                        />
                    </Field>
                    <Field label="Quad" required error={errors.harga_quad}>
                        <CurrencyInput
                            value={data.harga_quad}
                            onChange={(v) => setData('harga_quad', v)}
                        />
                    </Field>
                    <Field label="Single (opsional)" error={errors.harga_single}>
                        <CurrencyInput
                            value={data.harga_single}
                            onChange={(v) => setData('harga_single', v)}
                        />
                    </Field>
                    <Field label="Anak (opsional)" error={errors.harga_anak}>
                        <CurrencyInput
                            value={data.harga_anak}
                            onChange={(v) => setData('harga_anak', v)}
                        />
                    </Field>
                    <Field label="DP Minimum" required error={errors.dp_minimum}>
                        <CurrencyInput
                            value={data.dp_minimum}
                            onChange={(v) => setData('dp_minimum', v)}
                        />
                    </Field>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Hotel</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field label="Hotel Mekkah" error={errors.hotel_mekkah_id}>
                        <Select
                            value={data.hotel_mekkah_id || 'none'}
                            onValueChange={(v) =>
                                setData(
                                    'hotel_mekkah_id',
                                    v === 'none' ? '' : v,
                                )
                            }
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Pilih hotel..." />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="none">- Tidak ada -</SelectItem>
                                {hotelMekkahOptions.map((h) => (
                                    <SelectItem key={h.id} value={h.id}>
                                        {h.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </Field>
                    <Field label="Hotel Madinah" error={errors.hotel_madinah_id}>
                        <Select
                            value={data.hotel_madinah_id || 'none'}
                            onValueChange={(v) =>
                                setData(
                                    'hotel_madinah_id',
                                    v === 'none' ? '' : v,
                                )
                            }
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Pilih hotel..." />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="none">- Tidak ada -</SelectItem>
                                {hotelMadinahOptions.map((h) => (
                                    <SelectItem key={h.id} value={h.id}>
                                        {h.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </Field>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Penerbangan</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <Field label="Maskapai" error={errors.maskapai}>
                        <Input
                            value={data.maskapai}
                            onChange={(e) =>
                                setData('maskapai', e.target.value)
                            }
                            placeholder="Saudia, Garuda, ..."
                        />
                    </Field>
                    <Field label="Rute" error={errors.rute_penerbangan}>
                        <Input
                            value={data.rute_penerbangan}
                            onChange={(e) =>
                                setData('rute_penerbangan', e.target.value)
                            }
                            placeholder="CGK-JED-CGK"
                        />
                    </Field>
                    <Field
                        label="Kelas"
                        required
                        error={errors.kelas_penerbangan}
                    >
                        <Select
                            value={data.kelas_penerbangan}
                            onValueChange={(v) =>
                                setData(
                                    'kelas_penerbangan',
                                    v as PaketKelasPenerbangan,
                                )
                            }
                        >
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="economy">Economy</SelectItem>
                                <SelectItem value="premium_economy">
                                    Premium Economy
                                </SelectItem>
                                <SelectItem value="business">
                                    Business
                                </SelectItem>
                            </SelectContent>
                        </Select>
                    </Field>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Fasilitas Termasuk</CardTitle>
                    <CardDescription>
                        Apa saja yang sudah termasuk dalam paket.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                    {data.fasilitas.map((f, i) => (
                        <div
                            key={i}
                            className="grid grid-cols-1 gap-2 sm:grid-cols-[140px_1fr_auto]"
                        >
                            <Input
                                placeholder="ikon"
                                value={f.icon ?? ''}
                                onChange={(e) => {
                                    const next = [...data.fasilitas];
                                    next[i] = { ...f, icon: e.target.value };
                                    setData('fasilitas', next);
                                }}
                            />
                            <Input
                                placeholder="Tiket Pesawat PP"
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
                                className="text-destructive"
                                onClick={() =>
                                    setData(
                                        'fasilitas',
                                        data.fasilitas.filter(
                                            (_, j) => j !== i,
                                        ),
                                    )
                                }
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
                    <CardTitle>Tidak Termasuk</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                    {data.tidak_termasuk.map((t, i) => (
                        <div
                            key={i}
                            className="flex gap-2"
                        >
                            <Input
                                value={t}
                                onChange={(e) => {
                                    const next = [...data.tidak_termasuk];
                                    next[i] = e.target.value;
                                    setData('tidak_termasuk', next);
                                }}
                                placeholder="Pengeluaran Pribadi"
                            />
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="text-destructive"
                                onClick={() =>
                                    setData(
                                        'tidak_termasuk',
                                        data.tidak_termasuk.filter(
                                            (_, j) => j !== i,
                                        ),
                                    )
                                }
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
                            setData('tidak_termasuk', [
                                ...data.tidak_termasuk,
                                '',
                            ])
                        }
                    >
                        <Plus className="size-4" />
                        Tambah Item
                    </Button>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Itinerary</CardTitle>
                    <CardDescription>
                        Rencana perjalanan hari per hari.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                    {data.itinerary.map((it, i) => (
                        <div
                            key={i}
                            className="rounded-lg border border-border p-3"
                        >
                            <div className="grid grid-cols-1 gap-2 sm:grid-cols-[80px_1fr_auto]">
                                <Input
                                    type="number"
                                    min={1}
                                    value={it.hari}
                                    onChange={(e) => {
                                        const next = [...data.itinerary];
                                        next[i] = {
                                            ...it,
                                            hari: Number(e.target.value),
                                        };
                                        setData('itinerary', next);
                                    }}
                                    placeholder="Hari"
                                />
                                <Input
                                    value={it.judul}
                                    onChange={(e) => {
                                        const next = [...data.itinerary];
                                        next[i] = {
                                            ...it,
                                            judul: e.target.value,
                                        };
                                        setData('itinerary', next);
                                    }}
                                    placeholder="Jakarta → Madinah"
                                />
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    className="text-destructive"
                                    onClick={() =>
                                        setData(
                                            'itinerary',
                                            data.itinerary.filter(
                                                (_, j) => j !== i,
                                            ),
                                        )
                                    }
                                >
                                    <Trash2 className="size-4" />
                                </Button>
                            </div>
                            <textarea
                                rows={2}
                                className="mt-2 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm"
                                placeholder="Detail kegiatan"
                                value={it.detail ?? ''}
                                onChange={(e) => {
                                    const next = [...data.itinerary];
                                    next[i] = {
                                        ...it,
                                        detail: e.target.value,
                                    };
                                    setData('itinerary', next);
                                }}
                            />
                        </div>
                    ))}
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                            setData('itinerary', [
                                ...data.itinerary,
                                {
                                    hari: data.itinerary.length + 1,
                                    judul: '',
                                    detail: '',
                                },
                            ])
                        }
                    >
                        <Plus className="size-4" />
                        Tambah Hari
                    </Button>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Layanan Tambahan</CardTitle>
                    <CardDescription>
                        Pilih layanan yang termasuk atau bisa di-add-on.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                    {data.layanan.map((row, i) => {
                        const opt = layanan.find((l) => l.id === row.id);

                        return (
                            <div
                                key={i}
                                className="rounded-lg border border-border p-3"
                            >
                                <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_120px_auto]">
                                    <Select
                                        value={row.id}
                                        onValueChange={(v) => {
                                            const next = [...data.layanan];
                                            next[i] = { ...row, id: v };
                                            setData('layanan', next);
                                        }}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Pilih layanan..." />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {layanan.map((l) => (
                                                <SelectItem
                                                    key={l.id}
                                                    value={l.id}
                                                >
                                                    {l.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <CurrencyInput
                                        value={row.harga_tambahan}
                                        onChange={(v) => {
                                            const next = [...data.layanan];
                                            next[i] = {
                                                ...row,
                                                harga_tambahan: v,
                                            };
                                            setData('layanan', next);
                                        }}
                                    />
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        className="text-destructive"
                                        onClick={() =>
                                            setData(
                                                'layanan',
                                                data.layanan.filter(
                                                    (_, j) => j !== i,
                                                ),
                                            )
                                        }
                                    >
                                        <Trash2 className="size-4" />
                                    </Button>
                                </div>
                                <div className="mt-2 flex items-center gap-3 text-xs">
                                    <Checkbox
                                        id={`included-${i}`}
                                        checked={row.included}
                                        onCheckedChange={(v) => {
                                            const next = [...data.layanan];
                                            next[i] = {
                                                ...row,
                                                included: v === true,
                                            };
                                            setData('layanan', next);
                                        }}
                                    />
                                    <Label htmlFor={`included-${i}`}>
                                        Termasuk dalam paket (gratis)
                                    </Label>
                                    {opt && (
                                        <span className="text-muted-foreground">
                                            ({opt.satuan})
                                        </span>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                            setData('layanan', [
                                ...data.layanan,
                                {
                                    id: '',
                                    included: true,
                                    harga_tambahan: 0,
                                    catatan: '',
                                },
                            ])
                        }
                    >
                        <Plus className="size-4" />
                        Tambah Layanan
                    </Button>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Syarat &amp; Ketentuan</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                    {data.syarat_ketentuan.map((s, i) => (
                        <div key={i} className="flex gap-2">
                            <Input
                                value={s}
                                onChange={(e) => {
                                    const next = [...data.syarat_ketentuan];
                                    next[i] = e.target.value;
                                    setData('syarat_ketentuan', next);
                                }}
                                placeholder="Paspor berlaku minimal 7 bulan"
                            />
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="text-destructive"
                                onClick={() =>
                                    setData(
                                        'syarat_ketentuan',
                                        data.syarat_ketentuan.filter(
                                            (_, j) => j !== i,
                                        ),
                                    )
                                }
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
                            setData('syarat_ketentuan', [
                                ...data.syarat_ketentuan,
                                '',
                            ])
                        }
                    >
                        <Plus className="size-4" />
                        Tambah Ketentuan
                    </Button>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Promo</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <Field label="Harga Coret" error={errors.harga_coret}>
                        <CurrencyInput
                            value={data.harga_coret}
                            onChange={(v) => setData('harga_coret', v)}
                        />
                    </Field>
                    <Field label="Label Promo" error={errors.label_promo}>
                        <Input
                            value={data.label_promo}
                            onChange={(e) =>
                                setData('label_promo', e.target.value)
                            }
                            placeholder="Early Bird, Promo Ramadhan"
                        />
                    </Field>
                    <Field
                        label="Berlaku Sampai"
                        error={errors.promo_berlaku_sampai}
                    >
                        <Input
                            type="date"
                            value={data.promo_berlaku_sampai}
                            onChange={(e) =>
                                setData(
                                    'promo_berlaku_sampai',
                                    e.target.value,
                                )
                            }
                        />
                    </Field>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Foto Paket</CardTitle>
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
                        {paket?.thumbnail && (
                            <a
                                href={`/storage/${paket.thumbnail}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-1 text-xs text-primary-600 hover:underline"
                            >
                                Thumbnail saat ini
                            </a>
                        )}
                    </Field>
                    <Field
                        label="Tambah Galeri"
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
                <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:gap-6">
                    <label className="flex items-center gap-2">
                        <Checkbox
                            checked={data.is_active}
                            onCheckedChange={(v) =>
                                setData('is_active', v === true)
                            }
                        />
                        <span className="text-sm">Aktif</span>
                    </label>
                    <label className="flex items-center gap-2">
                        <Checkbox
                            checked={data.is_featured}
                            onCheckedChange={(v) =>
                                setData('is_featured', v === true)
                            }
                        />
                        <span className="text-sm">Featured</span>
                    </label>
                    <label className="flex items-center gap-2">
                        <Checkbox
                            checked={data.harga_termasuk_handling}
                            onCheckedChange={(v) =>
                                setData(
                                    'harga_termasuk_handling',
                                    v === true,
                                )
                            }
                        />
                        <span className="text-sm">
                            Harga termasuk handling
                        </span>
                    </label>
                </CardContent>
            </Card>

            <div className="flex justify-end">
                <Button type="submit" disabled={processing}>
                    {processing && <Spinner />}
                    {isEdit ? 'Simpan Perubahan' : 'Tambah Paket'}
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

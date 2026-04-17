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
import * as PenerbanganRoutes from '@/routes/penerbangan';
import type { Penerbangan, PenerbanganTipe } from '@/types';
import { PENERBANGAN_TIPE_LABELS } from '@/types';

type KeberangkatanOption = { id: string; label: string; kode: string };

type Props = {
    penerbangan?: Penerbangan;
    keberangkatanOptions: KeberangkatanOption[];
};

type FormShape = {
    keberangkatan_id: string;
    tipe: PenerbanganTipe | '';
    maskapai: string;
    nomor_penerbangan: string;
    rute: string;
    terminal: string;
    jadwal_berangkat: string;
    jadwal_tiba: string;
    pnr: string;
    catatan: string;
    _method?: string;
};

const tipeOptions: PenerbanganTipe[] = ['berangkat', 'pulang', 'transit'];

const formatDateTimeLocal = (val: string | undefined | null): string => {
    if (!val) {
        return '';
    }
    // Handle ISO date strings - extract YYYY-MM-DDTHH:MM
    return val.substring(0, 16);
};

export function PenerbanganForm({ penerbangan, keberangkatanOptions }: Props) {
    const isEdit = !!penerbangan;

    const initial: FormShape = {
        keberangkatan_id: penerbangan?.keberangkatan_id ?? '',
        tipe: penerbangan?.tipe ?? '',
        maskapai: penerbangan?.maskapai ?? '',
        nomor_penerbangan: penerbangan?.nomor_penerbangan ?? '',
        rute: penerbangan?.rute ?? '',
        terminal: penerbangan?.terminal ?? '',
        jadwal_berangkat: formatDateTimeLocal(penerbangan?.jadwal_berangkat),
        jadwal_tiba: formatDateTimeLocal(penerbangan?.jadwal_tiba),
        pnr: penerbangan?.pnr ?? '',
        catatan: penerbangan?.catatan ?? '',
    };

    if (isEdit) {
        initial._method = 'put';
    }

    const { data, setData, post, processing, errors } = useForm(initial);

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        const url = isEdit
            ? PenerbanganRoutes.update(penerbangan!.slug).url
            : PenerbanganRoutes.store().url;
        post(url);
    };

    return (
        <form onSubmit={submit} className="flex flex-col gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Informasi Penerbangan</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field
                        label="Keberangkatan"
                        required
                        error={errors.keberangkatan_id}
                    >
                        <Select
                            value={data.keberangkatan_id}
                            onValueChange={(v) =>
                                setData('keberangkatan_id', v)
                            }
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Pilih keberangkatan" />
                            </SelectTrigger>
                            <SelectContent>
                                {keberangkatanOptions.map((k) => (
                                    <SelectItem key={k.id} value={k.id}>
                                        {k.label} ({k.kode})
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </Field>
                    <Field label="Tipe" required error={errors.tipe}>
                        <Select
                            value={data.tipe}
                            onValueChange={(v) =>
                                setData('tipe', v as PenerbanganTipe)
                            }
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Pilih tipe" />
                            </SelectTrigger>
                            <SelectContent>
                                {tipeOptions.map((t) => (
                                    <SelectItem key={t} value={t}>
                                        {PENERBANGAN_TIPE_LABELS[t]}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </Field>
                    <Field
                        label="Maskapai"
                        required
                        error={errors.maskapai}
                    >
                        <Input
                            value={data.maskapai}
                            onChange={(e) =>
                                setData('maskapai', e.target.value)
                            }
                            placeholder="Contoh: Garuda Indonesia"
                        />
                    </Field>
                    <Field
                        label="Nomor Penerbangan"
                        required
                        error={errors.nomor_penerbangan}
                    >
                        <Input
                            value={data.nomor_penerbangan}
                            onChange={(e) =>
                                setData('nomor_penerbangan', e.target.value)
                            }
                            placeholder="Contoh: GA-123"
                        />
                    </Field>
                    <Field label="Rute" required error={errors.rute}>
                        <Input
                            value={data.rute}
                            onChange={(e) => setData('rute', e.target.value)}
                            placeholder="Contoh: CGK-JED"
                        />
                    </Field>
                    <Field label="Terminal" error={errors.terminal}>
                        <Input
                            value={data.terminal}
                            onChange={(e) =>
                                setData('terminal', e.target.value)
                            }
                            placeholder="Contoh: Terminal 3"
                        />
                    </Field>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Jadwal</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field
                        label="Jadwal Berangkat"
                        required
                        error={errors.jadwal_berangkat}
                    >
                        <Input
                            type="datetime-local"
                            value={data.jadwal_berangkat}
                            onChange={(e) =>
                                setData('jadwal_berangkat', e.target.value)
                            }
                        />
                    </Field>
                    <Field
                        label="Jadwal Tiba"
                        required
                        error={errors.jadwal_tiba}
                    >
                        <Input
                            type="datetime-local"
                            value={data.jadwal_tiba}
                            onChange={(e) =>
                                setData('jadwal_tiba', e.target.value)
                            }
                        />
                    </Field>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Informasi Tambahan</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field label="PNR (Passenger Name Record)" error={errors.pnr}>
                        <Input
                            value={data.pnr}
                            onChange={(e) => setData('pnr', e.target.value)}
                            placeholder="Kode booking maskapai"
                        />
                    </Field>
                    <Field label="Catatan" error={errors.catatan} full>
                        <textarea
                            rows={4}
                            className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm"
                            value={data.catatan}
                            onChange={(e) =>
                                setData('catatan', e.target.value)
                            }
                            placeholder="Catatan tambahan untuk penerbangan ini..."
                        />
                    </Field>
                </CardContent>
            </Card>

            <div className="flex justify-end">
                <Button type="submit" disabled={processing}>
                    {processing && <Spinner />}
                    {isEdit ? 'Simpan Perubahan' : 'Tambah Penerbangan'}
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

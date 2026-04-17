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
import * as JamaahRoutes from '@/routes/jamaah';
import {  STATUS_LABELS } from '@/types';
import type {Jamaah} from '@/types';

type MahramOption = { id: string; label: string };

type Props = {
    jamaah?: Jamaah;
    mahramOptions: MahramOption[];
};

const FILE_FIELDS = [
    { key: 'foto_paspor', label: 'Foto Paspor' },
    { key: 'foto_ktp', label: 'Foto KTP' },
    { key: 'foto_kk', label: 'Foto Kartu Keluarga' },
    { key: 'foto_buku_nikah', label: 'Foto Buku Nikah' },
    { key: 'foto_akte_lahir', label: 'Foto Akte Lahir' },
    { key: 'pas_foto', label: 'Pas Foto' },
    { key: 'foto_vaksin', label: 'Foto Sertifikat Vaksin' },
] as const;

type FileFieldKey = (typeof FILE_FIELDS)[number]['key'];

export function JamaahForm({ jamaah, mahramOptions }: Props) {
    const isEdit = !!jamaah;

    const initial: Record<string, string | File | null> = {
        nama_lengkap: jamaah?.nama_lengkap ?? '',
        nama_paspor: jamaah?.nama_paspor ?? '',
        nik: jamaah?.nik ?? '',
        jenis_kelamin: jamaah?.jenis_kelamin ?? 'L',
        tempat_lahir: jamaah?.tempat_lahir ?? '',
        tanggal_lahir: jamaah?.tanggal_lahir ?? '',
        golongan_darah: jamaah?.golongan_darah ?? '',
        telepon: jamaah?.telepon ?? '',
        whatsapp: jamaah?.whatsapp ?? '',
        email: jamaah?.email ?? '',
        alamat: jamaah?.alamat ?? '',
        kelurahan: jamaah?.kelurahan ?? '',
        kecamatan: jamaah?.kecamatan ?? '',
        kabupaten: jamaah?.kabupaten ?? '',
        provinsi: jamaah?.provinsi ?? '',
        kode_pos: jamaah?.kode_pos ?? '',
        nomor_paspor: jamaah?.nomor_paspor ?? '',
        paspor_berlaku_sampai: jamaah?.paspor_berlaku_sampai ?? '',
        paspor_tempat_terbit: jamaah?.paspor_tempat_terbit ?? '',
        riwayat_penyakit: jamaah?.riwayat_penyakit ?? '',
        alergi: jamaah?.alergi ?? '',
        ukuran_baju: jamaah?.ukuran_baju ?? '',
        ukuran_sepatu: jamaah?.ukuran_sepatu ?? '',
        mahram_id: jamaah?.mahram_id ?? '',
        hubungan_mahram: jamaah?.hubungan_mahram ?? '',
        status: jamaah?.status ?? 'calon',
        catatan: jamaah?.catatan ?? '',
    };

    for (const f of FILE_FIELDS) {
        initial[f.key] = null;
    }

    if (isEdit) {
        initial._method = 'put';
    }

    const { data, setData, post, processing, errors } = useForm(initial);

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        const url = isEdit
            ? JamaahRoutes.update(jamaah!.slug).url
            : JamaahRoutes.store().url;

        post(url, { forceFormData: true });
    };

    return (
        <form onSubmit={submit} className="flex flex-col gap-6">
            <Section
                title="Identitas"
                description="Data diri jamaah sesuai KTP / Paspor."
            >
                <Field
                    label="Nama Lengkap"
                    name="nama_lengkap"
                    required
                    error={errors.nama_lengkap}
                >
                    <Input
                        value={String(data.nama_lengkap ?? '')}
                        onChange={(e) =>
                            setData('nama_lengkap', e.target.value)
                        }
                    />
                </Field>
                <Field
                    label="Nama Sesuai Paspor"
                    name="nama_paspor"
                    error={errors.nama_paspor}
                >
                    <Input
                        value={String(data.nama_paspor ?? '')}
                        onChange={(e) =>
                            setData('nama_paspor', e.target.value)
                        }
                    />
                </Field>
                <Field
                    label="NIK"
                    name="nik"
                    error={errors.nik}
                >
                    <Input
                        inputMode="numeric"
                        maxLength={16}
                        value={String(data.nik ?? '')}
                        onChange={(e) => setData('nik', e.target.value)}
                    />
                </Field>
                <Field
                    label="Jenis Kelamin"
                    name="jenis_kelamin"
                    required
                    error={errors.jenis_kelamin}
                >
                    <Select
                        value={String(data.jenis_kelamin ?? 'L')}
                        onValueChange={(v) => setData('jenis_kelamin', v)}
                    >
                        <SelectTrigger>
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="L">Laki-laki</SelectItem>
                            <SelectItem value="P">Perempuan</SelectItem>
                        </SelectContent>
                    </Select>
                </Field>
                <Field
                    label="Tempat Lahir"
                    name="tempat_lahir"
                    error={errors.tempat_lahir}
                >
                    <Input
                        value={String(data.tempat_lahir ?? '')}
                        onChange={(e) =>
                            setData('tempat_lahir', e.target.value)
                        }
                    />
                </Field>
                <Field
                    label="Tanggal Lahir"
                    name="tanggal_lahir"
                    required
                    error={errors.tanggal_lahir}
                >
                    <Input
                        type="date"
                        value={String(data.tanggal_lahir ?? '')}
                        onChange={(e) =>
                            setData('tanggal_lahir', e.target.value)
                        }
                    />
                </Field>
                <Field
                    label="Golongan Darah"
                    name="golongan_darah"
                    error={errors.golongan_darah}
                >
                    <Select
                        value={String(data.golongan_darah ?? '')}
                        onValueChange={(v) => setData('golongan_darah', v)}
                    >
                        <SelectTrigger>
                            <SelectValue placeholder="Pilih..." />
                        </SelectTrigger>
                        <SelectContent>
                            {['A', 'B', 'AB', 'O'].map((g) => (
                                <SelectItem key={g} value={g}>
                                    {g}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </Field>
            </Section>

            <Section
                title="Kontak & Alamat"
                description="Cara menghubungi dan alamat domisili jamaah."
            >
                <Field label="Telepon" name="telepon" error={errors.telepon}>
                    <Input
                        value={String(data.telepon ?? '')}
                        onChange={(e) => setData('telepon', e.target.value)}
                    />
                </Field>
                <Field
                    label="WhatsApp"
                    name="whatsapp"
                    error={errors.whatsapp}
                >
                    <Input
                        value={String(data.whatsapp ?? '')}
                        onChange={(e) => setData('whatsapp', e.target.value)}
                    />
                </Field>
                <Field label="Email" name="email" error={errors.email}>
                    <Input
                        type="email"
                        value={String(data.email ?? '')}
                        onChange={(e) => setData('email', e.target.value)}
                    />
                </Field>
                <Field
                    label="Alamat"
                    name="alamat"
                    error={errors.alamat}
                    full
                >
                    <textarea
                        rows={2}
                        className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs"
                        value={String(data.alamat ?? '')}
                        onChange={(e) => setData('alamat', e.target.value)}
                    />
                </Field>
                <Field
                    label="Kelurahan"
                    name="kelurahan"
                    error={errors.kelurahan}
                >
                    <Input
                        value={String(data.kelurahan ?? '')}
                        onChange={(e) => setData('kelurahan', e.target.value)}
                    />
                </Field>
                <Field
                    label="Kecamatan"
                    name="kecamatan"
                    error={errors.kecamatan}
                >
                    <Input
                        value={String(data.kecamatan ?? '')}
                        onChange={(e) => setData('kecamatan', e.target.value)}
                    />
                </Field>
                <Field
                    label="Kabupaten / Kota"
                    name="kabupaten"
                    error={errors.kabupaten}
                >
                    <Input
                        value={String(data.kabupaten ?? '')}
                        onChange={(e) => setData('kabupaten', e.target.value)}
                    />
                </Field>
                <Field
                    label="Provinsi"
                    name="provinsi"
                    error={errors.provinsi}
                >
                    <Input
                        value={String(data.provinsi ?? '')}
                        onChange={(e) => setData('provinsi', e.target.value)}
                    />
                </Field>
                <Field
                    label="Kode Pos"
                    name="kode_pos"
                    error={errors.kode_pos}
                >
                    <Input
                        value={String(data.kode_pos ?? '')}
                        onChange={(e) => setData('kode_pos', e.target.value)}
                    />
                </Field>
            </Section>

            <Section
                title="Paspor"
                description="Data paspor untuk pengurusan visa."
            >
                <Field
                    label="Nomor Paspor"
                    name="nomor_paspor"
                    error={errors.nomor_paspor}
                >
                    <Input
                        value={String(data.nomor_paspor ?? '')}
                        onChange={(e) =>
                            setData('nomor_paspor', e.target.value)
                        }
                    />
                </Field>
                <Field
                    label="Berlaku Sampai"
                    name="paspor_berlaku_sampai"
                    error={errors.paspor_berlaku_sampai}
                >
                    <Input
                        type="date"
                        value={String(data.paspor_berlaku_sampai ?? '')}
                        onChange={(e) =>
                            setData('paspor_berlaku_sampai', e.target.value)
                        }
                    />
                </Field>
                <Field
                    label="Tempat Terbit"
                    name="paspor_tempat_terbit"
                    error={errors.paspor_tempat_terbit}
                >
                    <Input
                        value={String(data.paspor_tempat_terbit ?? '')}
                        onChange={(e) =>
                            setData('paspor_tempat_terbit', e.target.value)
                        }
                    />
                </Field>
            </Section>

            <Section
                title="Dokumen"
                description="Upload dokumen pendukung (foto, max 4 MB per file)."
            >
                {FILE_FIELDS.map((f) => (
                    <FileField
                        key={f.key}
                        label={f.label}
                        name={f.key}
                        existing={jamaah?.[f.key as FileFieldKey] as string | null}
                        error={errors[f.key]}
                        onChange={(file) => setData(f.key, file)}
                    />
                ))}
            </Section>

            <Section
                title="Kesehatan & Ukuran"
                description="Catatan kesehatan dan ukuran perlengkapan."
            >
                <Field
                    label="Riwayat Penyakit"
                    name="riwayat_penyakit"
                    error={errors.riwayat_penyakit}
                    full
                >
                    <textarea
                        rows={2}
                        className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm"
                        value={String(data.riwayat_penyakit ?? '')}
                        onChange={(e) =>
                            setData('riwayat_penyakit', e.target.value)
                        }
                    />
                </Field>
                <Field label="Alergi" name="alergi" error={errors.alergi} full>
                    <textarea
                        rows={2}
                        className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm"
                        value={String(data.alergi ?? '')}
                        onChange={(e) => setData('alergi', e.target.value)}
                    />
                </Field>
                <Field
                    label="Ukuran Baju"
                    name="ukuran_baju"
                    error={errors.ukuran_baju}
                >
                    <Input
                        value={String(data.ukuran_baju ?? '')}
                        onChange={(e) =>
                            setData('ukuran_baju', e.target.value)
                        }
                        placeholder="S/M/L/XL"
                    />
                </Field>
                <Field
                    label="Ukuran Sepatu"
                    name="ukuran_sepatu"
                    error={errors.ukuran_sepatu}
                >
                    <Input
                        value={String(data.ukuran_sepatu ?? '')}
                        onChange={(e) =>
                            setData('ukuran_sepatu', e.target.value)
                        }
                    />
                </Field>
            </Section>

            <Section
                title="Mahram & Status"
                description="Hubungan mahram dan status jamaah saat ini."
            >
                <Field
                    label="Mahram"
                    name="mahram_id"
                    error={errors.mahram_id}
                >
                    <Select
                        value={String(data.mahram_id ?? '')}
                        onValueChange={(v) =>
                            setData('mahram_id', v === 'none' ? '' : v)
                        }
                    >
                        <SelectTrigger>
                            <SelectValue placeholder="Tidak ada mahram" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="none">
                                Tidak ada mahram
                            </SelectItem>
                            {mahramOptions.map((m) => (
                                <SelectItem key={m.id} value={m.id}>
                                    {m.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </Field>
                <Field
                    label="Hubungan Mahram"
                    name="hubungan_mahram"
                    error={errors.hubungan_mahram}
                >
                    <Input
                        value={String(data.hubungan_mahram ?? '')}
                        onChange={(e) =>
                            setData('hubungan_mahram', e.target.value)
                        }
                        placeholder="Suami, Anak, Ayah..."
                    />
                </Field>
                <Field
                    label="Status"
                    name="status"
                    required
                    error={errors.status}
                >
                    <Select
                        value={String(data.status ?? 'calon')}
                        onValueChange={(v) => setData('status', v)}
                    >
                        <SelectTrigger>
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            {Object.entries(STATUS_LABELS).map(([k, v]) => (
                                <SelectItem key={k} value={k}>
                                    {v}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </Field>
                <Field
                    label="Catatan Internal"
                    name="catatan"
                    error={errors.catatan}
                    full
                >
                    <textarea
                        rows={3}
                        className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm"
                        value={String(data.catatan ?? '')}
                        onChange={(e) => setData('catatan', e.target.value)}
                    />
                </Field>
            </Section>

            <div className="flex items-center justify-end gap-3">
                <Button type="submit" disabled={processing}>
                    {processing && <Spinner />}
                    {isEdit ? 'Simpan Perubahan' : 'Tambah Jamaah'}
                </Button>
            </div>
        </form>
    );
}

function Section({
    title,
    description,
    children,
}: {
    title: string;
    description?: string;
    children: React.ReactNode;
}) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>{title}</CardTitle>
                {description && (
                    <CardDescription>{description}</CardDescription>
                )}
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {children}
                </div>
            </CardContent>
        </Card>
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

function FileField({
    label,
    name,
    existing,
    error,
    onChange,
}: {
    label: string;
    name: string;
    existing?: string | null;
    error?: string;
    onChange: (file: File | null) => void;
}) {
    return (
        <div className="grid gap-1.5">
            <Label htmlFor={name}>{label}</Label>
            <Input
                id={name}
                type="file"
                accept="image/*"
                onChange={(e) => onChange(e.target.files?.[0] ?? null)}
            />
            {existing && (
                <a
                    href={`/storage/${existing}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-primary-600 hover:underline"
                >
                    Lihat berkas saat ini
                </a>
            )}
            <InputError message={error} />
        </div>
    );
}

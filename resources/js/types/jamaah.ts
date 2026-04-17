export type JamaahStatus =
    | 'calon'
    | 'terdaftar'
    | 'proses_dokumen'
    | 'siap_berangkat'
    | 'berangkat'
    | 'selesai'
    | 'batal';

export type Jamaah = {
    id: string;
    slug: string;
    kode_jamaah: string;
    nama_lengkap: string;
    nama_paspor: string | null;
    nik: string | null;
    jenis_kelamin: 'L' | 'P';
    tempat_lahir: string | null;
    tanggal_lahir: string;
    golongan_darah: string | null;
    telepon: string | null;
    whatsapp: string | null;
    email: string | null;
    alamat: string | null;
    kelurahan: string | null;
    kecamatan: string | null;
    kabupaten: string | null;
    provinsi: string | null;
    kode_pos: string | null;
    nomor_paspor: string | null;
    paspor_berlaku_sampai: string | null;
    paspor_tempat_terbit: string | null;
    foto_paspor: string | null;
    foto_ktp: string | null;
    foto_kk: string | null;
    foto_buku_nikah: string | null;
    foto_akte_lahir: string | null;
    pas_foto: string | null;
    foto_vaksin: string | null;
    riwayat_penyakit: string | null;
    alergi: string | null;
    ukuran_baju: string | null;
    ukuran_sepatu: string | null;
    mahram_id: string | null;
    hubungan_mahram: string | null;
    status: JamaahStatus;
    catatan: string | null;
    created_by: string | null;
    created_at: string;
    updated_at: string;
    mahram?: Pick<Jamaah, 'id' | 'nama_lengkap' | 'kode_jamaah'> | null;
    creator?: { id: string; name: string } | null;
};

export type Paginated<T> = {
    data: T[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
    links: Array<{ url: string | null; label: string; active: boolean }>;
};

export const STATUS_LABELS: Record<JamaahStatus, string> = {
    calon: 'Calon',
    terdaftar: 'Terdaftar',
    proses_dokumen: 'Proses Dokumen',
    siap_berangkat: 'Siap Berangkat',
    berangkat: 'Berangkat',
    selesai: 'Selesai',
    batal: 'Batal',
};

export const STATUS_TONES: Record<
    JamaahStatus,
    'neutral' | 'info' | 'warning' | 'success' | 'primary' | 'danger'
> = {
    calon: 'neutral',
    terdaftar: 'info',
    proses_dokumen: 'warning',
    siap_berangkat: 'primary',
    berangkat: 'primary',
    selesai: 'success',
    batal: 'danger',
};

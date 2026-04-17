export type PendaftaranStatus =
    | 'pending'
    | 'confirmed'
    | 'lunas'
    | 'proses_dokumen'
    | 'siap_berangkat'
    | 'berangkat'
    | 'selesai'
    | 'batal';

export type TipeKamar = 'quad' | 'triple' | 'double' | 'single';

export type Pendaftaran = {
    id: string;
    slug: string;
    nomor_pendaftaran: string;
    jamaah_id: string;
    paket_id: string;
    keberangkatan_id: string | null;
    tipe_kamar: TipeKamar;
    harga_paket: string | number;
    harga_layanan: string | number;
    diskon: string | number;
    total_harga: string | number;
    total_terbayar: string | number;
    sisa_tagihan: string | number;
    status: PendaftaranStatus;
    catatan: string | null;
    created_at: string;
    updated_at: string;
    jamaah?: {
        id: string;
        slug: string;
        nama_lengkap: string;
        kode_jamaah: string;
        whatsapp: string | null;
    };
    paket?: { id: string; nama_paket: string; jenis: string };
    keberangkatan?: {
        id: string;
        nama_grup: string;
        kode_keberangkatan: string;
    } | null;
    layanan?: Array<{
        id: string;
        nama: string;
        pivot: {
            harga: string | number;
            qty: number;
            catatan: string | null;
        };
    }>;
    pembayaran?: Array<{
        id: string;
        kode_pembayaran: string;
        jumlah: string | number;
        tipe: string;
        status: string;
        tanggal_bayar: string;
    }>;
};

export const PENDAFTARAN_STATUS_LABELS: Record<PendaftaranStatus, string> = {
    pending: 'Pending',
    confirmed: 'Dikonfirmasi',
    lunas: 'Lunas',
    proses_dokumen: 'Proses Dokumen',
    siap_berangkat: 'Siap Berangkat',
    berangkat: 'Berangkat',
    selesai: 'Selesai',
    batal: 'Dibatalkan',
};

export const PENDAFTARAN_STATUS_TONES: Record<
    PendaftaranStatus,
    'neutral' | 'success' | 'warning' | 'danger' | 'info'
> = {
    pending: 'neutral',
    confirmed: 'info',
    lunas: 'success',
    proses_dokumen: 'warning',
    siap_berangkat: 'info',
    berangkat: 'info',
    selesai: 'success',
    batal: 'danger',
};

export const TIPE_KAMAR_LABELS: Record<TipeKamar, string> = {
    quad: 'Quad (4 orang)',
    triple: 'Triple (3 orang)',
    double: 'Double (2 orang)',
    single: 'Single (1 orang)',
};

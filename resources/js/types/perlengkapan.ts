export type DistribusiStatus = 'belum_diterima' | 'diterima';

export type Perlengkapan = {
    id: string;
    slug: string;
    nama_item: string;
    harga: string | number;
    stok: number;
    deskripsi: string | null;
    is_active: boolean;
    created_at: string;
    updated_at: string;
};

export type PerlengkapanJamaah = {
    id: string;
    perlengkapan_id: string;
    jamaah_id: string;
    keberangkatan_id: string | null;
    qty: number;
    status: DistribusiStatus;
    tanggal_distribusi: string | null;
    catatan: string | null;
    created_at: string;
    updated_at: string;
    jamaah?: {
        id: string;
        slug: string;
        nama_lengkap: string;
        kode_jamaah: string;
    };
    keberangkatan?: {
        id: string;
        nama_grup: string;
        kode_keberangkatan: string;
    } | null;
};

export const DISTRIBUSI_STATUS_LABELS: Record<DistribusiStatus, string> = {
    belum_diterima: 'Belum Diterima',
    diterima: 'Diterima',
};

export const DISTRIBUSI_STATUS_TONES: Record<DistribusiStatus, 'warning' | 'success'> = {
    belum_diterima: 'warning',
    diterima: 'success',
};

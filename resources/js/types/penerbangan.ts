export type PenerbanganTipe = 'berangkat' | 'pulang' | 'transit';

export type Penerbangan = {
    id: string;
    slug: string;
    keberangkatan_id: string;
    tipe: PenerbanganTipe;
    maskapai: string;
    nomor_penerbangan: string;
    rute: string;
    terminal: string | null;
    jadwal_berangkat: string;
    jadwal_tiba: string;
    pnr: string | null;
    catatan: string | null;
    created_at: string;
    updated_at: string;
    keberangkatan?: { id: string; slug: string; nama_grup: string; kode_keberangkatan: string };
};

export const PENERBANGAN_TIPE_LABELS: Record<PenerbanganTipe, string> = {
    berangkat: 'Berangkat',
    pulang: 'Pulang',
    transit: 'Transit',
};

export const PENERBANGAN_TIPE_TONES: Record<PenerbanganTipe, 'success' | 'info' | 'warning'> = {
    berangkat: 'success',
    pulang: 'info',
    transit: 'warning',
};

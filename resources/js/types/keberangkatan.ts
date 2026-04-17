export type KeberangkatanStatus = 'draft' | 'open' | 'closed' | 'departed' | 'completed' | 'cancelled';

export type Keberangkatan = {
    id: string;
    slug: string;
    kode_keberangkatan: string;
    paket_id: string;
    nama_grup: string;
    tanggal_berangkat: string;
    tanggal_pulang: string;
    kuota: number;
    terisi: number;
    status: KeberangkatanStatus;
    pembimbing_id: string | null;
    muthawwif_id: string | null;
    handling_id: string | null;
    catatan: string | null;
    created_at: string;
    updated_at: string;
    sisa_kuota?: number;
    progress_percent?: number;
    paket?: { id: string; nama_paket: string; jenis: string };
    pembimbing?: { id: string; slug: string; nama: string } | null;
    muthawwif?: { id: string; slug: string; nama: string } | null;
    handling?: { id: string; slug: string; nama: string } | null;
};

export const KEBERANGKATAN_STATUS_LABELS: Record<KeberangkatanStatus, string> = {
    draft: 'Draft',
    open: 'Open',
    closed: 'Closed',
    departed: 'Berangkat',
    completed: 'Selesai',
    cancelled: 'Dibatalkan',
};

export const KEBERANGKATAN_STATUS_TONES: Record<KeberangkatanStatus, 'neutral' | 'success' | 'warning' | 'danger' | 'info'> = {
    draft: 'neutral',
    open: 'success',
    closed: 'warning',
    departed: 'info',
    completed: 'success',
    cancelled: 'danger',
};

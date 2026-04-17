export type PembimbingTipe = 'pembimbing' | 'muthawwif' | 'handling';

export type Pembimbing = {
    id: string;
    slug: string;
    nama: string;
    tipe: PembimbingTipe;
    foto: string | null;
    telepon: string | null;
    whatsapp: string | null;
    email: string | null;
    bio: string | null;
    sertifikasi: string | null;
    is_active: boolean;
    created_at: string;
    updated_at: string;
};

export const PEMBIMBING_TIPE_LABELS: Record<PembimbingTipe, string> = {
    pembimbing: 'Pembimbing',
    muthawwif: 'Muthawwif',
    handling: 'Handling',
};

export const PEMBIMBING_TIPE_TONES: Record<PembimbingTipe, 'info' | 'success' | 'warning'> = {
    pembimbing: 'info',
    muthawwif: 'success',
    handling: 'warning',
};

export type LayananKategori =
    | 'transportasi'
    | 'makan'
    | 'ziarah'
    | 'kesehatan'
    | 'komunikasi'
    | 'foto_video'
    | 'laundry'
    | 'handling'
    | 'upgrade'
    | 'lainnya';

export type Layanan = {
    id: string;
    slug: string;
    nama: string;
    deskripsi: string | null;
    ikon: string | null;
    thumbnail: string | null;
    kategori: LayananKategori;
    harga_default: string | number;
    satuan: string;
    is_active: boolean;
    created_at: string;
    updated_at: string;
};

export const LAYANAN_KATEGORI_LABELS: Record<LayananKategori, string> = {
    transportasi: 'Transportasi',
    makan: 'Makanan',
    ziarah: 'Ziarah',
    kesehatan: 'Kesehatan',
    komunikasi: 'Komunikasi',
    foto_video: 'Foto & Video',
    laundry: 'Laundry',
    handling: 'Handling',
    upgrade: 'Upgrade',
    lainnya: 'Lainnya',
};

export const LAYANAN_ICON_OPTIONS = [
    'bus',
    'car',
    'plane',
    'utensils',
    'coffee',
    'map',
    'map-pin',
    'heart-pulse',
    'shield-check',
    'wifi',
    'phone',
    'camera',
    'video',
    'shirt',
    'package',
    'arrow-up-circle',
    'sparkles',
    'star',
    'gift',
] as const;

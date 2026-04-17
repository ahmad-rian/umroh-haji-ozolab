export type PaketJenis =
    | 'umroh'
    | 'haji_reguler'
    | 'haji_plus'
    | 'haji_furoda';

export type PaketKategori =
    | 'ekonomi'
    | 'standard'
    | 'premium'
    | 'vip'
    | 'vvip';

export type PaketKelasPenerbangan =
    | 'economy'
    | 'premium_economy'
    | 'business';

export type PaketFasilitas = { icon?: string; label: string };

export type PaketItineraryItem = {
    hari: number;
    judul: string;
    detail?: string;
};

export type PaketLayananPivot = {
    id: string;
    nama: string;
    kategori: string;
    pivot: {
        included: boolean;
        harga_tambahan: string | number;
        catatan: string | null;
    };
};

export type PaketHotelMini = {
    id: string;
    nama_hotel: string;
    bintang: number;
} | null;

export type Paket = {
    id: string;
    slug: string;
    kode_paket: string;
    jenis: PaketJenis;
    kategori: PaketKategori;
    nama_paket: string;
    deskripsi: string | null;
    deskripsi_singkat: string | null;
    durasi_hari: number;
    harga_double: string | number;
    harga_triple: string | number;
    harga_quad: string | number;
    harga_single: string | number | null;
    dp_minimum: string | number;
    harga_anak: string | number | null;
    harga_termasuk_handling: boolean;
    hotel_mekkah_id: string | null;
    hotel_madinah_id: string | null;
    maskapai: string | null;
    rute_penerbangan: string | null;
    kelas_penerbangan: PaketKelasPenerbangan;
    kuota_total: number;
    kuota_terisi: number;
    thumbnail: string | null;
    galeri: string[] | null;
    fasilitas: PaketFasilitas[] | null;
    tidak_termasuk: string[] | null;
    itinerary: PaketItineraryItem[] | null;
    syarat_ketentuan: string[] | null;
    harga_coret: string | number | null;
    label_promo: string | null;
    promo_berlaku_sampai: string | null;
    is_active: boolean;
    is_featured: boolean;
    urutan: number;
    created_at: string;
    updated_at: string;
    hotel_mekkah?: PaketHotelMini;
    hotel_madinah?: PaketHotelMini;
    layanan?: PaketLayananPivot[];
};

export const PAKET_JENIS_LABELS: Record<PaketJenis, string> = {
    umroh: 'Umroh',
    haji_reguler: 'Haji Reguler',
    haji_plus: 'Haji Plus',
    haji_furoda: 'Haji Furoda',
};

export const PAKET_KATEGORI_LABELS: Record<PaketKategori, string> = {
    ekonomi: 'Ekonomi',
    standard: 'Standard',
    premium: 'Premium',
    vip: 'VIP',
    vvip: 'VVIP',
};

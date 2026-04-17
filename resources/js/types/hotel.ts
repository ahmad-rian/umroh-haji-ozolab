export type HotelKota = 'mekkah' | 'madinah';

export type HotelFasilitas = { icon?: string; label: string };

export type HotelTipeKamar = {
    tipe: string;
    kapasitas?: number;
    luas_m2?: number;
    deskripsi?: string;
};

export type Hotel = {
    id: string;
    slug: string;
    nama_hotel: string;
    kota: HotelKota;
    bintang: number;
    alamat: string | null;
    jarak_ke_masjid: string | null;
    jarak_meter: number | null;
    latitude: number | null;
    longitude: number | null;
    telepon: string | null;
    website: string | null;
    thumbnail: string | null;
    galeri: string[] | null;
    tipe_kamar_tersedia: HotelTipeKamar[] | null;
    fasilitas: HotelFasilitas[] | null;
    harga_per_malam_double: string | number | null;
    harga_per_malam_triple: string | number | null;
    harga_per_malam_quad: string | number | null;
    rating: string | number | null;
    jumlah_review: number;
    deskripsi: string | null;
    catatan: string | null;
    is_active: boolean;
    urutan: number;
    created_at: string;
    updated_at: string;
};

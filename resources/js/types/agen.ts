export type Agen = {
    id: string;
    slug: string;
    nama: string;
    kontak: string | null;
    whatsapp: string | null;
    email: string | null;
    alamat: string | null;
    komisi_persen: string | number;
    kode_referral: string;
    is_active: boolean;
    catatan: string | null;
    created_at: string;
    updated_at: string;
    pendaftaran_count?: number;
};

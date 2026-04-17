export type PembayaranTipe = 'dp' | 'cicilan' | 'pelunasan' | 'tambahan' | 'refund';
export type PembayaranMetode = 'transfer_bank' | 'cash' | 'qris' | 'lainnya';
export type PembayaranStatus = 'pending' | 'verified' | 'rejected';

export type Pembayaran = {
    id: string;
    kode_pembayaran: string;
    pendaftaran_id: string;
    jumlah: string | number;
    tipe: PembayaranTipe;
    metode: PembayaranMetode;
    bukti_bayar: string | null;
    rekening_pengirim: string | null;
    tanggal_bayar: string;
    keterangan: string | null;
    status: PembayaranStatus;
    alasan_reject: string | null;
    verified_by: string | null;
    verified_at: string | null;
    created_at: string;
    updated_at: string;
    pendaftaran?: {
        id: string;
        slug: string;
        nomor_pendaftaran: string;
        total_harga: string | number;
        sisa_tagihan: string | number;
        jamaah?: { id: string; nama_lengkap: string; kode_jamaah: string; whatsapp: string | null };
        paket?: { id: string; nama_paket: string };
    };
    verifier?: { id: string; name: string } | null;
};

export const PEMBAYARAN_TIPE_LABELS: Record<PembayaranTipe, string> = {
    dp: 'DP',
    cicilan: 'Cicilan',
    pelunasan: 'Pelunasan',
    tambahan: 'Tambahan',
    refund: 'Refund',
};

export const PEMBAYARAN_METODE_LABELS: Record<PembayaranMetode, string> = {
    transfer_bank: 'Transfer Bank',
    cash: 'Cash',
    qris: 'QRIS',
    lainnya: 'Lainnya',
};

export const PEMBAYARAN_STATUS_LABELS: Record<PembayaranStatus, string> = {
    pending: 'Pending',
    verified: 'Terverifikasi',
    rejected: 'Ditolak',
};

export const PEMBAYARAN_STATUS_TONES: Record<PembayaranStatus, 'neutral' | 'success' | 'danger'> = {
    pending: 'neutral',
    verified: 'success',
    rejected: 'danger',
};

export type DokumenTipe = 'ktp' | 'kk' | 'paspor' | 'foto' | 'vaksin_meningitis' | 'vaksin_covid' | 'buku_nikah' | 'akte_lahir' | 'surat_mahram' | 'lainnya';
export type DokumenStatus = 'belum_upload' | 'diupload' | 'diverifikasi' | 'ditolak';

export type DokumenJamaah = {
    id: string;
    jamaah_id: string;
    pendaftaran_id: string | null;
    tipe_dokumen: DokumenTipe;
    file_path: string | null;
    nomor_dokumen: string | null;
    tanggal_terbit: string | null;
    tanggal_kadaluarsa: string | null;
    status: DokumenStatus;
    catatan: string | null;
    created_at: string;
    updated_at: string;
    jamaah?: { id: string; slug: string; nama_lengkap: string; kode_jamaah: string; whatsapp: string | null };
    pendaftaran?: { id: string; nomor_pendaftaran: string } | null;
};

export const DOKUMEN_TIPE_LABELS: Record<DokumenTipe, string> = {
    ktp: 'KTP',
    kk: 'Kartu Keluarga',
    paspor: 'Paspor',
    foto: 'Pas Foto',
    vaksin_meningitis: 'Vaksin Meningitis',
    vaksin_covid: 'Vaksin Covid',
    buku_nikah: 'Buku Nikah',
    akte_lahir: 'Akte Lahir',
    surat_mahram: 'Surat Mahram',
    lainnya: 'Lainnya',
};

export const DOKUMEN_STATUS_LABELS: Record<DokumenStatus, string> = {
    belum_upload: 'Belum Upload',
    diupload: 'Diupload',
    diverifikasi: 'Diverifikasi',
    ditolak: 'Ditolak',
};

export const DOKUMEN_STATUS_TONES: Record<DokumenStatus, 'neutral' | 'warning' | 'success' | 'danger'> = {
    belum_upload: 'neutral',
    diupload: 'warning',
    diverifikasi: 'success',
    ditolak: 'danger',
};

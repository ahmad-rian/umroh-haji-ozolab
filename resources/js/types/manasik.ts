export type AbsensiStatus = 'hadir' | 'tidak_hadir' | 'izin';

export type Manasik = {
    id: string;
    slug: string;
    keberangkatan_id: string;
    judul: string;
    tanggal: string;
    waktu_mulai: string | null;
    waktu_selesai: string | null;
    lokasi: string | null;
    pembimbing_id: string | null;
    materi: string | null;
    catatan: string | null;
    created_at: string;
    updated_at: string;
    keberangkatan?: { id: string; slug: string; nama_grup: string; kode_keberangkatan: string };
    pembimbing?: { id: string; slug: string; nama: string } | null;
    absensi?: ManasikAbsensi[];
};

export type ManasikAbsensi = {
    id: string;
    manasik_id: string;
    jamaah_id: string;
    status: AbsensiStatus;
    catatan: string | null;
    jamaah?: { id: string; nama_lengkap: string; kode_jamaah: string };
};

export const ABSENSI_STATUS_LABELS: Record<AbsensiStatus, string> = {
    hadir: 'Hadir',
    tidak_hadir: 'Tidak Hadir',
    izin: 'Izin',
};

export const ABSENSI_STATUS_TONES: Record<AbsensiStatus, 'success' | 'danger' | 'warning'> = {
    hadir: 'success',
    tidak_hadir: 'danger',
    izin: 'warning',
};

# 🏁 Phase 2 — Operasional, Fitur Lanjutan & Finishing

> **Prerequisite**: Phase 1 sudah selesai (Auth, Layout, Dashboard, Jamaah, Hotel, Layanan, Paket).
> **Model Transaksi**: Direct WhatsApp — pencatatan pembayaran manual oleh admin.

---

## 📅 Milestone 9: Keberangkatan & Grup (Hari 18-20)

- [x] Buat migration `keberangkatan` table (kode, paket FK, nama grup, tanggal berangkat/pulang, kuota, status, pembimbing/muthawwif/handling)
- [x] Buat model `Keberangkatan` + Factory + Seeder
- [x] Buat `KeberangkatanController` — full CRUD
- [x] Buat halaman:
  - [x] `Keberangkatan/Index.tsx` — table/calendar view, filter status (draft/open/closed/departed/completed/cancelled)
  - [x] `Keberangkatan/Create.tsx` — form: pilih paket, tanggal, kuota, assign pembimbing
  - [x] `Keberangkatan/Show.tsx` — detail grup + daftar jamaah terdaftar + progress kuota bar
  - [x] `Keberangkatan/Edit.tsx`
- [x] Buat migration `hotel_booking` pivot — booking hotel per keberangkatan
- [x] Auto-generate kode keberangkatan: `KBR-YYMMDD-X`
- [x] Status flow: draft → open → closed → departed → completed
- [x] Test: CRUD keberangkatan, assign pembimbing

---

## 👨‍🏫 Milestone 10: Pembimbing / Muthawwif (Hari 20-22)

- [x] Buat migration `pembimbing` table (nama, tipe: pembimbing/muthawwif/handling, foto, kontak, bio, sertifikasi)
- [x] Buat model `Pembimbing` + Factory + Seeder
- [x] Buat `PembimbingController` — full CRUD
- [x] Buat halaman:
  - [x] `Pembimbing/Index.tsx` — grid cards dengan foto, filter tipe
  - [x] `Pembimbing/Create.tsx` + `Edit.tsx`
  - [x] `Pembimbing/Show.tsx` — profil + riwayat keberangkatan yang dibimbing
- [x] Test: CRUD pembimbing

---

## 📝 Milestone 11: Pendaftaran & Booking via WhatsApp (Hari 22-26)

> **Alur**: Admin input pendaftaran manual setelah jamaah konfirmasi via WhatsApp.

- [x] Buat migration `pendaftaran` table (nomor pendaftaran, jamaah FK, paket FK, keberangkatan FK, tipe kamar, harga paket/layanan/diskon/total IDR, status)
- [x] Buat migration `pendaftaran_layanan` pivot — layanan tambahan per pendaftaran
- [x] Buat model `Pendaftaran` + relationships + Factory + Seeder
- [x] Buat `PendaftaranController` — full CRUD + addLayanan/removeLayanan
- [x] Buat halaman:
  - [x] `Pendaftaran/Index.tsx` — DataTable, filter status, search jamaah/nomor pendaftaran
  - [x] `Pendaftaran/Create.tsx` — wizard form:
    1. Pilih jamaah (search/autocomplete)
    2. Pilih paket & tipe kamar → auto-fill harga
    3. Pilih keberangkatan (dari jadwal yang open)
    4. Tambahkan layanan opsional
    5. Ringkasan total + diskon
  - [x] `Pendaftaran/Show.tsx` — detail booking + riwayat pembayaran + status progress
  - [x] `Pendaftaran/Edit.tsx`
- [x] **Tombol WhatsApp**: Di halaman Show, tombol "Hubungi via WhatsApp" → generate pesan otomatis ke nomor jamaah berisi ringkasan booking (paket, harga, sisa tagihan)
- [x] Auto-generate nomor pendaftaran: `REG-YYYY-XXXXX`
- [x] Auto-calculate: `total_bayar = harga_paket + harga_layanan - diskon`
- [x] Status flow: pending → confirmed → lunas → proses_dokumen → siap_berangkat → berangkat → selesai
- [x] Test: CRUD pendaftaran, kalkulasi harga, WhatsApp link generation

---

## 💰 Milestone 12: Pencatatan Pembayaran — Manual (Hari 26-29)

> **Catatan**: TIDAK ada payment gateway. Admin mencatat pembayaran manual setelah konfirmasi transfer via WhatsApp.

- [x] Buat migration `pembayaran` table (kode pembayaran, pendaftaran FK, jumlah IDR, tipe: dp/cicilan/pelunasan/tambahan/refund, metode: transfer_bank/cash/qris/lainnya, bukti bayar upload, status: pending/verified/rejected)
- [x] Buat model `Pembayaran` + Factory + Seeder
- [x] Buat `PembayaranController` — full CRUD + verify/reject actions
- [x] Buat halaman:
  - [x] `Pembayaran/Index.tsx` — DataTable, filter status (pending/verified/rejected), filter tipe, search
  - [x] `Pembayaran/Create.tsx` — form:
    - Pilih pendaftaran (cari by nomor/nama jamaah)
    - Tipe pembayaran (DP, cicilan, pelunasan)
    - Jumlah (CurrencyInput IDR)
    - Metode (transfer bank, cash, QRIS)
    - Detail rekening pengirim
    - Upload bukti bayar (foto/screenshot)
    - Tanggal bayar + keterangan
  - [x] `Pembayaran/Show.tsx` — detail + bukti bayar preview + tombol verify/reject
  - [x] `Pembayaran/Edit.tsx`
- [x] **Tombol WhatsApp konfirmasi**: Setelah verifikasi pembayaran, tombol "Kirim Konfirmasi WA" → generate pesan ke jamaah: "Pembayaran Rp X.XXX telah diverifikasi. Sisa tagihan: Rp X.XXX"
- [x] Auto-update `pendaftaran.total_terbayar` dan `sisa_tagihan` saat pembayaran di-verify
- [x] Auto-update status pendaftaran ke `lunas` jika `sisa_tagihan = 0`
- [x] Auto-generate kode: `PAY-YYYY-XXXXX`
- [x] Test: CRUD pembayaran, verifikasi, auto-update saldo

---

## 📄 Milestone 13: Dokumen & Visa (Hari 29-31)

- [x] Buat migration `dokumen_jamaah` table (jamaah FK, tipe dokumen, file path, status, tanggal)
- [x] Buat model + Controller + halaman CRUD
- [x] Tracking status dokumen: belum_upload → diupload → diverifikasi → ditolak
- [x] Checklist dokumen per jamaah (KTP, KK, Paspor, Foto, Vaksin, dll)
- [x] **Notifikasi WA**: Tombol kirim reminder ke jamaah yang dokumen belum lengkap
- [x] Test: CRUD dokumen, upload, status tracking

---

## ✈️ Milestone 14: Penerbangan & Transportasi (Hari 31-32)

- [x] Buat migration `penerbangan` table (keberangkatan FK, maskapai, nomor penerbangan, rute, jadwal, terminal, PNR)
- [x] Buat model + Controller + halaman CRUD
- [x] Info seat assignment per jamaah (kolom di pendaftaran/keberangkatan)
- [x] Test: CRUD penerbangan

---

## 📖 Milestone 15: Manasik & Jadwal (Hari 32-34)

- [x] Buat migration `manasik` table (judul, keberangkatan FK, tanggal, lokasi, pembimbing, materi)
- [x] Buat migration `manasik_absensi` table (manasik FK, jamaah FK, status hadir)
- [x] Buat model + Controller + halaman CRUD
- [x] Buat halaman:
  - [x] Jadwal manasik per keberangkatan
  - [x] Absensi jamaah (checklist hadir/tidak hadir)
- [x] **Notifikasi WA**: Kirim undangan manasik ke jamaah via WhatsApp
- [x] Test: CRUD manasik, absensi

---

## 🎒 Milestone 16: Perlengkapan (Hari 34-35)

- [x] Buat migration `perlengkapan` table (nama item, harga IDR, stok, deskripsi)
- [x] Buat migration `perlengkapan_jamaah` table (jamaah FK, perlengkapan FK, status terima)
- [x] Buat model + Controller + halaman CRUD
- [x] Distribusi perlengkapan per jamaah (checklist sudah diterima / belum)
- [x] Test: CRUD perlengkapan, distribusi

---

## 🤝 Milestone 17: Agen / Referral (Hari 35-36)

- [x] Buat migration `agen` table (nama, kontak, komisi %, kode referral)
- [x] Buat model + Controller + halaman CRUD
- [x] Tracking referral per pendaftaran
- [x] Laporan komisi agen
- [x] Test: CRUD agen

---

## ⚙️ Milestone 18: Pengaturan & Users (Hari 36-37)

- [x] Buat `settings` table (key-value) — nama perusahaan, alamat, nomor WA admin, logo, rekening bank tujuan
- [x] Buat `SettingController` + halaman Pengaturan
- [x] Buat `UserController` — manage admin/operator/finance users
- [x] Buat halaman User management (CRUD, role assignment, active/inactive toggle)
- [x] Activity Log — track semua aksi penting (buat tabel `activity_logs`)
- [x] Test: CRUD settings, CRUD users

---

## 📊 Milestone 19: Laporan & Export (Hari 37-40)

- [x] Buat `LaporanController`
- [x] Laporan-laporan:
  - [x] **Laporan Jamaah**: Filter per keberangkatan, search. Export CSV + halaman print-friendly
  - [x] **Laporan Keuangan**: Pemasukan per periode, sisa piutang. Export CSV + print
  - [x] **Laporan Keberangkatan**: Progress per grup, filter status. Export CSV + print
  - [x] **Laporan Dokumen**: Status kelengkapan dokumen
  - [x] **Laporan Perlengkapan**: Distribusi perlengkapan
  - [x] **Manifest Keberangkatan**: Halaman print-friendly dengan daftar jamaah lengkap
- [x] CSV streaming (no new dependencies — PDF via browser Print-to-PDF)
- [x] Test: Generate laporan + CSV export end-to-end

---

## 🔧 Milestone 20: Polish & Finishing (Hari 40-45)

- [x] **WhatsApp Integration** — Finalisasi semua tombol WA:
  - [x] Template pesan booking baru → jamaah (Pendaftaran show)
  - [x] Template pesan konfirmasi pembayaran → jamaah (Pembayaran show)
  - [x] Template pesan reminder dokumen → jamaah (Dokumen show)
  - [x] Template pesan undangan manasik → jamaah (Manasik show, per-jamaah list)
  - [x] Template pesan info keberangkatan → jamaah (via Pendaftaran)
  - [x] Nomor WA admin configurable dari Settings (Setting::get('wa_admin_number'))
- [x] **UI Polish**:
  - [x] Status badges konsisten di semua halaman
  - [x] Empty state messages di semua index pages
  - [x] Currency & date formatters terpusat
  - [x] Breadcrumbs per halaman (layout.breadcrumbs)
  - [x] Print-friendly styles untuk laporan (print:hidden, print:p-0)
  - [x] Loading skeleton / shimmer (library `components/skeletons` — TableSkeleton, CardGridSkeleton, FormSkeleton, StatsRowSkeleton, ListSkeleton siap dipakai per halaman)
  - [x] Toast notifications (Sonner ter-mount global; flash success/error/info/warning di-share via `HandleInertiaRequests` lalu `useFlashToast` reactive ke perubahan props)
- [x] **Performance** (review berkelanjutan):
  - [x] Eager loading di semua controller show/index (with/load pattern diterapkan)
  - [x] Database indexing dasar (unique + FK index) di semua migration
  - [ ] Queue setup untuk export besar (belum dibutuhkan — CSV streaming cukup)
- [x] **Security**:
  - [x] Form Request validation di controller utama (Paket, Jamaah, Pembimbing, Agen, Manasik, Perlengkapan, dst)
  - [x] CSRF & auth middleware default Laravel aktif
  - [x] Route model binding via slug (mengurangi ID enumeration)
  - [x] Authorization granular via `spatie/laravel-permission` — 94 permissions × 4 roles (superadmin/admin/operator/finance), middleware `permission:*` di semua route admin, halaman CRUD Role di sidebar, `Gate::before` superadmin bypass
- [x] **Testing Final**:
  - [x] Run semua Pest tests — 217/217 green ✅ (termasuk 11 PublicControllerTest baru)
  - [ ] Manual UAT seluruh flow (dilakukan oleh user)
  - [ ] Test dark mode di semua halaman (dilakukan oleh user)
  - [ ] Responsive test (mobile/tablet/desktop) (dilakukan oleh user)

---

## 🌐 Bonus Scope (di luar plan asli, sudah dikerjakan)

### Front-end Publik (lihat `plan-frontpage.md`)
- [x] `PublicController` + 6 route publik (`/`, `/paket`, `/paket/{slug}`, `/keberangkatan`, `/tentang-kami`, `/kontak`)
- [x] `PublicLayout` dengan navbar gradient + theme toggle (light/dark/system) + footer minimal centered (developed by ozolab.id)
- [x] `FloatingActions` — WhatsApp bubble dengan pulse animation + chat preview card, scroll-to-top button reaktif
- [x] Halaman Beranda modern (9 section: hero kaligrafi, stats live, trust, paket unggulan, alur 4-langkah, keberangkatan, layanan, hotel, testimoni, CTA)
- [x] Halaman list paket dengan filter pills (jenis), select kategori/sort, search debounced, pagination
- [x] Halaman detail paket (galeri thumbnail strip, 5 tabs: ringkasan/fasilitas/itinerary/hotel/syarat, sidebar harga sticky, keberangkatan dekat, paket serupa)
- [x] Halaman keberangkatan group per bulan
- [x] Halaman tentang (visi/misi, izin, nilai)
- [x] Halaman kontak (3 contact cards, kantor + maps, rekening copy)
- [x] 11 Pest feature tests untuk public pages

### Branding Dinamis
- [x] Setting logo & favicon **upload file** (bukan URL string) — auto-sync ke seluruh halaman (sidebar admin, navbar publik, footer publik, browser favicon, browser title)
- [x] Setting `company_name` & `company_tagline` muncul di logo navbar/footer publik & sidebar admin
- [x] Sidebar menu "Pengaturan" → "Pengaturan Situs"

### Seeder Improvement
- [x] `SeederImage` cleaned up: hanya verified Unsplash photo IDs + placeholder fallback dramatis (gradient palette per kategori, pola geometris Islami, label bilingual)
- [x] Kategori baru: `kaaba`, `madinah`, `hotel_mekkah`, `hotel_madinah`, `ihram`

---

## ✅ Phase 2 Checklist Summary

| # | Module | Estimasi | Prioritas |
|---|--------|----------|-----------|
| 9 | Keberangkatan & Grup | 2-3 hari | 🔴 Critical |
| 10 | Pembimbing | 2 hari | 🟡 High |
| 11 | Pendaftaran & Booking (WA) | 4-5 hari | 🔴 Critical |
| 12 | Pencatatan Pembayaran (Manual) | 3-4 hari | 🔴 Critical |
| 13 | Dokumen & Visa | 2-3 hari | 🟡 High |
| 14 | Penerbangan | 1-2 hari | 🟢 Medium |
| 15 | Manasik & Jadwal | 2-3 hari | 🟡 High |
| 16 | Perlengkapan | 1-2 hari | 🟢 Medium |
| 17 | Agen / Referral | 1-2 hari | 🟢 Medium |
| 18 | Pengaturan & Users | 1-2 hari | 🟡 High |
| 19 | Laporan & Export | 3-4 hari | 🟡 High |
| 20 | Polish & Finishing | 5 hari | 🔴 Critical |

**Total estimasi Phase 2: ~25-30 hari kerja**

---

## 📋 Total Project Timeline

| Phase | Scope | Estimasi |
|-------|-------|----------|
| **Phase 1** | Foundation + Core Modules | 17-20 hari |
| **Phase 2** | Operasional + Finishing | 25-30 hari |
| **Total** | **Full Project** | **~42-50 hari kerja** |

---

## 💬 Alur WhatsApp (Recap)

```
┌─────────────────────────────────────────────────────┐
│                ALUR BOOKING VIA WA                  │
├─────────────────────────────────────────────────────┤
│                                                     │
│  1. Jamaah hubungi WA Admin Travel                  │
│  2. Admin info paket + harga via WA                 │
│  3. Jamaah konfirmasi pilihan paket + tipe kamar    │
│  4. Admin input Pendaftaran di sistem               │
│  5. Admin kirim ringkasan booking via WA            │
│  6. Jamaah transfer DP / pembayaran                 │
│  7. Jamaah kirim bukti transfer via WA              │
│  8. Admin catat Pembayaran di sistem                │
│  9. Admin verify → kirim konfirmasi WA ke jamaah    │
│ 10. Repeat step 6-9 untuk cicilan/pelunasan         │
│ 11. Admin kirim info dokumen yg dibutuhkan via WA   │
│ 12. Admin kirim undangan manasik via WA             │
│ 13. Admin kirim info keberangkatan via WA           │
│                                                     │
│  ✅ Semua komunikasi via WhatsApp                   │
│  ✅ Sistem hanya untuk pencatatan & manajemen       │
│  ❌ TIDAK ada payment gateway / checkout online     │
│                                                     │
└─────────────────────────────────────────────────────┘
```

---

> 📌 Setelah Phase 2 selesai, sistem siap digunakan sebagai **internal management tool** untuk biro travel Umroh & Haji, dengan komunikasi ke jamaah sepenuhnya melalui **WhatsApp langsung**.

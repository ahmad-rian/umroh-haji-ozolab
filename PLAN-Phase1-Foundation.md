# 🚀 Phase 1 — Foundation & Core Modules (Prioritas Tertinggi)

> **Target**: Membangun fondasi aplikasi yang solid dan modul-modul inti yang paling critical.
> **Model Transaksi**: Semua pemesanan/booking diarahkan ke **WhatsApp langsung** — tidak ada payment gateway, checkout online, atau proses pembayaran otomatis di sistem.

---

## 🔥 Milestone 1: Project Setup & Configuration (Hari 1-2)

- [ ] Inisialisasi project Laravel 13 + Inertia.js v3 + React 19 + TypeScript
- [ ] Setup Tailwind CSS v4 dengan Haramain color system (primary, secondary, accent, marble, neutral)
- [ ] Konfigurasi `config/app.php` — timezone `Asia/Jakarta`, locale `id`, faker_locale `id_ID`
- [ ] Setup CSS Variables (light & dark mode) sesuai documents.md
- [ ] Install dependencies: `spatie/laravel-sluggable`, `symfony/uid`, `lucide-react`, `@tanstack/react-table`, `react-hook-form`, `zod`, `zustand`, `recharts`, `@headlessui/react`, `react-day-picker`
- [ ] Setup Google Fonts (Inter + Amiri)
- [ ] Buat helper `formatRupiah()`, `formatRupiahCompact()`, `parseRupiah()` (frontend)
- [ ] Buat helper `format_rupiah()`, `format_rupiah_compact()` (backend PHP)
- [ ] Buat helper timezone `formatDate()`, `formatDateTime()`, `formatDateShort()`, `formatRelative()` (frontend)
- [ ] Autoload helper via `composer.json`

---

## 🔐 Milestone 2: Authentication System (Hari 2-3)

- [ ] Buat migration `users` table (ULID, slug, role enum: superadmin/admin/operator/finance)
- [ ] Buat model `User` dengan HasUlids, HasSlug, SoftDeletes
- [ ] Setup Laravel Fortify (login only, **tanpa register**)
- [ ] Implementasi custom math CAPTCHA di login form
- [ ] Buat halaman Login dengan Haramain theme (gradient primary-900 → secondary-950, islamic geometric pattern)
- [ ] Rate limiting login attempts
- [ ] Buat UserFactory + UserSeeder (superadmin default)
- [ ] Test: Login berhasil, login gagal, CAPTCHA validation, rate limiting

---

## 🎨 Milestone 3: Layout & Sidebar (Hari 3-5)

- [ ] Buat `DashboardLayout.tsx` — responsive layout dengan sidebar + topbar
- [ ] Buat Sidebar component dengan warna Haramain Emerald (bg: primary-950, active: secondary-500)
- [ ] Implementasi collapsible sidebar dengan CSS transitions + Zustand store
- [ ] Buat menu configuration `menu.ts` — semua menu items sesuai documents.md
- [ ] Buat komponen UI base: `Button`, `Input`, `Select`, `Modal`, `Badge`, `Card`, `DataTable`
- [ ] Buat `CurrencyInput.tsx` — input Rupiah dengan format otomatis
- [ ] Buat `StatusBadge.tsx`, `CurrencyDisplay.tsx` shared components
- [ ] Dark mode toggle support
- [ ] Responsive: mobile hamburger menu

---

## 📊 Milestone 4: Dashboard Executive Summary (Hari 5-7)

- [ ] Buat `DashboardController` — aggregate stats
- [ ] Buat halaman Dashboard dengan:
  - [ ] StatsCards (Total Jamaah, Pendaftaran Aktif, Pendapatan Tahun Ini formatRupiah, Keberangkatan Terdekat)
  - [ ] RevenueChart (Recharts bar/line chart, Y-axis formatRupiahCompact)
  - [ ] JamaahStatusChart (pie/donut chart)
  - [ ] PembayaranPendingTable (tabel pending verifikasi)
  - [ ] KeberangkatanTerdekatWidget
- [ ] Semua currency display pakai `formatRupiah()`
- [ ] Semua tanggal pakai `formatDate()` + WIB suffix

---

## 👥 Milestone 5: Jamaah Management — CRUD (Hari 7-10)

- [ ] Buat migration `jamaah` table (ULID, identitas lengkap, kontak, alamat, paspor, dokumen, kesehatan, mahram, status)
- [ ] Buat model `Jamaah` + Factory + Seeder
- [ ] Buat `JamaahController` — full CRUD
- [ ] Buat Form Request validasi
- [ ] Buat halaman:
  - [ ] `Jamaah/Index.tsx` — DataTable dengan search, filter status, pagination
  - [ ] `Jamaah/Create.tsx` — multistep form (Identitas → Kontak/Alamat → Paspor → Dokumen → Kesehatan)
  - [ ] `Jamaah/Show.tsx` — detail jamaah lengkap
  - [ ] `Jamaah/Edit.tsx`
- [ ] Upload foto dokumen (KTP, KK, paspor, akte lahir, pas foto, vaksin)
- [ ] Auto-generate kode jamaah: `JMH-YYXXXX`
- [ ] Soft delete + restore
- [ ] Test: CRUD jamaah, validasi, upload dokumen

---

## 🏨 Milestone 6: Hotel & Akomodasi — CRUD (Hari 10-12)

- [ ] Buat migration `hotel` table (expanded: galeri, fasilitas JSON, tipe kamar, harga referensi IDR, rating, koordinat GPS)
- [ ] Buat model `Hotel` + Factory + Seeder
- [ ] Buat `HotelController` — full CRUD
- [ ] Buat halaman:
  - [ ] `Hotel/Index.tsx` — grid cards dengan foto, bintang, jarak ke masjid, filter kota (Mekkah/Madinah)
  - [ ] `Hotel/Create.tsx` — form: info dasar, upload multiple foto, fasilitas JSON editor, harga per tipe kamar
  - [ ] `Hotel/Show.tsx` — gallery foto, star rating, jarak, harga referensi IDR, fasilitas grid
  - [ ] `Hotel/Edit.tsx`
- [ ] Buat `StarRating.tsx` component
- [ ] Buat `ImageGallery.tsx` component
- [ ] Test: CRUD hotel, upload galeri

---

## ✨ Milestone 7: Layanan Tambahan — CRUD (Hari 12-13)

- [ ] Buat migration `layanan` table (kategori enum, harga_default IDR, satuan, ikon)
- [ ] Buat model `Layanan` + Factory + Seeder (sample data sesuai documents.md)
- [ ] Buat `LayananController` — full CRUD
- [ ] Buat halaman:
  - [ ] `Layanan/Index.tsx` — table/grid, filter kategori
  - [ ] `Layanan/Create.tsx` — form dengan ikon picker (Lucide)
  - [ ] `Layanan/Edit.tsx`
- [ ] Test: CRUD layanan

---

## 📦 Milestone 8: Paket Umroh & Haji — CRUD (Hari 13-17)

- [ ] Buat migration `paket` table (expanded: harga per tipe kamar, hotel FK, maskapai, kategoris, fasilitas JSON, itinerary JSON, syarat ketentuan JSON, promo, galeri)
- [ ] Buat migration `paket_layanan` pivot table
- [ ] Buat model `Paket` + relationships (hotelMekkah, hotelMadinah, layanan, keberangkatan, pendaftaran) + Factory + Seeder
- [ ] Buat `PaketController` — full CRUD + attachLayanan/detachLayanan
- [ ] Buat halaman:
  - [ ] `Paket/Index.tsx` — grid PaketCard (thumbnail, hotel info, promo badge, harga mulai, sisa kuota)
  - [ ] `Paket/Create.tsx` — multi-section form:
    - Info dasar (jenis, kategori, nama, durasi)
    - Harga per tipe kamar (CurrencyInput)
    - Pilih hotel Mekkah & Madinah
    - Maskapai & rute penerbangan
    - Fasilitas editor (JSON, ikon)
    - Itinerary hari-per-hari editor
    - Layanan included & tambahan
    - Promo (harga coret, label, batas promo)
    - Syarat & ketentuan
    - Upload thumbnail & galeri
  - [ ] `Paket/Show.tsx` — full tour package detail page (galeri, hotel cards, harga per kamar, fasilitas, layanan, itinerary timeline, jadwal keberangkatan, syarat ketentuan)
  - [ ] `Paket/Edit.tsx`
- [ ] Buat partial components: `PaketCard`, `PaketForm`, `HotelSection`, `LayananSection`, `ItineraryEditor`, `PricingSection`
- [ ] Duplikasi paket feature
- [ ] Test: CRUD paket, attach/detach layanan, duplikasi

---

## ✅ Phase 1 Checklist Summary

| # | Module | Estimasi | Prioritas |
|---|--------|----------|-----------|
| 1 | Project Setup & Config | 2 hari | 🔴 Critical |
| 2 | Auth (Login) | 1-2 hari | 🔴 Critical |
| 3 | Layout & Sidebar | 2-3 hari | 🔴 Critical |
| 4 | Dashboard | 2 hari | 🟡 High |
| 5 | Jamaah CRUD | 3 hari | 🔴 Critical |
| 6 | Hotel CRUD | 2-3 hari | 🟡 High |
| 7 | Layanan CRUD | 1-2 hari | 🟡 High |
| 8 | Paket CRUD (Expanded) | 4-5 hari | 🔴 Critical |

**Total estimasi Phase 1: ~17-20 hari kerja**

---

> ⚠️ **Catatan Penting**: Sistem ini TIDAK menggunakan payment gateway. Semua proses booking & pembayaran dilakukan via **WhatsApp langsung** ke admin travel. Module Pembayaran di Phase 2 hanya berfungsi sebagai **pencatatan manual** oleh admin setelah konfirmasi via WhatsApp.

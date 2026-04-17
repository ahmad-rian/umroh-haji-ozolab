# Plan Frontpage — Haramain Travel

Dokumen ini memetakan perencanaan _public-facing pages_ (non-admin) yang menampilkan konten travel ke calon jamaah, terintegrasi dengan database yang sudah ada (`paket`, `hotel`, `layanan`, `pembimbing`, `keberangkatan`, `agen`, `settings`).

> Target: pengunjung tidak login dapat menjelajah paket, membaca profil perusahaan, melihat detail keberangkatan terdekat, lalu terhubung ke admin via WhatsApp untuk booking. Booking tetap di-handle admin lewat dashboard internal.

---

## 1. Struktur Route Publik

Semua route di bawah **tanpa middleware `auth`** dan di-handle oleh `PublicController`.

| Route | Method | Nama | Halaman React |
|---|---|---|---|
| `/` | GET | `home` | `public/home` |
| `/paket` | GET | `public.paket.index` | `public/paket/index` |
| `/paket/{paket:slug}` | GET | `public.paket.show` | `public/paket/show` |
| `/keberangkatan` | GET | `public.keberangkatan.index` | `public/keberangkatan/index` |
| `/tentang-kami` | GET | `public.tentang` | `public/tentang` |
| `/kontak` | GET | `public.kontak` | `public/kontak` |
| `/blog` (opsional fase 2) | GET | `public.blog.index` | `public/blog/index` |

URL `dashboard` & `/admin/*` tetap untuk staf. Tombol "Masuk" di navbar mengarah ke `login()`.

---

## 2. Layout Bersama (`PublicLayout`)

File: `resources/js/layouts/public-layout.tsx`

Terdiri dari:

- **Navbar sticky** — logo dari `siteSettings.company_logo_url` (fallback ke `AppLogoIcon`), menu horizontal (Beranda, Paket, Keberangkatan, Tentang, Kontak), CTA "Hubungi via WhatsApp" + tombol Masuk (muncul bila belum login).
- **Footer** — identitas perusahaan (nama, tagline, alamat, telepon, email dari `siteSettings`), link cepat, rekening bank, ikon sosial, copyright.
- Dark mode-aware (gunakan palet `marble-*`, `sandstone-*`, `primary-*`, `secondary-*` yang sudah ada di Tailwind config).
- Gunakan `useLayoutProps` agar data `siteSettings` dibaca konsisten.

Semua page publik import layout ini: `Page.layout = (page) => <PublicLayout>{page}</PublicLayout>`.

---

## 3. Data yang Dibagikan via Inertia

Perluas `HandleInertiaRequests::share()` agar halaman publik juga dapat:

```php
'siteSettings' => fn () => $this->siteSettings(),          // sudah ada
'publicMeta' => fn () => [                                  // ditambahkan lazy
    'wa_link' => $this->waLink(),                          // "https://wa.me/..." dibangun dari wa_admin_number
    'tahun' => now()->year,
],
```

Per-page: `PublicController` kirim prop spesifik (daftar paket, paket detail, dsb).

---

## 4. PublicController

File: `app/Http/Controllers/PublicController.php`

Method utama:

| Method | Query | Yang Dikirim |
|---|---|---|
| `home()` | Paket featured (`is_featured=1, is_active=1`) terbatas 6, keberangkatan terdekat 3, layanan `is_active` 6, hotel rating ≥4.5 limit 6, testimoni statis | `featuredPakets, upcomingKeberangkatan, layanan, hotels` |
| `paketIndex()` | Filter `jenis`, `kategori`, price range, search; paginate 12 | `pakets, filters` |
| `paketShow(Paket $paket)` | Eager load `hotelMekkah, hotelMadinah, layanan`; keberangkatan open terkait; paket mirip (same jenis) | `paket, keberangkatans, related` |
| `keberangkatanIndex()` | `status in (open, draft)`, sort `tanggal_berangkat` asc, eager paket & pembimbing | `keberangkatans` |
| `tentang()` | Data statis + `siteSettings` | `stats` (hitung total jamaah selesai, total keberangkatan, pembimbing aktif) |
| `kontak()` | Static + `siteSettings` | — |

Semua method `return Inertia::render('public/...', [...])`.

Gunakan query scope existing, hindari N+1: selalu `with()` & `loadCount()` seperlunya.

---

## 5. Integrasi Database

Mapping konten → sumber:

| Konten Frontpage | Tabel / Model | Field kunci |
|---|---|---|
| Hero stats (jumlah jamaah berangkat) | `pendaftaran` status `completed` | count |
| Hero stats (total keberangkatan) | `keberangkatan` | count |
| Paket featured | `paket` | `is_featured=1, is_active=1, thumbnail, nama_paket, harga_quad, durasi_hari, jenis, kategori, label_promo` |
| Paket detail | `paket` + `hotel_mekkah`, `hotel_madinah`, `layanan` (pivot included/harga), `itinerary`, `fasilitas`, `tidak_termasuk`, `syarat_ketentuan`, `galeri` | lengkap |
| Keberangkatan terdekat | `keberangkatan` status `open` | `tanggal_berangkat, kuota, terisi, pembimbing, paket` |
| Layanan | `layanan` `is_active=1` | `nama, deskripsi, ikon, thumbnail, harga_default` |
| Hotel showcase | `hotel` `is_active=1` rating desc | `nama_hotel, kota, bintang, thumbnail, jarak_ke_masjid` |
| Profil perusahaan | `settings` | `company_name, company_tagline, company_address, company_phone, company_email, company_logo_url, company_favicon_url` |
| Info bank / pembayaran | `settings` | `bank_name, bank_account_number, bank_account_name` |
| WhatsApp CTA | `settings` | `wa_admin_number` → `https://wa.me/{num}` |
| Agen/Referral landing (fase 2) | `agen` | `nama, kode_referral, komisi_persen` |

Semua gambar yang tersimpan di disk `public/` diakses via `Storage::disk('public')->url($path)` — buat helper `publicAssetUrl(?string $path): ?string` di `app/Support/helpers.php` biar tidak duplikasi.

---

## 6. Halaman Beranda (`public/home`)

Section per section, dari atas ke bawah:

1. **Hero** — headline bilingual (Arab kecil + Indonesian besar), sub-copy, CTA primer "Lihat Paket", CTA sekunder "WhatsApp Admin". Background: foto Ka'bah blur 40% + gradien primary. Arabic accent font `amiri` sudah ter-load.
2. **Statistik ringkas** — 4 kartu glassmorphism: total jamaah selesai, total paket aktif, keberangkatan tahun ini, pembimbing bersertifikat. Angka di-hitung langsung dari DB.
3. **Keunggulan** — 3–4 kartu (izin resmi PPIU/PIHK, pembimbing bersertifikat, transparan, dukungan 24/7). Konten statis.
4. **Paket Unggulan** — grid 3 kolom (desktop) / 1 kolom (mobile), ambil `featuredPakets` dari controller. Tiap card pakai komponen `<PublicPaketCard>` — thumbnail, badge jenis, label promo bila ada, harga mulai, durasi, tombol "Lihat Detail" → `public/paket/show`.
5. **Cara Daftar** — timeline 4 langkah (Konsultasi → Booking → Bayar DP → Berangkat). Visual ikon lucide + garis gradient.
6. **Layanan Tambahan** — carousel 6 layanan dari tabel `layanan`. Card kecil (ikon + nama + harga).
7. **Hotel Pilihan** — mini showcase 4 hotel (2 Mekkah, 2 Madinah) dengan thumbnail + bintang + jarak ke masjid.
8. **Testimoni** — scroller 4–6 quote (fase 1: statik; fase 2: tabel `testimoni` baru).
9. **CTA besar** — gradient primary → secondary, headline + tombol WhatsApp.
10. **Footer** (dari layout).

Styling: Tailwind v4, fokus mobile-first, transisi halus, dark mode dukung. Gunakan `motion-safe:animate-in fade-in` untuk masuk section tanpa framework tambahan.

---

## 7. Halaman Paket

### `public/paket/index`

- Hero ringkas "Semua Paket Umroh & Haji".
- Bar filter: jenis (pills), kategori (select), range harga (dual input), urutan (harga asc/desc, terbaru, durasi), search.
- Grid responsive 1/2/3 kolom.
- Pagination Inertia.
- Empty state: ilustrasi + tombol reset filter.
- Gunakan `router.reload({ only: ['pakets'] })` saat filter berubah (debounce 300ms).

### `public/paket/show`

Layout dua kolom di desktop, satu kolom mobile:

- Kolom kiri:
  - Galeri (thumbnail besar + strip, gunakan komponen `image-gallery` yang sudah ada).
  - Tabs: Ringkasan · Fasilitas · Itinerary · Hotel · Syarat.
  - Konten dari field `paket`.
- Kolom kanan (sticky):
  - Kartu harga: harga mulai, dp minimum, tombol WhatsApp (prefilled: "Assalamualaikum, saya tertarik paket {nama} ({kode_paket})").
  - Keberangkatan terdekat (list 3 – tanggal + kuota + status badge).
  - Hotel Mekkah & Madinah ringkas (nama, bintang, jarak).
  - Layanan termasuk (dari pivot included=1).
- Section "Paket Serupa" di bawah (grid 3 card).

---

## 8. Halaman Keberangkatan

- Tabel/card keberangkatan mendatang, group by bulan.
- Kolom: tanggal berangkat, kode, paket, pembimbing, kuota terisi (progress bar), status (badge `open/closed/full`), tombol "Tanya via WhatsApp".
- Filter by paket & bulan.

---

## 9. Halaman Tentang & Kontak

- **Tentang** — profil singkat (dari `company_tagline` + paragraf tambahan), visi/misi, izin legal, struktur tim, CTA WhatsApp.
- **Kontak** — kartu info (alamat, phone, email, WhatsApp, bank), embed Google Maps (opsional, lokasi dari `company_address`), link operasional WA.

Form kontak tidak dibuat (kebijakan: komunikasi via WhatsApp).

---

## 10. Komponen Reusable

Tambahan di `resources/js/components/public/`:

- `<PublicNavbar />` & `<PublicFooter />`
- `<PublicPaketCard paket />`
- `<SectionHeading eyebrow title subtitle />`
- `<StatCard icon value label />`
- `<PriceDisplay value fromLabel />` — memanfaatkan `formatRupiah()` dari `lib/currency.ts`
- `<WhatsAppButton message />` — baca `siteSettings.wa_admin_number`
- `<ArabicAccent text />` — untuk kaligrafi kecil
- `<IslamicPattern variant />` — SVG ornament dari welcome

---

## 11. SEO & Accessibility

- Setiap page set `<Head>` dengan title unik + meta description (derivasi dari `deskripsi_singkat` untuk paket).
- Structured data JSON-LD (Organization + Product untuk paket) dipasang di `PublicLayout` & halaman paket — optional fase 2.
- Semua gambar pakai `<img loading="lazy" alt="...">` deskriptif.
- Tombol utama diberi `aria-label`.
- Keyboard navigation: fokus ring pakai palet primary.

---

## 12. Tahapan Implementasi

1. **Fase 1 (MVP, urgensi sekarang):**
   1. `PublicController` + routes publik.
   2. `PublicLayout`, `PublicNavbar`, `PublicFooter`, helper `publicAssetUrl`.
   3. Halaman `public/home` (seluruh section inti: hero, stats, paket unggulan, layanan, hotel, cta, footer).
   4. Halaman `public/paket/index` + `public/paket/show`.
   5. Integrasi `siteSettings` di layout (logo, favicon, nama, WhatsApp).
2. **Fase 2:**
   1. Halaman `keberangkatan`, `tentang`, `kontak`.
   2. JSON-LD & OG image generator per paket.
   3. Blog/artikel + tabel `artikel` baru.
   4. Halaman agen (kode referral, form pendaftaran mitra).

---

## 13. Testing

- Pest feature test:
  - `/` merespons 200 tanpa auth, me-render component `public/home`.
  - `/paket` merespons 200 dan menampilkan paket aktif saja.
  - `/paket/{slug}` merespons 200 untuk paket aktif, 404 untuk non-aktif.
  - Filter `?jenis=umroh` mengembalikan paket umroh saja.
- Browser smoke test (Pest 4 browser plugin): navigate `/`, click CTA → WhatsApp external (cek `href` saja, jangan ikuti).

---

## 14. Catatan Operasional

- Semua CTA WhatsApp membaca `wa_admin_number` dari `settings`. Bila kosong, sembunyikan tombol atau tampilkan "Hubungi kantor" dengan `company_phone`.
- Ketika admin mengupload logo/favicon di halaman Pengaturan Situs, perubahan _langsung_ muncul di frontend karena `Setting::allKeyed()` memakai cache yang di-invalidate saat `saved`.
- Gambar paket/hotel yang kosong fallback ke placeholder dari `SeederImage` (untuk seed) atau ke SVG default di frontend (untuk paket baru yang belum upload).
- Harga ditampilkan "mulai dari" (minimum dari harga_quad). Harga final tetap dikomunikasikan lewat WhatsApp.

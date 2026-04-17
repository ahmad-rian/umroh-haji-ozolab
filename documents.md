# 📗 Sistem Manajemen Umroh & Haji — Technical Documentation v2

## Laravel 13 + Inertia.js + React + TypeScript

---

## Daftar Isi

1. [Overview & Tech Stack](#1-overview--tech-stack)
2. [Color System & Theme](#2-color-system--theme)
3. [Timezone & Locale Configuration](#3-timezone--locale-configuration)
4. [Currency & Formatting Helpers](#4-currency--formatting-helpers)
5. [Database Schema](#5-database-schema)
6. [Authentication System](#6-authentication-system)
7. [Sidebar & Navigation](#7-sidebar--navigation)
8. [Dashboard Executive Summary](#8-dashboard-executive-summary)
9. [Module: Jamaah Management](#9-module-jamaah-management)
10. [Module: Paket Umroh & Haji (Tour Package)](#10-module-paket-umrohhaji-tour-package)
11. [Module: Hotel & Akomodasi](#11-module-hotel--akomodasi)
12. [Module: Layanan Tambahan](#12-module-layanan-tambahan)
13. [Module: Pendaftaran & Booking](#13-module-pendaftaran--booking)
14. [Module: Pembayaran & Keuangan](#14-module-pembayaran--keuangan)
15. [Module: Dokumen & Visa](#15-module-dokumen--visa)
16. [Module: Penerbangan & Transportasi](#16-module-penerbangan--transportasi)
17. [Module: Grup & Pembimbing](#17-module-grup--pembimbing)
18. [Module: Manasik & Jadwal](#18-module-manasik--jadwal)
19. [Module: Perlengkapan](#19-module-perlengkapan)
20. [Module: Laporan & Cetak](#20-module-laporan--cetak)
21. [Module: Pengaturan](#21-module-pengaturan)
22. [ULID & Slug Convention](#22-ulid--slug-convention)
23. [API Routes & Controller Structure](#23-api-routes--controller-structure)
24. [Frontend Architecture](#24-frontend-architecture)
25. [Deployment Notes](#25-deployment-notes)

---

## 1. Overview & Tech Stack

### Deskripsi Proyek

Sistem manajemen **internal** komprehensif untuk biro perjalanan Umroh dan Haji. Mencakup pengelolaan jamaah, paket tour perjalanan dengan detail hotel & layanan, booking, pencatatan pembayaran (format IDR Rupiah), dokumen, visa, penerbangan, hotel, grup keberangkatan, pembimbing/muthawwif, jadwal manasik, perlengkapan, dan pelaporan.

> ⚠️ **Model Transaksi: Direct WhatsApp**
> - Semua komunikasi booking & pembayaran dilakukan melalui **WhatsApp langsung** ke admin travel
> - **TIDAK** ada payment gateway, checkout online, atau proses pembayaran otomatis
> - Sistem ini berfungsi sebagai **tools pencatatan & manajemen internal** oleh admin
> - Pembayaran dicatat manual oleh admin setelah konfirmasi transfer via WhatsApp
> - Tombol "Hubungi via WhatsApp" tersedia di berbagai halaman untuk generate pesan template otomatis

### Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend Framework | Laravel 13 |
| Frontend Bridge | Inertia.js v2 |
| Frontend Framework | React 19 + TypeScript |
| Styling | Tailwind CSS v4 |
| UI Components | Headless UI + custom components (lightweight, no shadcn) |
| Charts | Recharts |
| Icons | Lucide React |
| Sidebar | Custom collapsible sidebar (CSS transition-based) |
| Tables | TanStack Table v8 |
| Forms | React Hook Form + Zod |
| Date Picker | react-day-picker |
| Image Handling | Spatie Media Library |
| State Management | Zustand (sidebar state, global UI) |
| ID System | ULID (via `symfony/uid`) |
| Slug | `spatie/laravel-sluggable` |
| Auth | Session-based (form login, no register, custom captcha) |
| **Transaksi** | **Direct WhatsApp — tanpa payment gateway** |
| PDF Export | DomPDF / Snappy |
| Excel Export | Maatwebsite Excel |
| Database | MySQL 8+ / PostgreSQL 16+ |
| Queue | Laravel Queue (Redis/database) |
| File Storage | Local / S3 |
| **Timezone** | **`Asia/Jakarta` (WIB, UTC+7)** |
| **Currency** | **IDR (Rupiah) — semua harga dalam Rp** |
| **Locale** | **`id` (Bahasa Indonesia)** |

### Kenapa Bukan shadcn/ui?

- **Performa lebih ringan**: Custom components dengan Headless UI hanya load apa yang diperlukan
- **Bundle size lebih kecil**: Tidak ada dependency berat dari Radix primitives
- **Full kontrol styling**: Tailwind langsung tanpa abstraksi CSS-in-JS tambahan
- **Konsistensi design**: Semua komponen dibangun dari nol sesuai design system Umroh/Haji

---

## 2. Color System & Theme

### Palette Utama — "Haramain Emerald & Madinah Teal"

Terinspirasi langsung dari pemandangan Mekkah dan Madinah:
- **Primary (Haramain Emerald)**: Hijau mendalam kubah Masjidil Haram & kiswah Ka'bah saat malam
- **Secondary (Madinah Teal)**: Hijau kebiruan kubah Masjid Nabawi — ikonik & langsung dikenali
- **Accent (Raudhah Jade)**: Hijau segar karpet Raudhah di antara mimbar dan makam Nabi
- **Warm (Marble Cream)**: Warna marmer putih keemasan lantai Masjidil Haram yang berkilau
- **Neutral (Sandstone)**: Abu-abu hangat batu gurun Jabal Uhud dan bangunan Mina

> ❌ Tidak ada kuning/gold. Semua warna mengalir dari spektrum hijau-teal-biru yang sejuk dan tenang, sesuai suasana spiritual kedua kota suci.

```typescript
// resources/js/lib/colors.ts

export const colors = {
  // === PRIMARY: Haramain Emerald ===
  // Hijau mendalam Ka'bah & kubah Masjidil Haram
  primary: {
    50:  '#eefbf4',
    100: '#d5f5e3',
    200: '#aeebc9',
    300: '#79dba7',
    400: '#42c481',
    500: '#22a366', // ← Main primary
    600: '#148351',
    700: '#116943',
    800: '#105337',
    900: '#0e442f',
    950: '#06261a',
  },

  // === SECONDARY: Madinah Teal ===
  // Kubah hijau kebiruan Masjid Nabawi
  secondary: {
    50:  '#effcfb',
    100: '#d7f7f5',
    200: '#b4efeb',
    300: '#80e2dd',
    400: '#4bcdc8',
    500: '#2ab3ae', // ← Main secondary
    600: '#1f9190',
    700: '#1e7475',
    800: '#1e5d5e',
    900: '#1d4d4e',
    950: '#0b2e30',
  },

  // === ACCENT: Raudhah Jade ===
  // Hijau segar karpet Raudhah
  accent: {
    50:  '#f0fdfa',
    100: '#ccfbef',
    200: '#9af5df',
    300: '#5fe9cb',
    400: '#2dd4b3',
    500: '#14b89c', // ← Accent
    600: '#0d957f',
    700: '#0f7868',
    800: '#115f54',
    900: '#134e46',
  },

  // === WARM: Marble Cream ===
  // Marmer putih keemasan lantai Masjidil Haram
  marble: {
    50:  '#fefdfb',
    100: '#fdf9f3',
    200: '#faf2e4',
    300: '#f5e6ce',
    400: '#eed5b1',
    500: '#e4c08e',
    600: '#d4a46a',
    700: '#b8844f',
    800: '#966a42',
    900: '#7a5738',
  },

  // === NEUTRAL: Sandstone ===
  // Abu-abu hangat batu gurun Mina & Jabal Uhud
  neutral: {
    50:  '#fafaf8',
    100: '#f3f3f0',
    200: '#e6e5e1',
    300: '#d5d3cd',
    400: '#a9a69e',
    500: '#7c7972',
    600: '#5e5b55',
    700: '#474540',
    800: '#2d2b28',
    900: '#1a1917',
    950: '#0d0d0c',
  },

  // === SEMANTIC ===
  success:  { light: '#eefbf4', main: '#22a366', dark: '#116943' }, // sama dgn primary
  warning:  { light: '#fefce8', main: '#eab308', dark: '#854d0e' },
  danger:   { light: '#fef2f2', main: '#ef4444', dark: '#991b1b' },
  info:     { light: '#effcfb', main: '#2ab3ae', dark: '#1e7475' }, // sama dgn secondary
} as const;
```

### Tailwind Config Extension

```typescript
// tailwind.config.ts
import type { Config } from 'tailwindcss';

export default {
  content: ['./resources/**/*.{ts,tsx,blade.php}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#eefbf4',
          100: '#d5f5e3',
          200: '#aeebc9',
          300: '#79dba7',
          400: '#42c481',
          500: '#22a366',
          600: '#148351',
          700: '#116943',
          800: '#105337',
          900: '#0e442f',
          950: '#06261a',
        },
        secondary: {
          50:  '#effcfb',
          100: '#d7f7f5',
          200: '#b4efeb',
          300: '#80e2dd',
          400: '#4bcdc8',
          500: '#2ab3ae',
          600: '#1f9190',
          700: '#1e7475',
          800: '#1e5d5e',
          900: '#1d4d4e',
          950: '#0b2e30',
        },
        accent: {
          50:  '#f0fdfa',
          100: '#ccfbef',
          200: '#9af5df',
          300: '#5fe9cb',
          400: '#2dd4b3',
          500: '#14b89c',
          600: '#0d957f',
          700: '#0f7868',
          800: '#115f54',
          900: '#134e46',
        },
        marble: {
          50:  '#fefdfb',
          100: '#fdf9f3',
          200: '#faf2e4',
          300: '#f5e6ce',
          400: '#eed5b1',
          500: '#e4c08e',
          600: '#d4a46a',
          700: '#b8844f',
          800: '#966a42',
          900: '#7a5738',
        },
        neutral: {
          50:  '#fafaf8',
          100: '#f3f3f0',
          200: '#e6e5e1',
          300: '#d5d3cd',
          400: '#a9a69e',
          500: '#7c7972',
          600: '#5e5b55',
          700: '#474540',
          800: '#2d2b28',
          900: '#1a1917',
          950: '#0d0d0c',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        arabic: ['Amiri', 'serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;
```

### CSS Variables (Light & Dark Mode)

```css
/* resources/css/app.css */
@layer base {
  :root {
    /* Surface */
    --color-bg:             #fafaf8;
    --color-surface:        #ffffff;
    --color-surface-hover:  #f3f3f0;
    --color-border:         #e6e5e1;
    --color-border-light:   #f3f3f0;

    /* Text */
    --color-text:           #1a1917;
    --color-text-secondary: #474540;
    --color-text-muted:     #7c7972;
    --color-text-inverse:   #fafaf8;

    /* Brand */
    --color-primary:        #22a366;
    --color-primary-hover:  #148351;
    --color-secondary:      #2ab3ae;
    --color-accent:         #14b89c;
    --color-marble:         #fdf9f3;

    /* Sidebar — gelap Haramain malam hari */
    --color-sidebar-bg:     #0e442f;
    --color-sidebar-hover:  #116943;
    --color-sidebar-text:   #d5f5e3;
    --color-sidebar-muted:  #79dba7;
    --color-sidebar-active: #2ab3ae;
    --color-sidebar-border: #116943;

    /* Cards */
    --color-card-bg:        #ffffff;
    --color-card-border:    #e6e5e1;
  }

  .dark {
    --color-bg:             #1a1917;
    --color-surface:        #2d2b28;
    --color-surface-hover:  #474540;
    --color-border:         #474540;
    --color-border-light:   #2d2b28;

    --color-text:           #f3f3f0;
    --color-text-secondary: #d5d3cd;
    --color-text-muted:     #a9a69e;
    --color-text-inverse:   #1a1917;

    --color-primary:        #42c481;
    --color-primary-hover:  #79dba7;
    --color-secondary:      #4bcdc8;
    --color-accent:         #2dd4b3;
    --color-marble:         #2d2b28;

    --color-sidebar-bg:     #06261a;
    --color-sidebar-hover:  #0e442f;
    --color-sidebar-text:   #aeebc9;
    --color-sidebar-muted:  #42c481;
    --color-sidebar-active: #4bcdc8;
    --color-sidebar-border: #0e442f;

    --color-card-bg:        #2d2b28;
    --color-card-border:    #474540;
  }
}
```

### Design Token Usage Guide

```
Kapan pakai warna apa:
─────────────────────────────────────────────────────────
PRIMARY (#22a366 Haramain Emerald)
  → Button utama, link aktif, progress bar, badge status aktif
  → Sidebar background (dark variant), header highlight
  → Icon utama, stat cards positive

SECONDARY (#2ab3ae Madinah Teal)
  → Button secondary, tab aktif, sidebar active item
  → Chart secondary line, badge info
  → Hover state yang butuh contrast dari primary

ACCENT (#14b89c Raudhah Jade)
  → Badge sukses, notifikasi positif, toggle aktif
  → Highlight special (featured paket, promo)
  → Tooltip, small interactive element

MARBLE (#fdf9f3 Marble Cream)
  → Background halaman login, hero section
  → Card highlight / featured content
  → Subtle separator, table header alt

NEUTRAL (Sandstone)
  → Body text, borders, disabled states
  → Table rows, form inputs, dividers
  → Secondary text, placeholders
─────────────────────────────────────────────────────────
```

---

## 3. Timezone & Locale Configuration

### Backend — Laravel

```php
// config/app.php

return [
    'timezone' => 'Asia/Jakarta',
    'locale' => 'id',
    'fallback_locale' => 'en',
    'faker_locale' => 'id_ID',

    // ...
];
```

### Carbon Locale

```php
// app/Providers/AppServiceProvider.php

use Carbon\Carbon;

public function boot(): void
{
    Carbon::setLocale('id');
    setlocale(LC_TIME, 'id_ID.UTF-8', 'id_ID', 'Indonesian');

    // Pastikan semua date formatting konsisten WIB
    date_default_timezone_set('Asia/Jakarta');
}
```

### Frontend — Timezone Handling

```typescript
// resources/js/lib/timezone.ts

export const APP_TIMEZONE = 'Asia/Jakarta';
export const APP_LOCALE = 'id-ID';

/**
 * Format tanggal ke WIB (Asia/Jakarta)
 */
export function formatDate(
  date: string | Date,
  options?: Intl.DateTimeFormatOptions
): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString(APP_LOCALE, {
    timeZone: APP_TIMEZONE,
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    ...options,
  });
}

/**
 * Format tanggal + waktu ke WIB
 */
export function formatDateTime(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleString(APP_LOCALE, {
    timeZone: APP_TIMEZONE,
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }) + ' WIB';
}

/**
 * Format tanggal pendek: "15 Apr 2026"
 */
export function formatDateShort(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString(APP_LOCALE, {
    timeZone: APP_TIMEZONE,
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

/**
 * Format relatif: "3 hari lalu", "5 menit lalu"
 */
export function formatRelative(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'baru saja';
  if (diffMins < 60) return `${diffMins} menit lalu`;
  if (diffHours < 24) return `${diffHours} jam lalu`;
  if (diffDays < 7) return `${diffDays} hari lalu`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} minggu lalu`;
  return formatDateShort(d);
}
```

### Inertia Shared Data — Timezone

```php
// app/Http/Middleware/HandleInertiaRequests.php

public function share(Request $request): array
{
    return [
        ...parent::share($request),
        'auth' => [
            'user' => $request->user() ? [
                'id' => $request->user()->id,
                'slug' => $request->user()->slug,
                'name' => $request->user()->name,
                'email' => $request->user()->email,
                'role' => $request->user()->role,
                'avatar' => $request->user()->avatar,
            ] : null,
        ],
        'app' => [
            'name' => config('app.name'),
            'timezone' => config('app.timezone'), // 'Asia/Jakarta'
            'locale' => config('app.locale'),      // 'id'
            'currency' => 'IDR',
        ],
        'flash' => [
            'success' => fn () => $request->session()->get('success'),
            'error' => fn () => $request->session()->get('error'),
        ],
    ];
}
```

---

## 4. Currency & Formatting Helpers

### Semua Harga dalam IDR Rupiah

```typescript
// resources/js/lib/currency.ts

export const CURRENCY_CODE = 'IDR';
export const CURRENCY_LOCALE = 'id-ID';

/**
 * Format angka ke Rupiah penuh: Rp 25.000.000
 */
export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat(CURRENCY_LOCALE, {
    style: 'currency',
    currency: CURRENCY_CODE,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format Rupiah compact: Rp 25jt, Rp 1,2M
 */
export function formatRupiahCompact(amount: number): string {
  if (amount >= 1_000_000_000) {
    return `Rp ${(amount / 1_000_000_000).toFixed(1).replace('.0', '')}M`;
  }
  if (amount >= 1_000_000) {
    return `Rp ${(amount / 1_000_000).toFixed(1).replace('.0', '')}jt`;
  }
  if (amount >= 1_000) {
    return `Rp ${(amount / 1_000).toFixed(0)}rb`;
  }
  return `Rp ${amount}`;
}

/**
 * Format angka biasa (tanpa currency): 25.000.000
 */
export function formatNumber(num: number): string {
  return new Intl.NumberFormat(CURRENCY_LOCALE).format(num);
}

/**
 * Parse string Rupiah kembali ke number
 * "25.000.000" → 25000000
 */
export function parseRupiah(value: string): number {
  return Number(value.replace(/[^0-9,-]/g, '').replace(',', '.')) || 0;
}
```

### React Component — Currency Input

```tsx
// resources/js/Components/UI/CurrencyInput.tsx

import { useState, useCallback } from 'react';
import { formatNumber, parseRupiah } from '@/lib/currency';
import { cn } from '@/lib/utils';

interface CurrencyInputProps {
  value: number;
  onChange: (value: number) => void;
  label?: string;
  error?: string;
  className?: string;
  placeholder?: string;
  disabled?: boolean;
}

export function CurrencyInput({
  value,
  onChange,
  label,
  error,
  className,
  placeholder = '0',
  disabled = false,
}: CurrencyInputProps) {
  const [displayValue, setDisplayValue] = useState(value ? formatNumber(value) : '');

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^0-9]/g, '');
    const num = parseInt(raw) || 0;
    setDisplayValue(num > 0 ? formatNumber(num) : '');
    onChange(num);
  }, [onChange]);

  return (
    <div className={className}>
      {label && (
        <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-medium
          text-[var(--color-text-muted)]">
          Rp
        </span>
        <input
          type="text"
          inputMode="numeric"
          value={displayValue}
          onChange={handleChange}
          disabled={disabled}
          placeholder={placeholder}
          className={cn(
            'w-full pl-10 pr-4 py-2.5 border rounded-xl text-right font-mono',
            'focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 transition',
            error
              ? 'border-red-300 focus:ring-red-500/30 focus:border-red-500'
              : 'border-[var(--color-border)]',
            disabled && 'bg-neutral-50 cursor-not-allowed opacity-60',
          )}
        />
      </div>
      {error && <p className="text-sm text-red-500 mt-1">{error}</p>}
    </div>
  );
}
```

### Backend — Currency Formatting (Blade & PDF exports)

```php
// app/Helpers/currency.php (autoloaded via composer.json)

if (!function_exists('format_rupiah')) {
    /**
     * Format angka ke Rupiah: Rp 25.000.000
     */
    function format_rupiah(int|float $amount, bool $withPrefix = true): string
    {
        $formatted = number_format($amount, 0, ',', '.');
        return $withPrefix ? "Rp {$formatted}" : $formatted;
    }
}

if (!function_exists('format_rupiah_compact')) {
    /**
     * Format Rupiah compact: 25jt, 1,2M
     */
    function format_rupiah_compact(int|float $amount): string
    {
        if ($amount >= 1_000_000_000) {
            return 'Rp ' . rtrim(rtrim(number_format($amount / 1_000_000_000, 1, ',', '.'), '0'), ',') . 'M';
        }
        if ($amount >= 1_000_000) {
            return 'Rp ' . rtrim(rtrim(number_format($amount / 1_000_000, 1, ',', '.'), '0'), ',') . 'jt';
        }
        return format_rupiah($amount);
    }
}
```

```json
// composer.json (autoload helper)
{
    "autoload": {
        "files": [
            "app/Helpers/currency.php"
        ]
    }
}
```

### Semua Kolom Harga di Database → `decimal(15,2)` IDR

| Tabel | Kolom | Contoh Nilai | Display |
|-------|-------|-------------|---------|
| paket | harga_double | 25000000.00 | Rp 25.000.000 |
| paket | harga_triple | 23500000.00 | Rp 23.500.000 |
| paket | harga_quad | 22000000.00 | Rp 22.000.000 |
| paket | harga_single | 35000000.00 | Rp 35.000.000 |
| pembayaran | jumlah | 10000000.00 | Rp 10.000.000 |
| pendaftaran | total_bayar | 25000000.00 | Rp 25.000.000 |
| pendaftaran | diskon | 500000.00 | Rp 500.000 |
| perlengkapan | harga | 150000.00 | Rp 150.000 |
| layanan_tambahan | harga | 3500000.00 | Rp 3.500.000 |

---

## 5. Database Schema

### Konvensi Umum

- **Primary Key**: ULID (`char(26)`) di semua tabel
- **Slug**: Kolom `slug` (unique, indexed) di tabel yang perlu ditampilkan di URL browser
- **Timestamps**: `created_at`, `updated_at` di semua tabel (timezone: `Asia/Jakarta`)
- **Soft Deletes**: `deleted_at` di tabel utama
- **Foreign Key**: `{table}_id` menggunakan ULID (`char(26)`)
- **Semua harga**: `decimal(15,2)` dalam satuan IDR Rupiah

### Migration Helper

```php
// Pada setiap migration:
$table->char('id', 26)->primary(); // ULID
$table->string('slug')->unique();
$table->timestamps();  // Asia/Jakarta
$table->softDeletes();
```

---

### 5.1 Tabel `users` (Admin / Operator)

```php
Schema::create('users', function (Blueprint $table) {
    $table->char('id', 26)->primary();
    $table->string('slug')->unique();
    $table->string('name');
    $table->string('email')->unique();
    $table->string('password');
    $table->string('phone', 20)->nullable();
    $table->string('avatar')->nullable();
    $table->enum('role', ['superadmin', 'admin', 'operator', 'finance'])->default('operator');
    $table->boolean('is_active')->default(true);
    $table->timestamp('last_login_at')->nullable();
    $table->rememberToken();
    $table->timestamps();
    $table->softDeletes();
});
```

---

### 5.2 Tabel `jamaah` (Data Jamaah)

```php
Schema::create('jamaah', function (Blueprint $table) {
    $table->char('id', 26)->primary();
    $table->string('slug')->unique();
    $table->string('kode_jamaah', 20)->unique(); // auto: JMH-240001

    // Identitas
    $table->string('nama_lengkap');
    $table->string('nama_paspor')->nullable();
    $table->string('nik', 16)->nullable();
    $table->enum('jenis_kelamin', ['L', 'P']);
    $table->string('tempat_lahir')->nullable();
    $table->date('tanggal_lahir');
    $table->string('golongan_darah', 3)->nullable();

    // Kontak
    $table->string('telepon', 20)->nullable();
    $table->string('whatsapp', 20)->nullable();
    $table->string('email')->nullable();

    // Alamat
    $table->text('alamat')->nullable();
    $table->string('kelurahan')->nullable();
    $table->string('kecamatan')->nullable();
    $table->string('kabupaten')->nullable();
    $table->string('provinsi')->nullable();
    $table->string('kode_pos', 10)->nullable();

    // Paspor
    $table->string('nomor_paspor', 20)->nullable();
    $table->date('paspor_berlaku_sampai')->nullable();
    $table->string('paspor_tempat_terbit')->nullable();
    $table->string('foto_paspor')->nullable();

    // Dokumen
    $table->string('foto_ktp')->nullable();
    $table->string('foto_kk')->nullable();
    $table->string('foto_buku_nikah')->nullable();
    $table->string('foto_akte_lahir')->nullable();
    $table->string('pas_foto')->nullable();
    $table->string('foto_vaksin')->nullable();

    // Kesehatan
    $table->text('riwayat_penyakit')->nullable();
    $table->text('alergi')->nullable();
    $table->string('ukuran_baju', 5)->nullable();
    $table->string('ukuran_sepatu', 5)->nullable();

    // Mahram
    $table->char('mahram_id', 26)->nullable();
    $table->string('hubungan_mahram')->nullable();

    // Status
    $table->enum('status', [
        'calon', 'terdaftar', 'proses_dokumen',
        'siap_berangkat', 'berangkat', 'selesai', 'batal',
    ])->default('calon');

    $table->text('catatan')->nullable();
    $table->char('created_by', 26)->nullable();

    $table->timestamps();
    $table->softDeletes();

    $table->foreign('mahram_id')->references('id')->on('jamaah')->nullOnDelete();
    $table->foreign('created_by')->references('id')->on('users')->nullOnDelete();
});
```

---

### 5.3 Tabel `paket` (Paket Tour Umroh/Haji) — EXPANDED

```php
Schema::create('paket', function (Blueprint $table) {
    $table->char('id', 26)->primary();
    $table->string('slug')->unique();
    $table->string('kode_paket', 20)->unique(); // PKT-UMR-001

    // Jenis & Info Dasar
    $table->enum('jenis', ['umroh', 'haji_reguler', 'haji_plus', 'haji_furoda']);
    $table->enum('kategori', ['ekonomi', 'standard', 'premium', 'vip', 'vvip'])->default('standard');
    $table->string('nama_paket');
    $table->text('deskripsi')->nullable();
    $table->text('deskripsi_singkat')->nullable(); // 1-2 kalimat untuk card
    $table->integer('durasi_hari');

    // === HARGA (IDR Rupiah) ===
    $table->decimal('harga_double', 15, 2);   // Rp 25.000.000
    $table->decimal('harga_triple', 15, 2);   // Rp 23.500.000
    $table->decimal('harga_quad', 15, 2);     // Rp 22.000.000
    $table->decimal('harga_single', 15, 2)->nullable(); // Rp 35.000.000
    $table->decimal('dp_minimum', 15, 2)->default(5000000); // Rp 5.000.000 DP min
    $table->decimal('harga_anak', 15, 2)->nullable(); // infant/anak
    $table->boolean('harga_termasuk_handling')->default(true);

    // === HOTEL INFO (relasi ke tabel hotel) ===
    $table->char('hotel_mekkah_id', 26)->nullable();
    $table->char('hotel_madinah_id', 26)->nullable();

    // === MASKAPAI & PENERBANGAN ===
    $table->string('maskapai')->nullable();
    $table->string('rute_penerbangan')->nullable(); // "CGK-JED-CGK" / "CGK-MED-JED-CGK"
    $table->enum('kelas_penerbangan', ['economy', 'premium_economy', 'business'])->default('economy');

    // === KUOTA ===
    $table->integer('kuota_total')->default(45);
    $table->integer('kuota_terisi')->default(0);

    // === MEDIA (gambar paket) ===
    $table->string('thumbnail')->nullable(); // gambar utama paket
    $table->json('galeri')->nullable();       // ["img1.jpg", "img2.jpg", ...]

    // === FASILITAS & DETAIL ===
    $table->json('fasilitas')->nullable();
    // Contoh:
    // [
    //   {"icon": "plane", "label": "Tiket Pesawat PP"},
    //   {"icon": "hotel", "label": "Hotel Bintang 5"},
    //   {"icon": "utensils", "label": "Makan 3x Sehari (Menu Indonesia)"},
    //   {"icon": "bus", "label": "Transportasi AC"},
    //   {"icon": "book", "label": "Bimbingan Manasik"},
    //   {"icon": "shirt", "label": "Kain Ihram/Mukena"},
    //   {"icon": "id-card", "label": "Visa Umroh"},
    //   {"icon": "heart-pulse", "label": "Asuransi Perjalanan"},
    //   {"icon": "droplets", "label": "Air Zamzam 5 Liter"},
    //   {"icon": "luggage", "label": "Koper & Tas Jinjing"},
    // ]

    $table->json('tidak_termasuk')->nullable();
    // ["Handling Bagasi", "Laundry", "Pengeluaran Pribadi", "Tips Guide"]

    $table->json('itinerary')->nullable();
    // [
    //   {"hari": 1, "judul": "Jakarta → Madinah", "detail": "Berkumpul di Bandara Soekarno-Hatta..."},
    //   {"hari": 2, "judul": "Madinah", "detail": "Ziarah Masjid Nabawi, Raudhah..."},
    //   ...
    // ]

    // === SYARAT & KETENTUAN ===
    $table->json('syarat_ketentuan')->nullable();
    // [
    //   "Paspor berlaku minimal 7 bulan",
    //   "Vaksin Meningitis",
    //   "DP minimal Rp 5.000.000",
    //   "Pelunasan H-30 sebelum keberangkatan",
    // ]

    // === PROMO & DISKON ===
    $table->decimal('harga_coret', 15, 2)->nullable(); // harga sebelum diskon (dicoret)
    $table->string('label_promo')->nullable(); // "Early Bird", "Promo Ramadhan"
    $table->date('promo_berlaku_sampai')->nullable();

    // === FLAGS ===
    $table->boolean('is_active')->default(true);
    $table->boolean('is_featured')->default(false);
    $table->integer('urutan')->default(0); // untuk sorting manual

    $table->timestamps();
    $table->softDeletes();

    $table->foreign('hotel_mekkah_id')->references('id')->on('hotel')->nullOnDelete();
    $table->foreign('hotel_madinah_id')->references('id')->on('hotel')->nullOnDelete();
});
```

---

### 5.4 Tabel `paket_layanan` (Layanan Termasuk dalam Paket)

```php
Schema::create('paket_layanan', function (Blueprint $table) {
    $table->char('id', 26)->primary();

    $table->char('paket_id', 26);
    $table->char('layanan_id', 26);
    $table->boolean('included')->default(true); // termasuk gratis atau bayar tambahan
    $table->decimal('harga_tambahan', 15, 2)->default(0); // Rp 0 jika included
    $table->text('catatan')->nullable();

    $table->timestamps();

    $table->unique(['paket_id', 'layanan_id']);
    $table->foreign('paket_id')->references('id')->on('paket')->cascadeOnDelete();
    $table->foreign('layanan_id')->references('id')->on('layanan')->cascadeOnDelete();
});
```

---

### 5.5 Tabel `layanan` (Master Layanan Tambahan)

```php
Schema::create('layanan', function (Blueprint $table) {
    $table->char('id', 26)->primary();
    $table->string('slug')->unique();

    $table->string('nama');
    $table->text('deskripsi')->nullable();
    $table->string('ikon')->nullable(); // lucide icon name
    $table->string('thumbnail')->nullable(); // foto layanan
    $table->enum('kategori', [
        'transportasi',   // bus, mobil pribadi
        'makan',          // catering, menu khusus
        'ziarah',         // city tour, ziarah tambahan
        'kesehatan',      // asuransi, cek kesehatan
        'komunikasi',     // SIM card, wifi
        'foto_video',     // dokumentasi perjalanan
        'laundry',        // layanan laundry
        'handling',       // handling bagasi, porter
        'upgrade',        // upgrade kamar, seat
        'lainnya',
    ]);
    $table->decimal('harga_default', 15, 2)->default(0); // Rp harga default
    $table->string('satuan')->default('per orang'); // "per orang", "per grup", "per hari"
    $table->boolean('is_active')->default(true);

    $table->timestamps();
    $table->softDeletes();
});
```

---

### 5.6 Tabel `keberangkatan` (Jadwal Keberangkatan / Grup)

```php
Schema::create('keberangkatan', function (Blueprint $table) {
    $table->char('id', 26)->primary();
    $table->string('slug')->unique();
    $table->string('kode_keberangkatan', 20)->unique(); // KBR-240315-A

    $table->char('paket_id', 26);
    $table->string('nama_grup')->nullable();
    $table->date('tanggal_berangkat');
    $table->date('tanggal_pulang');
    $table->integer('kuota')->default(45);
    $table->integer('terisi')->default(0);

    $table->enum('status', [
        'draft', 'open', 'closed', 'departed', 'completed', 'cancelled',
    ])->default('draft');

    // Pembimbing
    $table->char('pembimbing_id', 26)->nullable();
    $table->char('muthawwif_id', 26)->nullable();
    $table->char('handling_id', 26)->nullable();

    $table->text('catatan')->nullable();
    $table->timestamps();
    $table->softDeletes();

    $table->foreign('paket_id')->references('id')->on('paket');
});
```

---

### 5.7 Tabel `pendaftaran` (Booking / Registrasi)

```php
Schema::create('pendaftaran', function (Blueprint $table) {
    $table->char('id', 26)->primary();
    $table->string('slug')->unique();
    $table->string('nomor_pendaftaran', 25)->unique(); // REG-2024-00001

    $table->char('jamaah_id', 26);
    $table->char('paket_id', 26);
    $table->char('keberangkatan_id', 26)->nullable();
    $table->enum('tipe_kamar', ['double', 'triple', 'quad', 'single'])->default('quad');

    // Harga (IDR)
    $table->decimal('harga_paket', 15, 2);       // harga dari paket sesuai tipe kamar
    $table->decimal('harga_layanan', 15, 2)->default(0); // total layanan tambahan
    $table->decimal('diskon', 15, 2)->default(0);
    $table->decimal('total_bayar', 15, 2);       // harga_paket + harga_layanan - diskon
    $table->decimal('total_terbayar', 15, 2)->default(0); // running total pembayaran verified
    $table->decimal('sisa_tagihan', 15, 2)->default(0);   // total_bayar - total_terbayar

    $table->enum('status', [
        'pending', 'confirmed', 'lunas', 'proses_dokumen',
        'siap_berangkat', 'berangkat', 'selesai', 'batal', 'refund',
    ])->default('pending');

    $table->string('referral_code')->nullable();
    $table->char('agen_id', 26)->nullable();
    $table->text('catatan')->nullable();
    $table->char('created_by', 26)->nullable();

    $table->timestamps();
    $table->softDeletes();

    $table->foreign('jamaah_id')->references('id')->on('jamaah');
    $table->foreign('paket_id')->references('id')->on('paket');
    $table->foreign('keberangkatan_id')->references('id')->on('keberangkatan')->nullOnDelete();
});
```

---

### 5.8 Tabel `pendaftaran_layanan` (Layanan Tambahan per Pendaftaran)

```php
Schema::create('pendaftaran_layanan', function (Blueprint $table) {
    $table->char('id', 26)->primary();

    $table->char('pendaftaran_id', 26);
    $table->char('layanan_id', 26);
    $table->integer('qty')->default(1);
    $table->decimal('harga_satuan', 15, 2); // Rp saat booking
    $table->decimal('subtotal', 15, 2);     // harga_satuan × qty

    $table->timestamps();

    $table->foreign('pendaftaran_id')->references('id')->on('pendaftaran')->cascadeOnDelete();
    $table->foreign('layanan_id')->references('id')->on('layanan');
});
```

---

### 5.9 Tabel `pembayaran` (Pencatatan Pembayaran — Manual via WhatsApp)

> **Catatan**: Tabel ini untuk **pencatatan manual** oleh admin. Jamaah melakukan transfer lalu konfirmasi via WhatsApp, kemudian admin mencatat pembayaran di sistem dan memverifikasi.

```php
Schema::create('pembayaran', function (Blueprint $table) {
    $table->char('id', 26)->primary();
    $table->string('slug')->unique();
    $table->string('kode_pembayaran', 25)->unique(); // PAY-2024-00001

    $table->char('pendaftaran_id', 26);
    $table->decimal('jumlah', 15, 2); // IDR Rupiah

    $table->enum('tipe', ['dp', 'cicilan', 'pelunasan', 'tambahan', 'refund']);
    $table->enum('metode', [
        'transfer_bank', 'cash', 'qris', 'lainnya',
    ]); // Tanpa virtual_account & kartu_kredit — semua manual via WA

    $table->string('bank_tujuan')->nullable();
    $table->string('nomor_rekening')->nullable();
    $table->string('atas_nama_pengirim')->nullable();
    $table->string('bukti_bayar')->nullable();
    $table->date('tanggal_bayar');
    $table->text('keterangan')->nullable();

    $table->enum('status', ['pending', 'verified', 'rejected', 'cancelled'])->default('pending');

    $table->char('verified_by', 26)->nullable();
    $table->timestamp('verified_at')->nullable();
    $table->text('alasan_reject')->nullable();

    $table->timestamps();
    $table->softDeletes();

    $table->foreign('pendaftaran_id')->references('id')->on('pendaftaran');
    $table->foreign('verified_by')->references('id')->on('users')->nullOnDelete();
});
```

---

### 5.10 Tabel `dokumen_jamaah`, `pembimbing`, `penerbangan` — Sama seperti v1

*(Tidak berubah, refer ke v1 sections 3.7, 3.8, 3.9)*

---

### 5.11 Tabel `hotel` — EXPANDED

```php
Schema::create('hotel', function (Blueprint $table) {
    $table->char('id', 26)->primary();
    $table->string('slug')->unique();

    $table->string('nama_hotel');
    $table->enum('kota', ['mekkah', 'madinah']);
    $table->tinyInteger('bintang')->default(3); // 1-5
    $table->text('alamat')->nullable();
    $table->string('jarak_ke_masjid')->nullable(); // "200m" / "500m"
    $table->integer('jarak_meter')->nullable();     // numeric untuk sorting: 200
    $table->decimal('latitude', 10, 7)->nullable();
    $table->decimal('longitude', 10, 7)->nullable();
    $table->string('telepon')->nullable();
    $table->string('website')->nullable();

    // === MEDIA ===
    $table->string('thumbnail')->nullable();       // foto utama
    $table->json('galeri')->nullable();             // ["lobby.jpg", "kamar.jpg", ...]
    $table->string('foto_kamar')->nullable();       // foto kamar contoh
    $table->string('foto_lobby')->nullable();
    $table->string('foto_view_masjid')->nullable(); // view ke masjid dari hotel

    // === DETAIL KAMAR ===
    $table->json('tipe_kamar_tersedia')->nullable();
    // [
    //   {"tipe": "double", "kapasitas": 2, "luas_m2": 25, "deskripsi": "..."},
    //   {"tipe": "triple", "kapasitas": 3, "luas_m2": 30, "deskripsi": "..."},
    //   {"tipe": "quad", "kapasitas": 4, "luas_m2": 35, "deskripsi": "..."},
    // ]

    // === FASILITAS HOTEL ===
    $table->json('fasilitas')->nullable();
    // [
    //   {"icon": "wifi", "label": "WiFi Gratis"},
    //   {"icon": "utensils", "label": "Restoran Indonesia"},
    //   {"icon": "wind", "label": "AC"},
    //   {"icon": "bath", "label": "Kamar Mandi Dalam"},
    //   {"icon": "tv", "label": "TV Satelit"},
    //   {"icon": "coffee", "label": "Pantry"},
    //   {"icon": "car", "label": "Shuttle ke Masjid"},
    //   {"icon": "concierge-bell", "label": "Resepsionis 24 Jam"},
    // ]

    // === HARGA REFERENSI (IDR per malam per kamar) ===
    $table->decimal('harga_per_malam_double', 15, 2)->nullable();
    $table->decimal('harga_per_malam_triple', 15, 2)->nullable();
    $table->decimal('harga_per_malam_quad', 15, 2)->nullable();

    // === RATING & REVIEW ===
    $table->decimal('rating', 3, 1)->nullable(); // 4.5
    $table->integer('jumlah_review')->default(0);

    $table->text('catatan')->nullable();
    $table->text('deskripsi')->nullable(); // deskripsi lengkap hotel
    $table->boolean('is_active')->default(true);
    $table->integer('urutan')->default(0); // sorting

    $table->timestamps();
    $table->softDeletes();
});
```

### 5.12 Tabel `hotel_booking` (Pivot Keberangkatan ↔ Hotel)

```php
Schema::create('hotel_booking', function (Blueprint $table) {
    $table->char('id', 26)->primary();
    $table->string('slug')->unique();

    $table->char('keberangkatan_id', 26);
    $table->char('hotel_id', 26);
    $table->date('check_in');
    $table->date('check_out');
    $table->integer('jumlah_malam')->storedAs('DATEDIFF(check_out, check_in)');
    $table->integer('jumlah_kamar')->default(0);
    $table->string('tipe_kamar')->nullable();
    $table->string('nomor_booking_hotel')->nullable();
    $table->decimal('total_biaya', 15, 2)->nullable(); // IDR total biaya hotel
    $table->text('catatan')->nullable();

    $table->timestamps();

    $table->foreign('keberangkatan_id')->references('id')->on('keberangkatan');
    $table->foreign('hotel_id')->references('id')->on('hotel');
});
```

---

### 5.13-5.18 Tabel Lainnya — Sama seperti v1

Tabel `manasik`, `manasik_absensi`, `perlengkapan`, `perlengkapan_jamaah`, `agen`, `activity_logs`, `settings` tidak berubah dari v1.

---

## 6. Authentication System

*(Tidak berubah dari v1 — Login only, custom math CAPTCHA, no register, rate limiting. Semua timestamps menggunakan timezone Asia/Jakarta.)*

### Tambahan: Login Page Background

```tsx
// Ganti gradient di login page ke tema Haramain
<div className="min-h-screen flex items-center justify-center
  bg-gradient-to-br from-primary-900 via-primary-950 to-secondary-950">

  {/* Subtle islamic geometric pattern */}
  <div className="absolute inset-0 opacity-[0.04]"
    style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
    }}
  />

  {/* Card with marble warm background */}
  <div className="relative w-full max-w-md mx-4">
    <div className="bg-[var(--color-marble)] backdrop-blur rounded-2xl shadow-2xl p-8 border border-marble-200">
      {/* Logo */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16
          bg-primary-100 rounded-2xl mb-4">
          {/* Ka'bah icon or company logo */}
        </div>
        <h1 className="text-2xl font-bold text-neutral-900">
          Sistem Manajemen Umroh & Haji
        </h1>
        <p className="text-neutral-500 mt-1 text-sm">
          Masuk ke dashboard admin
        </p>
      </div>
      {/* ... form fields ... */}
    </div>
  </div>
</div>
```

---

## 7. Sidebar & Navigation

*(Sidebar structure sama seperti v1, dengan update warna ke Haramain Emerald theme)*

### Update Warna Sidebar

```tsx
// Sidebar background: primary-950 → #06261a (malam Mekkah)
// Active item: secondary-500 → #2ab3ae (teal Madinah)
// Hover: primary-900 → #0e442f
// Text: primary-100 → #d5f5e3
// Muted text: primary-300 → #79dba7

// Pada SidebarItem aktif:
active
  ? 'bg-secondary-500/15 text-secondary-400 font-medium border-r-2 border-secondary-400'
  : 'text-primary-200/70'
```

### Menu Configuration — Ditambah Layanan & Hotel

```typescript
// resources/js/config/menu.ts — additions

// Dalam menuGroup 'master-data':
{
  label: 'Hotel',
  icon: Building2,
  children: [
    { label: 'Hotel Mekkah', routeName: 'hotel.mekkah' },
    { label: 'Hotel Madinah', routeName: 'hotel.madinah' },
  ],
},
{
  label: 'Layanan',
  icon: Sparkles,  // atau ConciergeBell
  routeName: 'layanan.index',
},
```

---

## 8. Dashboard Executive Summary

*(Tidak berubah dari v1 — StatsCards, RevenueChart, JamaahStatusChart, dll)*

### Semua Currency di Dashboard → `formatRupiah()`

```tsx
// Pada StatsCards: ganti formatCurrency → formatRupiah
import { formatRupiah, formatRupiahCompact } from '@/lib/currency';

// Stat card "Pendapatan Tahun Ini"
<p className="text-2xl font-bold text-[var(--color-text)]">
  {stat.format === 'currency'
    ? formatRupiah(stat.value)  // Rp 1.250.000.000
    : stat.value.toLocaleString('id-ID')}
</p>
```

```tsx
// Pada RevenueChart: Y-axis formatter
<YAxis
  tickFormatter={(v: number) => formatRupiahCompact(v)} // Rp 250jt
  tick={{ fontSize: 12, fill: '#7c7972' }}
/>

// Tooltip
<Tooltip
  formatter={(value: number) => [formatRupiah(value), 'Pendapatan']}
/>
```

```tsx
// Pada PembayaranPendingTable
<td className="py-3 text-right font-medium text-[var(--color-text)]">
  {formatRupiah(item.jumlah)}
</td>
```

---

## 9. Module: Jamaah Management

*(Tidak berubah dari v1)*

---

## 10. Module: Paket Umroh & Haji (Tour Package) — COMPREHENSIVE

### 10.1 Fitur Lengkap

- CRUD paket perjalanan dengan multi-kategori (ekonomi → VVIP)
- Upload thumbnail & galeri foto paket (multiple images)
- Detail hotel Mekkah & Madinah dengan foto, bintang, jarak ke masjid
- Manage fasilitas dengan ikon (JSON array)
- Manage itinerary hari per hari
- Layanan termasuk & layanan tambahan (add-on berbayar)
- Harga per tipe kamar (double/triple/quad/single) dalam IDR Rupiah
- Harga coret & label promo
- Syarat & ketentuan
- Toggle featured / active
- Duplikasi paket

### 10.2 Model

```php
// app/Models/Paket.php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Concerns\HasUlids;
use Spatie\Sluggable\HasSlug;
use Spatie\Sluggable\SlugOptions;

class Paket extends Model
{
    use HasUlids, HasSlug, SoftDeletes;

    protected $table = 'paket';
    protected $guarded = ['id'];

    protected $casts = [
        'harga_double'        => 'decimal:2',
        'harga_triple'        => 'decimal:2',
        'harga_quad'          => 'decimal:2',
        'harga_single'        => 'decimal:2',
        'harga_anak'          => 'decimal:2',
        'dp_minimum'          => 'decimal:2',
        'harga_coret'         => 'decimal:2',
        'harga_termasuk_handling' => 'boolean',
        'fasilitas'           => 'array',
        'tidak_termasuk'      => 'array',
        'itinerary'           => 'array',
        'syarat_ketentuan'    => 'array',
        'galeri'              => 'array',
        'is_active'           => 'boolean',
        'is_featured'         => 'boolean',
        'promo_berlaku_sampai'=> 'date',
    ];

    public function getSlugOptions(): SlugOptions
    {
        return SlugOptions::create()
            ->generateSlugsFrom(['jenis', 'nama_paket'])
            ->saveSlugsTo('slug');
    }

    public function getRouteKeyName(): string
    {
        return 'slug';
    }

    // === Relationships ===

    public function hotelMekkah()
    {
        return $this->belongsTo(Hotel::class, 'hotel_mekkah_id');
    }

    public function hotelMadinah()
    {
        return $this->belongsTo(Hotel::class, 'hotel_madinah_id');
    }

    public function keberangkatan()
    {
        return $this->hasMany(Keberangkatan::class);
    }

    public function pendaftaran()
    {
        return $this->hasMany(Pendaftaran::class);
    }

    public function layanan()
    {
        return $this->belongsToMany(Layanan::class, 'paket_layanan')
            ->withPivot(['included', 'harga_tambahan', 'catatan'])
            ->withTimestamps();
    }

    public function layananIncluded()
    {
        return $this->layanan()->wherePivot('included', true);
    }

    public function layananTambahan()
    {
        return $this->layanan()->wherePivot('included', false);
    }

    // === Accessors ===

    /**
     * Harga terendah (quad biasanya paling murah)
     */
    public function getHargaMulaiAttribute(): float
    {
        return min(
            (float) $this->harga_quad,
            (float) $this->harga_triple,
            (float) $this->harga_double,
        );
    }

    /**
     * Apakah sedang promo?
     */
    public function getIsPromoAttribute(): bool
    {
        return $this->harga_coret
            && $this->promo_berlaku_sampai
            && $this->promo_berlaku_sampai->isFuture();
    }

    /**
     * Sisa kuota
     */
    public function getSisaKuotaAttribute(): int
    {
        return max(0, $this->kuota_total - $this->kuota_terisi);
    }
}
```

### 10.3 Paket Controller — Show (Detail Paket Tour)

```php
// app/Http/Controllers/PaketController.php

public function show(Paket $paket)
{
    $paket->load([
        'hotelMekkah',
        'hotelMadinah',
        'layananIncluded',
        'layananTambahan',
        'keberangkatan' => fn ($q) => $q->where('status', '!=', 'cancelled')
            ->where('tanggal_berangkat', '>=', now())
            ->orderBy('tanggal_berangkat')
            ->with('pembimbing:id,nama,foto'),
    ]);

    return Inertia::render('Paket/Show', [
        'paket' => [
            'id'                => $paket->id,
            'slug'              => $paket->slug,
            'kode_paket'        => $paket->kode_paket,
            'jenis'             => $paket->jenis,
            'kategori'          => $paket->kategori,
            'nama_paket'        => $paket->nama_paket,
            'deskripsi'         => $paket->deskripsi,
            'deskripsi_singkat' => $paket->deskripsi_singkat,
            'durasi_hari'       => $paket->durasi_hari,

            // Harga (IDR)
            'harga_quad'        => (float) $paket->harga_quad,
            'harga_triple'      => (float) $paket->harga_triple,
            'harga_double'      => (float) $paket->harga_double,
            'harga_single'      => (float) $paket->harga_single,
            'harga_anak'        => (float) $paket->harga_anak,
            'dp_minimum'        => (float) $paket->dp_minimum,
            'harga_mulai'       => $paket->harga_mulai,
            'harga_coret'       => (float) $paket->harga_coret,
            'is_promo'          => $paket->is_promo,
            'label_promo'       => $paket->label_promo,

            // Hotel
            'hotel_mekkah'      => $paket->hotelMekkah ? [
                'id'              => $paket->hotelMekkah->id,
                'slug'            => $paket->hotelMekkah->slug,
                'nama'            => $paket->hotelMekkah->nama_hotel,
                'bintang'         => $paket->hotelMekkah->bintang,
                'jarak_ke_masjid' => $paket->hotelMekkah->jarak_ke_masjid,
                'thumbnail'       => $paket->hotelMekkah->thumbnail,
                'rating'          => (float) $paket->hotelMekkah->rating,
                'fasilitas'       => $paket->hotelMekkah->fasilitas,
            ] : null,
            'hotel_madinah'     => $paket->hotelMadinah ? [
                'id'              => $paket->hotelMadinah->id,
                'slug'            => $paket->hotelMadinah->slug,
                'nama'            => $paket->hotelMadinah->nama_hotel,
                'bintang'         => $paket->hotelMadinah->bintang,
                'jarak_ke_masjid' => $paket->hotelMadinah->jarak_ke_masjid,
                'thumbnail'       => $paket->hotelMadinah->thumbnail,
                'rating'          => (float) $paket->hotelMadinah->rating,
                'fasilitas'       => $paket->hotelMadinah->fasilitas,
            ] : null,

            // Maskapai
            'maskapai'           => $paket->maskapai,
            'rute_penerbangan'   => $paket->rute_penerbangan,
            'kelas_penerbangan'  => $paket->kelas_penerbangan,

            // Detail
            'fasilitas'          => $paket->fasilitas,
            'tidak_termasuk'     => $paket->tidak_termasuk,
            'itinerary'          => $paket->itinerary,
            'syarat_ketentuan'   => $paket->syarat_ketentuan,
            'thumbnail'          => $paket->thumbnail,
            'galeri'             => $paket->galeri,

            // Kuota
            'kuota_total'        => $paket->kuota_total,
            'sisa_kuota'         => $paket->sisa_kuota,

            // Layanan
            'layanan_included'   => $paket->layananIncluded->map(fn ($l) => [
                'id'    => $l->id,
                'nama'  => $l->nama,
                'ikon'  => $l->ikon,
            ]),
            'layanan_tambahan'   => $paket->layananTambahan->map(fn ($l) => [
                'id'              => $l->id,
                'nama'            => $l->nama,
                'ikon'            => $l->ikon,
                'harga_tambahan'  => (float) $l->pivot->harga_tambahan,
                'satuan'          => $l->satuan,
            ]),

            // Keberangkatan
            'jadwal_keberangkatan' => $paket->keberangkatan->map(fn ($k) => [
                'id'                => $k->id,
                'slug'              => $k->slug,
                'kode'              => $k->kode_keberangkatan,
                'nama_grup'         => $k->nama_grup,
                'tanggal_berangkat' => $k->tanggal_berangkat->format('d M Y'),
                'tanggal_pulang'    => $k->tanggal_pulang->format('d M Y'),
                'kuota'             => $k->kuota,
                'terisi'            => $k->terisi,
                'status'            => $k->status,
                'pembimbing'        => $k->pembimbing ? [
                    'nama' => $k->pembimbing->nama,
                    'foto' => $k->pembimbing->foto,
                ] : null,
            ]),
        ],
    ]);
}
```

### 10.4 Paket Detail Page (React) — Tour Package View

```tsx
// resources/js/Pages/Paket/Show.tsx

import DashboardLayout from '@/Layouts/DashboardLayout';
import { Head, Link } from '@inertiajs/react';
import { formatRupiah } from '@/lib/currency';
import { formatDateShort } from '@/lib/timezone';
import {
  Star, MapPin, Plane, Calendar, Users, Clock,
  Check, X, ChevronRight, Building2, Sparkles,
  Shield, Tag,
} from 'lucide-react';
import { Badge } from '@/Components/UI/Badge';
import { Button } from '@/Components/UI/Button';
import { cn } from '@/lib/utils';

// ... (full types omitted for brevity)

export default function PaketShow({ paket }: Props) {
  return (
    <DashboardLayout title="Detail Paket">
      <Head title={paket.nama_paket} />

      <div className="max-w-6xl mx-auto space-y-8">

        {/* === HEADER === */}
        <div className="bg-[var(--color-card-bg)] rounded-2xl border border-[var(--color-card-border)]
          overflow-hidden">

          {/* Galeri Foto */}
          <div className="relative h-64 lg:h-80">
            <img
              src={paket.thumbnail || '/images/placeholder-paket.jpg'}
              alt={paket.nama_paket}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

            {/* Badges overlay */}
            <div className="absolute top-4 left-4 flex gap-2">
              <Badge variant="primary" className="bg-white/90 text-primary-700 backdrop-blur">
                {paket.jenis.replace('_', ' ').toUpperCase()}
              </Badge>
              <Badge variant="info" className="bg-white/90 text-secondary-700 backdrop-blur">
                {paket.kategori.toUpperCase()}
              </Badge>
              {paket.is_promo && (
                <Badge variant="danger" className="bg-red-500 text-white animate-pulse">
                  <Tag size={12} /> {paket.label_promo || 'PROMO'}
                </Badge>
              )}
            </div>

            {/* Harga overlay */}
            <div className="absolute bottom-4 right-4 text-right">
              {paket.harga_coret && paket.is_promo && (
                <p className="text-white/70 text-sm line-through">
                  {formatRupiah(paket.harga_coret)}
                </p>
              )}
              <p className="text-white text-sm">Mulai dari</p>
              <p className="text-3xl font-bold text-white">
                {formatRupiah(paket.harga_mulai)}
              </p>
              <p className="text-white/70 text-xs">/orang (quad sharing)</p>
            </div>
          </div>

          {/* Info Bar */}
          <div className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
              <div>
                <p className="text-xs font-mono text-[var(--color-text-muted)]">
                  {paket.kode_paket}
                </p>
                <h1 className="text-2xl font-bold text-[var(--color-text)] mt-1">
                  {paket.nama_paket}
                </h1>
                <p className="text-[var(--color-text-muted)] mt-2 max-w-2xl">
                  {paket.deskripsi_singkat || paket.deskripsi}
                </p>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" size="md">
                  Duplikasi Paket
                </Button>
                <Link href={route('paket.edit', paket.slug)}>
                  <Button variant="primary" size="md">
                    Edit Paket
                  </Button>
                </Link>
              </div>
            </div>

            {/* Quick Info Pills */}
            <div className="flex flex-wrap gap-4 mt-6 text-sm text-[var(--color-text-secondary)]">
              <div className="flex items-center gap-1.5">
                <Clock size={16} className="text-primary-500" />
                <span>{paket.durasi_hari} Hari</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Plane size={16} className="text-primary-500" />
                <span>{paket.maskapai} — {paket.rute_penerbangan}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Users size={16} className="text-primary-500" />
                <span>Sisa {paket.sisa_kuota} dari {paket.kuota_total} seat</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Shield size={16} className="text-primary-500" />
                <span>DP min. {formatRupiah(paket.dp_minimum)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* === HARGA PER TIPE KAMAR === */}
        <div className="bg-[var(--color-card-bg)] rounded-2xl border border-[var(--color-card-border)] p-6">
          <h2 className="text-lg font-semibold text-[var(--color-text)] mb-4">
            Harga Per Tipe Kamar
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Quad', sublabel: '4 orang/kamar', price: paket.harga_quad, popular: true },
              { label: 'Triple', sublabel: '3 orang/kamar', price: paket.harga_triple },
              { label: 'Double', sublabel: '2 orang/kamar', price: paket.harga_double },
              { label: 'Single', sublabel: '1 orang/kamar', price: paket.harga_single },
            ].map((room) => (
              <div
                key={room.label}
                className={cn(
                  'rounded-xl border p-4 text-center transition',
                  room.popular
                    ? 'border-primary-300 bg-primary-50/50 ring-1 ring-primary-200'
                    : 'border-[var(--color-border)]'
                )}
              >
                {room.popular && (
                  <span className="text-[10px] font-bold text-primary-600 uppercase tracking-wide">
                    Paling Populer
                  </span>
                )}
                <p className="text-sm font-semibold text-[var(--color-text)] mt-1">
                  {room.label}
                </p>
                <p className="text-xs text-[var(--color-text-muted)]">{room.sublabel}</p>
                <p className="text-xl font-bold text-primary-600 mt-2">
                  {room.price ? formatRupiah(room.price) : '-'}
                </p>
                <p className="text-[10px] text-[var(--color-text-muted)]">/orang</p>
              </div>
            ))}
          </div>
          {paket.harga_anak && (
            <p className="text-sm text-[var(--color-text-muted)] mt-3">
              Harga anak/infant: {formatRupiah(paket.harga_anak)}/orang
            </p>
          )}
        </div>

        {/* === HOTEL MEKKAH & MADINAH === */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[
            { city: 'Mekkah', cityIcon: '🕋', hotel: paket.hotel_mekkah },
            { city: 'Madinah', cityIcon: '🕌', hotel: paket.hotel_madinah },
          ].map(({ city, cityIcon, hotel }) => (
            <div
              key={city}
              className="bg-[var(--color-card-bg)] rounded-2xl border border-[var(--color-card-border)]
                overflow-hidden"
            >
              {/* Hotel Image */}
              <div className="relative h-48">
                <img
                  src={hotel?.thumbnail || '/images/placeholder-hotel.jpg'}
                  alt={hotel?.nama || `Hotel ${city}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-white/90 backdrop-blur px-2.5 py-1 rounded-lg
                    text-xs font-semibold text-[var(--color-text)]">
                    {cityIcon} Hotel {city}
                  </span>
                </div>
              </div>

              <div className="p-5">
                {hotel ? (
                  <>
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-[var(--color-text)]">
                          {hotel.nama}
                        </h3>
                        <div className="flex items-center gap-2 mt-1">
                          {/* Bintang */}
                          <div className="flex">
                            {Array.from({ length: hotel.bintang }).map((_, i) => (
                              <Star key={i} size={14} className="text-secondary-500 fill-secondary-500" />
                            ))}
                          </div>
                          {hotel.rating && (
                            <span className="text-xs text-[var(--color-text-muted)]">
                              ({hotel.rating})
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 mt-3 text-sm text-[var(--color-text-muted)]">
                      <MapPin size={14} className="text-secondary-500" />
                      <span>{hotel.jarak_ke_masjid} dari {city === 'Mekkah' ? 'Masjidil Haram' : 'Masjid Nabawi'}</span>
                    </div>

                    {/* Fasilitas Hotel (compact) */}
                    {hotel.fasilitas && (
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {hotel.fasilitas.slice(0, 5).map((f: any, i: number) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 text-[10px] bg-neutral-100 text-neutral-600
                              rounded-full"
                          >
                            {f.label}
                          </span>
                        ))}
                        {hotel.fasilitas.length > 5 && (
                          <span className="px-2 py-0.5 text-[10px] bg-neutral-100
                            text-neutral-500 rounded-full">
                            +{hotel.fasilitas.length - 5} lagi
                          </span>
                        )}
                      </div>
                    )}

                    <Link
                      href={route('hotel.show', hotel.slug)}
                      className="inline-flex items-center gap-1 text-sm text-secondary-600
                        hover:text-secondary-700 mt-3 font-medium"
                    >
                      Lihat detail hotel <ChevronRight size={14} />
                    </Link>
                  </>
                ) : (
                  <p className="text-sm text-[var(--color-text-muted)] italic">
                    Hotel belum ditentukan
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* === FASILITAS TERMASUK === */}
        <div className="bg-[var(--color-card-bg)] rounded-2xl border border-[var(--color-card-border)] p-6">
          <h2 className="text-lg font-semibold text-[var(--color-text)] mb-4">
            Fasilitas Termasuk
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {paket.fasilitas?.map((f: any, i: number) => (
              <div key={i} className="flex items-center gap-3 py-2">
                <div className="w-8 h-8 rounded-lg bg-primary-50 flex items-center justify-center">
                  <Check size={16} className="text-primary-500" />
                </div>
                <span className="text-sm text-[var(--color-text)]">{f.label || f}</span>
              </div>
            ))}
          </div>

          {/* Tidak Termasuk */}
          {paket.tidak_termasuk && paket.tidak_termasuk.length > 0 && (
            <div className="mt-6 pt-6 border-t border-[var(--color-border)]">
              <h3 className="text-sm font-semibold text-[var(--color-text-muted)] mb-3">
                Tidak Termasuk
              </h3>
              <div className="flex flex-wrap gap-2">
                {paket.tidak_termasuk.map((item: string, i: number) => (
                  <span key={i} className="inline-flex items-center gap-1 text-xs px-2.5 py-1
                    bg-red-50 text-red-600 rounded-full">
                    <X size={12} /> {item}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* === LAYANAN TAMBAHAN (ADD-ON) === */}
        {paket.layanan_tambahan?.length > 0 && (
          <div className="bg-[var(--color-card-bg)] rounded-2xl border border-[var(--color-card-border)] p-6">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles size={18} className="text-secondary-500" />
              <h2 className="text-lg font-semibold text-[var(--color-text)]">
                Layanan Tambahan (Opsional)
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {paket.layanan_tambahan.map((l: any) => (
                <div
                  key={l.id}
                  className="flex items-center justify-between p-3 rounded-xl border
                    border-[var(--color-border)] hover:border-secondary-300
                    hover:bg-secondary-50/30 transition"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-secondary-50 flex items-center
                      justify-center text-secondary-600">
                      <Sparkles size={16} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[var(--color-text)]">{l.nama}</p>
                      <p className="text-xs text-[var(--color-text-muted)]">{l.satuan}</p>
                    </div>
                  </div>
                  <p className="text-sm font-bold text-secondary-600">
                    +{formatRupiah(l.harga_tambahan)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* === ITINERARY === */}
        {paket.itinerary && (
          <div className="bg-[var(--color-card-bg)] rounded-2xl border border-[var(--color-card-border)] p-6">
            <h2 className="text-lg font-semibold text-[var(--color-text)] mb-6">
              Itinerary Perjalanan
            </h2>
            <div className="space-y-0">
              {paket.itinerary.map((day: any, i: number) => (
                <div key={i} className="flex gap-4">
                  {/* Timeline dot + line */}
                  <div className="flex flex-col items-center">
                    <div className={cn(
                      'w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0',
                      i === 0 ? 'bg-primary-500 text-white' :
                      i === paket.itinerary.length - 1 ? 'bg-secondary-500 text-white' :
                      'bg-neutral-100 text-neutral-600'
                    )}>
                      H{day.hari}
                    </div>
                    {i < paket.itinerary.length - 1 && (
                      <div className="w-0.5 flex-1 bg-neutral-200 my-1" />
                    )}
                  </div>
                  {/* Content */}
                  <div className="pb-6 flex-1">
                    <h4 className="font-semibold text-[var(--color-text)]">{day.judul}</h4>
                    <p className="text-sm text-[var(--color-text-muted)] mt-1 leading-relaxed">
                      {day.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* === JADWAL KEBERANGKATAN === */}
        <div className="bg-[var(--color-card-bg)] rounded-2xl border border-[var(--color-card-border)] p-6">
          <h2 className="text-lg font-semibold text-[var(--color-text)] mb-4">
            Jadwal Keberangkatan Tersedia
          </h2>
          <div className="space-y-3">
            {paket.jadwal_keberangkatan?.map((k: any) => {
              const persen = k.kuota > 0 ? Math.round((k.terisi / k.kuota) * 100) : 0;
              return (
                <div key={k.id} className="flex items-center justify-between p-4 rounded-xl
                  border border-[var(--color-border)] hover:shadow-sm transition">
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <Calendar size={16} className="text-primary-500 mx-auto" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[var(--color-text)]">
                        {k.nama_grup || k.kode}
                      </p>
                      <p className="text-xs text-[var(--color-text-muted)]">
                        {k.tanggal_berangkat} — {k.tanggal_pulang}
                      </p>
                    </div>
                    {k.pembimbing && (
                      <div className="flex items-center gap-2 ml-4">
                        <div className="w-6 h-6 rounded-full bg-primary-100 overflow-hidden">
                          {k.pembimbing.foto && (
                            <img src={k.pembimbing.foto} className="w-full h-full object-cover" />
                          )}
                        </div>
                        <span className="text-xs text-[var(--color-text-muted)]">
                          {k.pembimbing.nama}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-xs text-[var(--color-text-muted)]">
                        {k.terisi}/{k.kuota} seat
                      </p>
                      <div className="w-20 h-1.5 bg-neutral-200 rounded-full mt-1">
                        <div
                          className={cn(
                            'h-full rounded-full',
                            persen >= 90 ? 'bg-red-400' : persen >= 70 ? 'bg-amber-400' : 'bg-primary-400'
                          )}
                          style={{ width: `${persen}%` }}
                        />
                      </div>
                    </div>
                    <Badge variant={k.status === 'open' ? 'success' : 'default'} dot>
                      {k.status}
                    </Badge>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* === SYARAT & KETENTUAN === */}
        {paket.syarat_ketentuan && (
          <div className="bg-marble-50 rounded-2xl border border-marble-200 p-6">
            <h2 className="text-lg font-semibold text-[var(--color-text)] mb-3">
              Syarat & Ketentuan
            </h2>
            <ol className="space-y-2">
              {paket.syarat_ketentuan.map((sk: string, i: number) => (
                <li key={i} className="flex gap-3 text-sm text-[var(--color-text-secondary)]">
                  <span className="text-primary-500 font-bold shrink-0">{i + 1}.</span>
                  <span>{sk}</span>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
```

### 10.5 Paket Card Component (untuk Index/Listing)

```tsx
// resources/js/Pages/Paket/Partials/PaketCard.tsx

import { Link } from '@inertiajs/react';
import { formatRupiah } from '@/lib/currency';
import { Star, Clock, Plane, Users, Tag } from 'lucide-react';
import { Badge } from '@/Components/UI/Badge';
import { cn } from '@/lib/utils';

export function PaketCard({ paket }: { paket: any }) {
  const sisaKuota = paket.kuota_total - paket.kuota_terisi;

  return (
    <Link
      href={route('paket.show', paket.slug)}
      className="group bg-[var(--color-card-bg)] rounded-2xl border border-[var(--color-card-border)]
        overflow-hidden hover:shadow-lg hover:border-primary-200 transition-all duration-300"
    >
      {/* Thumbnail */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={paket.thumbnail || '/images/placeholder-paket.jpg'}
          alt={paket.nama_paket}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-1.5">
          <Badge variant="primary" className="bg-white/90 text-primary-700 text-[10px]">
            {paket.jenis.replace('_', ' ').toUpperCase()}
          </Badge>
          {paket.is_promo && (
            <Badge variant="danger" className="bg-red-500 text-white text-[10px]">
              <Tag size={10} /> {paket.label_promo || 'PROMO'}
            </Badge>
          )}
        </div>

        {/* Kategori */}
        <div className="absolute top-3 right-3">
          <span className={cn(
            'px-2 py-0.5 text-[10px] font-bold rounded-md uppercase',
            paket.kategori === 'vvip' && 'bg-purple-500 text-white',
            paket.kategori === 'vip' && 'bg-amber-500 text-white',
            paket.kategori === 'premium' && 'bg-secondary-500 text-white',
            paket.kategori === 'standard' && 'bg-neutral-500 text-white',
            paket.kategori === 'ekonomi' && 'bg-neutral-400 text-white',
          )}>
            {paket.kategori}
          </span>
        </div>

        {/* Sisa Kuota */}
        {sisaKuota <= 10 && sisaKuota > 0 && (
          <div className="absolute bottom-3 left-3">
            <span className="px-2 py-0.5 bg-red-500/90 text-white text-[10px] font-bold rounded-md">
              Sisa {sisaKuota} seat!
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-xs font-mono text-[var(--color-text-muted)]">{paket.kode_paket}</p>
        <h3 className="text-base font-semibold text-[var(--color-text)] mt-1 line-clamp-2">
          {paket.nama_paket}
        </h3>

        {/* Quick info */}
        <div className="flex items-center gap-3 mt-3 text-xs text-[var(--color-text-muted)]">
          <span className="flex items-center gap-1">
            <Clock size={13} /> {paket.durasi_hari} Hari
          </span>
          <span className="flex items-center gap-1">
            <Plane size={13} /> {paket.maskapai}
          </span>
        </div>

        {/* Hotel info */}
        {paket.hotel_mekkah_nama && (
          <div className="mt-3 text-xs text-[var(--color-text-muted)]">
            <span className="flex items-center gap-1">
              🕋 {paket.hotel_mekkah_nama}
              <span className="flex">
                {Array.from({ length: paket.hotel_mekkah_bintang || 0 }).map((_, i) => (
                  <Star key={i} size={10} className="text-secondary-500 fill-secondary-500" />
                ))}
              </span>
            </span>
            <span className="flex items-center gap-1 mt-0.5">
              🕌 {paket.hotel_madinah_nama}
              <span className="flex">
                {Array.from({ length: paket.hotel_madinah_bintang || 0 }).map((_, i) => (
                  <Star key={i} size={10} className="text-secondary-500 fill-secondary-500" />
                ))}
              </span>
            </span>
          </div>
        )}

        {/* Harga */}
        <div className="mt-4 pt-3 border-t border-[var(--color-border)]">
          <div className="flex items-end justify-between">
            <div>
              {paket.harga_coret && paket.is_promo && (
                <p className="text-xs text-red-400 line-through">
                  {formatRupiah(paket.harga_coret)}
                </p>
              )}
              <p className="text-xs text-[var(--color-text-muted)]">Mulai dari</p>
              <p className="text-lg font-bold text-primary-600">
                {formatRupiah(paket.harga_mulai)}
              </p>
            </div>
            <span className="text-[10px] text-[var(--color-text-muted)] bg-neutral-100 px-2 py-0.5 rounded">
              /orang
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
```

---

## 11. Module: Hotel & Akomodasi — EXPANDED

### Fitur
- CRUD data hotel Mekkah & Madinah
- Upload multiple foto (thumbnail, kamar, lobby, view masjid)
- Rating bintang (1-5) + skor rating
- Jarak ke masjid (teks + angka meter untuk sorting)
- Detail tipe kamar tersedia
- Fasilitas hotel dengan ikon
- Harga referensi per malam per tipe kamar (IDR)
- Koordinat GPS (lat/lng) untuk peta
- Booking hotel per keberangkatan

### Hotel Show Page — Key Sections

```tsx
// resources/js/Pages/Hotel/Show.tsx — key sections

{/* === GALERI FOTO === */}
<div className="grid grid-cols-4 gap-2 h-80 rounded-2xl overflow-hidden">
  <div className="col-span-2 row-span-2">
    <img src={hotel.thumbnail} className="w-full h-full object-cover" />
  </div>
  {hotel.galeri?.slice(0, 3).map((img, i) => (
    <div key={i}>
      <img src={img} className="w-full h-full object-cover" />
    </div>
  ))}
</div>

{/* === INFO HOTEL === */}
<div className="flex items-center gap-4">
  <div>
    <h1 className="text-2xl font-bold">{hotel.nama_hotel}</h1>
    <div className="flex items-center gap-2 mt-1">
      <div className="flex">
        {Array.from({ length: hotel.bintang }).map((_, i) => (
          <Star key={i} size={16} className="text-secondary-500 fill-secondary-500" />
        ))}
      </div>
      <span className="text-sm text-[var(--color-text-muted)]">
        • {hotel.rating}/5 ({hotel.jumlah_review} review)
      </span>
    </div>
  </div>
  <Badge variant={hotel.kota === 'mekkah' ? 'primary' : 'info'}>
    {hotel.kota === 'mekkah' ? '🕋 Mekkah' : '🕌 Madinah'}
  </Badge>
</div>

{/* === JARAK === */}
<div className="flex items-center gap-2 text-secondary-600">
  <MapPin size={18} />
  <span className="font-medium">{hotel.jarak_ke_masjid}</span>
  <span className="text-[var(--color-text-muted)]">
    dari {hotel.kota === 'mekkah' ? 'Masjidil Haram' : 'Masjid Nabawi'}
  </span>
</div>

{/* === HARGA REFERENSI (IDR) === */}
<div className="grid grid-cols-3 gap-4">
  {[
    { label: 'Double', price: hotel.harga_per_malam_double },
    { label: 'Triple', price: hotel.harga_per_malam_triple },
    { label: 'Quad',   price: hotel.harga_per_malam_quad },
  ].map((room) => (
    <div key={room.label} className="text-center p-4 rounded-xl bg-marble-50 border border-marble-200">
      <p className="text-sm font-medium text-[var(--color-text-secondary)]">{room.label}</p>
      <p className="text-lg font-bold text-primary-600 mt-1">
        {room.price ? formatRupiah(room.price) : '-'}
      </p>
      <p className="text-[10px] text-[var(--color-text-muted)]">/malam/kamar</p>
    </div>
  ))}
</div>

{/* === FASILITAS === */}
<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
  {hotel.fasilitas?.map((f, i) => (
    <div key={i} className="flex items-center gap-2 py-2 text-sm text-[var(--color-text)]">
      <div className="w-7 h-7 rounded-lg bg-secondary-50 flex items-center justify-center">
        <Check size={14} className="text-secondary-500" />
      </div>
      {f.label}
    </div>
  ))}
</div>
```

---

## 12. Module: Layanan Tambahan

### Fitur

- CRUD master layanan (transportasi, makan, ziarah, kesehatan, komunikasi, dll)
- Upload foto/thumbnail per layanan
- Harga default dalam IDR
- Satuan fleksibel (per orang, per grup, per hari)
- Attach ke paket sebagai "included" atau "tambahan berbayar"
- Attach ke pendaftaran saat booking

### Model

```php
// app/Models/Layanan.php

class Layanan extends Model
{
    use HasUlids, HasSlug, SoftDeletes;

    protected $table = 'layanan';
    protected $guarded = ['id'];

    protected $casts = [
        'harga_default' => 'decimal:2',
        'is_active' => 'boolean',
    ];

    public function getSlugOptions(): SlugOptions
    {
        return SlugOptions::create()
            ->generateSlugsFrom('nama')
            ->saveSlugsTo('slug');
    }

    public function getRouteKeyName(): string
    {
        return 'slug';
    }

    public function paket()
    {
        return $this->belongsToMany(Paket::class, 'paket_layanan')
            ->withPivot(['included', 'harga_tambahan'])
            ->withTimestamps();
    }
}
```

### Contoh Data Layanan

| Nama | Kategori | Harga Default (IDR) | Satuan |
|------|----------|-------------------|--------|
| City Tour Mekkah | ziarah | Rp 500.000 | per orang |
| City Tour Madinah | ziarah | Rp 500.000 | per orang |
| Ziarah Jabal Nur & Gua Hira | ziarah | Rp 750.000 | per orang |
| Upgrade Kamar Double → Single | upgrade | Rp 10.000.000 | per orang |
| Handling Bagasi di Bandara | handling | Rp 350.000 | per orang |
| SIM Card Saudi 10GB | komunikasi | Rp 250.000 | per orang |
| Laundry 5kg | laundry | Rp 200.000 | per orang |
| Menu Indonesia (upgrade) | makan | Rp 1.500.000 | per orang |
| Dokumentasi Foto/Video | foto_video | Rp 3.000.000 | per grup |
| Asuransi Travel Premium | kesehatan | Rp 500.000 | per orang |
| Shuttle VIP Jeddah-Mekkah | transportasi | Rp 2.000.000 | per orang |

---

## 13-21. Remaining Modules

*(Modules 13-21 tetap sama seperti v1, dengan penyesuaian:)*

- **Semua harga**: Gunakan `formatRupiah()` / `format_rupiah()` — IDR Rupiah
- **Semua tanggal**: Timezone `Asia/Jakarta` (WIB)
- **Semua format tanggal display**: `d M Y` → `15 Apr 2026`, atau `formatDate()` helper
- **Semua DateTime display**: Tambahkan suffix `WIB` → `15 Apr 2026, 14:30 WIB`

---

## 22. ULID & Slug Convention

*(Sama seperti v1)*

### Slug Generation Per Tabel — Updated

| Tabel | Slug Source | Example |
|-------|-----------|---------|
| users | name | `admin-utama` |
| jamaah | nama_lengkap | `ahmad-fauzi-ibrahim` |
| paket | jenis + nama_paket | `umroh-premium-9-hari` |
| keberangkatan | kode_keberangkatan | `kbr-240315-a` |
| pendaftaran | nomor_pendaftaran | `reg-2024-00001` |
| pembayaran | kode_pembayaran | `pay-2024-00001` |
| hotel | nama_hotel | `pullman-zamzam-mekkah` |
| pembimbing | nama | `ustadz-abdullah-hakim` |
| perlengkapan | nama_item | `koper-umroh-24-inch` |
| manasik | judul | `manasik-perdana-grup-madinah-1` |
| agen | nama | `travel-berkah-jaya` |
| **layanan** | **nama** | **`city-tour-mekkah`** |

---

## 23. API Routes & Controller Structure

### Updated Routes — Tambahan Layanan

```php
// routes/web.php — additions

Route::middleware(['auth'])->group(function () {
    // ... semua route dari v1 ...

    // Layanan
    Route::resource('layanan', LayananController::class)
        ->parameters(['layanan' => 'layanan:slug']);

    // Paket Layanan (attach/detach)
    Route::post('paket/{paket:slug}/layanan', [PaketController::class, 'attachLayanan'])
        ->name('paket.layanan.attach');
    Route::delete('paket/{paket:slug}/layanan/{layanan:slug}', [PaketController::class, 'detachLayanan'])
        ->name('paket.layanan.detach');

    // Pendaftaran Layanan Tambahan
    Route::post('pendaftaran/{pendaftaran:slug}/layanan', [PendaftaranController::class, 'addLayanan'])
        ->name('pendaftaran.layanan.add');
    Route::delete('pendaftaran/{pendaftaran:slug}/layanan/{layanan}', [PendaftaranController::class, 'removeLayanan'])
        ->name('pendaftaran.layanan.remove');
});
```

### Controller Directory — Updated

```
app/Http/Controllers/
├── Auth/
│   └── LoginController.php
├── DashboardController.php
├── JamaahController.php
├── PaketController.php         ← expanded (hotel, layanan relations)
├── KeberangkatanController.php
├── PendaftaranController.php   ← expanded (layanan tambahan)
├── PembayaranController.php
├── DokumenController.php
├── PenerbanganController.php
├── HotelController.php         ← expanded (foto, fasilitas, harga)
├── LayananController.php       ← NEW
├── PembimbingController.php
├── ManasikController.php
├── PerlengkapanController.php
├── AgenController.php
├── UserController.php
├── SettingController.php
├── ActivityLogController.php
└── ExportController.php
```

---

## 24. Frontend Architecture

### Directory Structure — Updated

```
resources/js/
├── app.tsx
├── ssr.tsx
├── types/
│   ├── index.d.ts
│   ├── jamaah.ts
│   ├── paket.ts              ← expanded types
│   ├── hotel.ts              ← expanded types
│   ├── layanan.ts            ← NEW
│   ├── pendaftaran.ts        ← expanded (layanan)
│   ├── pembayaran.ts
│   └── ...
├── lib/
│   ├── utils.ts
│   ├── colors.ts              ← Haramain theme
│   ├── currency.ts            ← NEW: IDR Rupiah helpers
│   ├── timezone.ts            ← NEW: Asia/Jakarta helpers
│   └── constants.ts
├── stores/
│   └── sidebar-store.ts
├── config/
│   └── menu.ts                ← updated with Layanan
├── Components/
│   ├── Sidebar/
│   │   └── Sidebar.tsx
│   ├── UI/
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── CurrencyInput.tsx  ← NEW: Rupiah input
│   │   ├── Select.tsx
│   │   ├── Modal.tsx
│   │   ├── Badge.tsx
│   │   ├── Card.tsx
│   │   ├── DataTable.tsx
│   │   ├── StarRating.tsx     ← NEW: hotel rating
│   │   ├── ImageGallery.tsx   ← NEW: foto galeri
│   │   └── ...
│   └── Shared/
│       ├── StatusBadge.tsx
│       ├── CurrencyDisplay.tsx ← NEW
│       └── ...
├── Layouts/
│   └── DashboardLayout.tsx
├── Pages/
│   ├── Auth/Login.tsx
│   ├── Dashboard/...
│   ├── Jamaah/...
│   ├── Paket/
│   │   ├── Index.tsx
│   │   ├── Create.tsx
│   │   ├── Show.tsx            ← EXPANDED (tour detail page)
│   │   ├── Edit.tsx
│   │   └── Partials/
│   │       ├── PaketCard.tsx   ← tour card with image, hotel, price
│   │       ├── PaketForm.tsx
│   │       ├── HotelSection.tsx
│   │       ├── LayananSection.tsx
│   │       ├── ItineraryEditor.tsx
│   │       └── PricingSection.tsx
│   ├── Hotel/
│   │   ├── Index.tsx           ← EXPANDED (grid with photos)
│   │   ├── Create.tsx
│   │   ├── Show.tsx            ← EXPANDED (gallery, fasilitas, harga)
│   │   └── Edit.tsx
│   ├── Layanan/                ← NEW
│   │   ├── Index.tsx
│   │   ├── Create.tsx
│   │   └── Edit.tsx
│   ├── Pendaftaran/...         ← expanded (add layanan)
│   └── ...
└── hooks/
    ├── useDebounce.ts
    ├── useMediaQuery.ts
    └── useCurrency.ts          ← NEW
```

---

## 25. Deployment Notes

### Environment Variables — Updated

```env
APP_NAME="Sistem Manajemen Umroh & Haji"
APP_ENV=production
APP_DEBUG=false
APP_TIMEZONE=Asia/Jakarta
APP_LOCALE=id
APP_FALLBACK_LOCALE=en
APP_FAKER_LOCALE=id_ID

# Currency
APP_CURRENCY=IDR
APP_CURRENCY_SYMBOL=Rp

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=umroh_haji
DB_USERNAME=
DB_PASSWORD=

QUEUE_CONNECTION=redis
CACHE_DRIVER=redis
SESSION_DRIVER=redis
```

### Required Packages — Updated

```json
// composer.json
{
    "require": {
        "laravel/framework": "^13.0",
        "inertiajs/inertia-laravel": "^2.0",
        "spatie/laravel-sluggable": "^3.6",
        "spatie/laravel-medialibrary": "^11.0",
        "barryvdh/laravel-dompdf": "^3.0",
        "maatwebsite/excel": "^3.1",
        "symfony/uid": "^7.0"
    }
}
```

```json
// package.json
{
    "dependencies": {
        "@inertiajs/react": "^2.0",
        "react": "^19.0",
        "react-dom": "^19.0",
        "@headlessui/react": "^2.2",
        "recharts": "^2.12",
        "lucide-react": "^0.400",
        "@tanstack/react-table": "^8.20",
        "react-hook-form": "^7.53",
        "@hookform/resolvers": "^3.9",
        "zod": "^3.23",
        "zustand": "^5.0",
        "react-day-picker": "^9.0"
    },
    "devDependencies": {
        "typescript": "^5.6",
        "tailwindcss": "^4.0",
        "@vitejs/plugin-react": "^4.3",
        "vite": "^6.0"
    }
}
```

---

## Lampiran: ERD Diagram (Mermaid) — Updated

```mermaid
erDiagram
    users {
        char26 id PK
        string slug UK
        string name
        string email UK
        enum role
    }

    jamaah {
        char26 id PK
        string slug UK
        string kode_jamaah UK
        string nama_lengkap
        enum status
    }

    paket {
        char26 id PK
        string slug UK
        enum jenis
        enum kategori
        string nama_paket
        integer durasi_hari
        decimal harga_quad "IDR"
        decimal harga_triple "IDR"
        decimal harga_double "IDR"
        decimal harga_single "IDR"
        decimal dp_minimum "IDR"
        decimal harga_coret "IDR nullable"
        char26 hotel_mekkah_id FK
        char26 hotel_madinah_id FK
    }

    hotel {
        char26 id PK
        string slug UK
        string nama_hotel
        enum kota "mekkah/madinah"
        tinyint bintang
        string jarak_ke_masjid
        string thumbnail
        json galeri
        json fasilitas
        decimal harga_per_malam_double "IDR"
        decimal rating
    }

    layanan {
        char26 id PK
        string slug UK
        string nama
        enum kategori
        decimal harga_default "IDR"
        string satuan
        string thumbnail
    }

    paket_layanan {
        char26 paket_id FK
        char26 layanan_id FK
        boolean included
        decimal harga_tambahan "IDR"
    }

    keberangkatan {
        char26 id PK
        string slug UK
        char26 paket_id FK
        date tanggal_berangkat
        date tanggal_pulang
        integer kuota
        integer terisi
        enum status
    }

    pendaftaran {
        char26 id PK
        string slug UK
        string nomor_pendaftaran UK
        char26 jamaah_id FK
        char26 paket_id FK
        char26 keberangkatan_id FK
        decimal total_bayar "IDR"
        decimal sisa_tagihan "IDR"
        enum status
    }

    pendaftaran_layanan {
        char26 pendaftaran_id FK
        char26 layanan_id FK
        integer qty
        decimal subtotal "IDR"
    }

    pembayaran {
        char26 id PK
        string slug UK
        char26 pendaftaran_id FK
        decimal jumlah "IDR"
        enum tipe
        enum status
    }

    pembimbing {
        char26 id PK
        string slug UK
        string nama
        enum tipe
    }

    jamaah ||--o{ pendaftaran : "mendaftar"
    paket ||--o{ pendaftaran : "dipilih"
    paket ||--o{ keberangkatan : "memiliki"
    paket }o--o{ layanan : "paket_layanan"
    hotel ||--o{ paket : "hotel_mekkah"
    hotel ||--o{ paket : "hotel_madinah"
    keberangkatan ||--o{ pendaftaran : "menampung"
    pendaftaran ||--o{ pembayaran : "memiliki"
    pendaftaran }o--o{ layanan : "pendaftaran_layanan"
    pembimbing ||--o{ keberangkatan : "membimbing"
```

---

## Changelog v1 → v2

| Aspek | v1 | v2 |
|-------|----|----|
| **Theme** | Sacred Green & Desert Gold (kuning) | Haramain Emerald & Madinah Teal (tanpa kuning) |
| **Warna Secondary** | `#f0b429` (Gold) | `#2ab3ae` (Teal Madinah) |
| **Warna Accent** | — | `#14b89c` (Raudhah Jade) baru |
| **Warna Marble** | — | `#fdf9f3` (Marble Cream) baru |
| **Timezone** | Tidak diatur | `Asia/Jakarta` (WIB) di semua layer |
| **Currency** | Generic currency format | IDR Rupiah (`Rp`) di semua harga |
| **Currency Helpers** | `formatCurrency()` | `formatRupiah()`, `formatRupiahCompact()`, `CurrencyInput` |
| **Timezone Helpers** | — | `formatDate()`, `formatDateTime()`, `formatRelative()` + WIB suffix |
| **Paket Schema** | Basic | + `kategori`, `dp_minimum`, `harga_anak`, `harga_coret`, `label_promo`, `syarat_ketentuan`, `rute_penerbangan`, `kelas_penerbangan`, FK hotel |
| **Hotel Schema** | Basic | + `galeri`, `foto_*`, `tipe_kamar_tersedia`, `harga_per_malam_*`, `rating`, `jumlah_review`, `latitude/longitude`, `deskripsi` |
| **Tabel Baru** | — | `layanan`, `paket_layanan`, `pendaftaran_layanan` |
| **Pendaftaran** | harga_final + diskon | + `harga_layanan`, `total_terbayar`, `sisa_tagihan` |
| **Paket Detail Page** | Minimal | Full tour package view: galeri, hotel cards, harga per kamar, fasilitas, layanan tambahan, itinerary timeline, jadwal keberangkatan, syarat ketentuan |
| **Hotel Detail Page** | Minimal | Gallery, rating bintang, jarak, harga referensi IDR, fasilitas grid |
| **Paket Card** | — | Rich card: thumbnail, hotel info, promo badge, harga mulai, sisa kuota |

---

## 26. WhatsApp Integration

### Konsep

Semua interaksi booking & pembayaran dengan jamaah dilakukan melalui **WhatsApp langsung**. Sistem menyediakan tombol-tombol "Hubungi via WhatsApp" yang men-generate pesan template otomatis menggunakan `https://wa.me/{nomor}?text={encoded_message}`.

### Template Pesan WhatsApp

| Konteks | Template |
|---------|----------|
| **Booking Baru** | "Assalamu'alaikum {nama}, berikut ringkasan pendaftaran Anda:\n\nPaket: {nama_paket}\nTipe Kamar: {tipe}\nTotal: {formatRupiah(total)}\nDP Minimum: {formatRupiah(dp)}\n\nSilakan transfer ke:\n{rekening_bank}\n\nJazakallahu khairan" |
| **Konfirmasi Pembayaran** | "Assalamu'alaikum {nama}, pembayaran Anda sebesar {formatRupiah(jumlah)} telah kami terima dan diverifikasi.\n\nSisa tagihan: {formatRupiah(sisa)}\n\nJazakallahu khairan" |
| **Reminder Dokumen** | "Assalamu'alaikum {nama}, mohon segera melengkapi dokumen berikut:\n{list_dokumen_belum}\n\nBatas waktu: {tanggal}" |
| **Undangan Manasik** | "Assalamu'alaikum {nama}, Anda diundang untuk menghadiri Manasik:\n\n📅 {tanggal}\n📍 {lokasi}\n🕐 {waktu} WIB\n\nMohon kehadirannya" |
| **Info Keberangkatan** | "Assalamu'alaikum {nama}, berikut info keberangkatan:\n\n✈️ {maskapai} - {nomor_penerbangan}\n📅 {tanggal_berangkat}\n🕐 {waktu} WIB\n🏢 Terminal {terminal}\n\nMohon hadir 3 jam sebelumnya" |

### Implementasi Frontend

```tsx
// resources/js/lib/whatsapp.ts

export function generateWhatsAppUrl(phone: string, message: string): string {
  // Normalisasi nomor: hapus leading 0, tambah 62
  let normalized = phone.replace(/[^0-9]/g, '');
  if (normalized.startsWith('0')) {
    normalized = '62' + normalized.slice(1);
  }
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${normalized}?text=${encoded}`;
}
```

```tsx
// Contoh penggunaan di halaman Pendaftaran/Show.tsx
<a
  href={generateWhatsAppUrl(pendaftaran.jamaah.whatsapp, bookingMessage)}
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-xl
    hover:bg-green-600 transition"
>
  <MessageCircle size={18} />
  Hubungi via WhatsApp
</a>
```

### Nomor WA Admin

Disimpan di tabel `settings` dengan key `wa_admin_number`. Configurable dari halaman Pengaturan.

---

> **Dokumen ini adalah blueprint teknis v2 lengkap. Implementasi bertahap:**
> 1. Config (timezone, locale, currency helpers)
> 2. Auth (login + captcha)
> 3. Layout + Sidebar (Haramain theme)
> 4. Dashboard
> 5. Master: Hotel → Layanan → Paket
> 6. Operasional: Keberangkatan → Pendaftaran → Pembayaran (pencatatan manual)
> 7. Dokumen, Manasik, Perlengkapan
> 8. Laporan & Export
> 9. WhatsApp template integration & Polish
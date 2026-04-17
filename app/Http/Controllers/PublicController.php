<?php

namespace App\Http\Controllers;

use App\Models\Hotel;
use App\Models\Keberangkatan;
use App\Models\Layanan;
use App\Models\Paket;
use App\Models\Pembimbing;
use App\Models\Pendaftaran;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PublicController extends Controller
{
    public function home(): Response
    {
        $featured = Paket::query()
            ->with([
                'hotelMekkah:id,nama_hotel,bintang,kota',
                'hotelMadinah:id,nama_hotel,bintang,kota',
            ])
            ->where('is_active', true)
            ->orderByDesc('is_featured')
            ->orderBy('harga_quad')
            ->limit(6)
            ->get()
            ->map(fn (Paket $p) => $this->transformPaketCard($p));

        $upcoming = Keberangkatan::query()
            ->with([
                'paket:id,slug,nama_paket,jenis,thumbnail',
                'pembimbing:id,nama,foto',
            ])
            ->whereIn('status', ['open', 'draft'])
            ->where('tanggal_berangkat', '>=', now()->toDateString())
            ->orderBy('tanggal_berangkat')
            ->limit(4)
            ->get()
            ->map(fn (Keberangkatan $k) => $this->transformKeberangkatan($k));

        $layanan = Layanan::query()
            ->where('is_active', true)
            ->orderBy('nama')
            ->limit(6)
            ->get(['id', 'nama', 'deskripsi', 'ikon', 'thumbnail', 'harga_default', 'satuan', 'kategori'])
            ->map(fn (Layanan $l) => $this->transformLayanan($l));

        $hotels = Hotel::query()
            ->where('is_active', true)
            ->orderByDesc('rating')
            ->limit(4)
            ->get(['id', 'nama_hotel', 'kota', 'bintang', 'jarak_ke_masjid', 'thumbnail', 'rating'])
            ->map(fn (Hotel $h) => $this->transformHotel($h));

        return Inertia::render('public/home', [
            'featuredPakets' => $featured,
            'upcomingKeberangkatan' => $upcoming,
            'layanan' => $layanan,
            'hotels' => $hotels,
            'stats' => $this->siteStats(),
        ]);
    }

    public function paketIndex(Request $request): Response
    {
        $filters = [
            'q' => (string) $request->string('q'),
            'jenis' => (string) $request->string('jenis'),
            'kategori' => (string) $request->string('kategori'),
            'sort' => $request->string('sort')->toString() ?: 'harga_asc',
        ];

        $query = Paket::query()
            ->with([
                'hotelMekkah:id,nama_hotel,bintang,kota',
                'hotelMadinah:id,nama_hotel,bintang,kota',
            ])
            ->where('is_active', true);

        if ($filters['q'] !== '') {
            $query->where(function ($q) use ($filters): void {
                $term = '%'.$filters['q'].'%';
                $q->where('nama_paket', 'like', $term)
                    ->orWhere('deskripsi_singkat', 'like', $term)
                    ->orWhere('maskapai', 'like', $term);
            });
        }

        if ($filters['jenis'] !== '') {
            $query->where('jenis', $filters['jenis']);
        }

        if ($filters['kategori'] !== '') {
            $query->where('kategori', $filters['kategori']);
        }

        match ($filters['sort']) {
            'harga_desc' => $query->orderByDesc('harga_quad'),
            'terbaru' => $query->latest(),
            'durasi' => $query->orderBy('durasi_hari'),
            default => $query->orderBy('harga_quad'),
        };

        /** @var LengthAwarePaginator $paginator */
        $paginator = $query->paginate(12)->withQueryString();

        $paginator->getCollection()->transform(
            fn (Paket $p) => $this->transformPaketCard($p),
        );

        return Inertia::render('public/paket/index', [
            'pakets' => $paginator,
            'filters' => $filters,
            'options' => [
                'jenis' => [
                    ['value' => '', 'label' => 'Semua Jenis'],
                    ['value' => 'umroh', 'label' => 'Umroh'],
                    ['value' => 'haji_reguler', 'label' => 'Haji Reguler'],
                    ['value' => 'haji_plus', 'label' => 'Haji Plus'],
                    ['value' => 'haji_furoda', 'label' => 'Haji Furoda'],
                ],
                'kategori' => [
                    ['value' => '', 'label' => 'Semua Kategori'],
                    ['value' => 'ekonomi', 'label' => 'Ekonomi'],
                    ['value' => 'standard', 'label' => 'Standard'],
                    ['value' => 'premium', 'label' => 'Premium'],
                    ['value' => 'vip', 'label' => 'VIP'],
                    ['value' => 'vvip', 'label' => 'VVIP'],
                ],
                'sort' => [
                    ['value' => 'harga_asc', 'label' => 'Harga Terendah'],
                    ['value' => 'harga_desc', 'label' => 'Harga Tertinggi'],
                    ['value' => 'durasi', 'label' => 'Durasi Terpendek'],
                    ['value' => 'terbaru', 'label' => 'Terbaru'],
                ],
            ],
        ]);
    }

    public function paketShow(Paket $paket): Response
    {
        abort_unless($paket->is_active, 404);

        $paket->load([
            'hotelMekkah',
            'hotelMadinah',
            'layanan' => fn ($q) => $q->where('is_active', true),
        ]);

        $keberangkatans = Keberangkatan::query()
            ->with('pembimbing:id,nama,foto')
            ->where('paket_id', $paket->id)
            ->whereIn('status', ['open', 'draft'])
            ->where('tanggal_berangkat', '>=', now()->toDateString())
            ->orderBy('tanggal_berangkat')
            ->limit(4)
            ->get()
            ->map(fn (Keberangkatan $k) => $this->transformKeberangkatan($k));

        $related = Paket::query()
            ->with([
                'hotelMekkah:id,nama_hotel,bintang,kota',
                'hotelMadinah:id,nama_hotel,bintang,kota',
            ])
            ->where('is_active', true)
            ->where('id', '!=', $paket->id)
            ->where('jenis', $paket->jenis)
            ->orderBy('harga_quad')
            ->limit(3)
            ->get()
            ->map(fn (Paket $p) => $this->transformPaketCard($p));

        return Inertia::render('public/paket/show', [
            'paket' => $this->transformPaketDetail($paket),
            'keberangkatans' => $keberangkatans,
            'related' => $related,
        ]);
    }

    public function keberangkatanIndex(): Response
    {
        $list = Keberangkatan::query()
            ->with([
                'paket:id,slug,nama_paket,jenis,thumbnail,durasi_hari,harga_quad',
                'pembimbing:id,nama,foto',
            ])
            ->whereIn('status', ['open', 'draft'])
            ->where('tanggal_berangkat', '>=', now()->toDateString())
            ->orderBy('tanggal_berangkat')
            ->get()
            ->map(fn (Keberangkatan $k) => $this->transformKeberangkatan($k, includePaketHarga: true));

        return Inertia::render('public/keberangkatan/index', [
            'keberangkatans' => $list,
        ]);
    }

    public function tentang(): Response
    {
        return Inertia::render('public/tentang', [
            'stats' => $this->siteStats(),
        ]);
    }

    public function kontak(): Response
    {
        return Inertia::render('public/kontak', [
            // kontent diambil dari siteSettings (shared)
        ]);
    }

    /**
     * @return array<string, int>
     */
    protected function siteStats(): array
    {
        return [
            'jamaah_berangkat' => Pendaftaran::query()
                ->whereIn('status', ['berangkat', 'selesai', 'completed'])
                ->count(),
            'paket_aktif' => Paket::query()->where('is_active', true)->count(),
            'keberangkatan_tahun_ini' => Keberangkatan::query()
                ->whereYear('tanggal_berangkat', now()->year)
                ->count(),
            'pembimbing' => Pembimbing::query()->where('is_active', true)->count(),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    protected function transformPaketCard(Paket $paket): array
    {
        return [
            'id' => $paket->id,
            'slug' => $paket->slug,
            'kode' => $paket->kode_paket,
            'nama' => $paket->nama_paket,
            'jenis' => $paket->jenis,
            'kategori' => $paket->kategori,
            'deskripsi_singkat' => $paket->deskripsi_singkat,
            'durasi_hari' => (int) $paket->durasi_hari,
            'harga_mulai' => (float) ($paket->harga_quad ?? $paket->harga_triple ?? $paket->harga_double ?? 0),
            'harga_coret' => $paket->harga_coret !== null ? (float) $paket->harga_coret : null,
            'label_promo' => $paket->label_promo,
            'maskapai' => $paket->maskapai,
            'thumbnail_url' => public_asset_url($paket->thumbnail),
            'galeri' => collect($paket->galeri ?? [])
                ->filter()
                ->map(fn ($p) => public_asset_url($p))
                ->values()
                ->all(),
            'is_featured' => (bool) $paket->is_featured,
            'hotel_mekkah' => $paket->relationLoaded('hotelMekkah') && $paket->hotelMekkah ? [
                'nama' => $paket->hotelMekkah->nama_hotel,
                'bintang' => (int) $paket->hotelMekkah->bintang,
            ] : null,
            'hotel_madinah' => $paket->relationLoaded('hotelMadinah') && $paket->hotelMadinah ? [
                'nama' => $paket->hotelMadinah->nama_hotel,
                'bintang' => (int) $paket->hotelMadinah->bintang,
            ] : null,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    protected function transformPaketDetail(Paket $paket): array
    {
        $base = $this->transformPaketCard($paket);

        return array_merge($base, [
            'deskripsi' => $paket->deskripsi,
            'harga_double' => $paket->harga_double !== null ? (float) $paket->harga_double : null,
            'harga_triple' => $paket->harga_triple !== null ? (float) $paket->harga_triple : null,
            'harga_quad' => $paket->harga_quad !== null ? (float) $paket->harga_quad : null,
            'harga_single' => $paket->harga_single !== null ? (float) $paket->harga_single : null,
            'dp_minimum' => $paket->dp_minimum !== null ? (float) $paket->dp_minimum : null,
            'rute_penerbangan' => $paket->rute_penerbangan,
            'kelas_penerbangan' => $paket->kelas_penerbangan,
            'fasilitas' => $paket->fasilitas ?? [],
            'tidak_termasuk' => $paket->tidak_termasuk ?? [],
            'itinerary' => $paket->itinerary ?? [],
            'syarat_ketentuan' => $paket->syarat_ketentuan ?? [],
            'hotel_mekkah_detail' => $paket->hotelMekkah ? [
                'nama' => $paket->hotelMekkah->nama_hotel,
                'bintang' => (int) $paket->hotelMekkah->bintang,
                'jarak_ke_masjid' => $paket->hotelMekkah->jarak_ke_masjid,
                'thumbnail_url' => public_asset_url($paket->hotelMekkah->thumbnail),
            ] : null,
            'hotel_madinah_detail' => $paket->hotelMadinah ? [
                'nama' => $paket->hotelMadinah->nama_hotel,
                'bintang' => (int) $paket->hotelMadinah->bintang,
                'jarak_ke_masjid' => $paket->hotelMadinah->jarak_ke_masjid,
                'thumbnail_url' => public_asset_url($paket->hotelMadinah->thumbnail),
            ] : null,
            'layanan_termasuk' => $paket->layanan->map(fn ($l) => [
                'nama' => $l->nama,
                'deskripsi' => $l->deskripsi,
                'included' => (bool) ($l->pivot->included ?? false),
                'harga_tambahan' => $l->pivot->harga_tambahan !== null ? (float) $l->pivot->harga_tambahan : null,
            ])->values()->all(),
        ]);
    }

    /**
     * @return array<string, mixed>
     */
    protected function transformKeberangkatan(Keberangkatan $k, bool $includePaketHarga = false): array
    {
        $paketData = null;
        if ($k->paket) {
            $paketData = [
                'slug' => $k->paket->slug,
                'nama' => $k->paket->nama_paket,
                'jenis' => $k->paket->jenis,
                'thumbnail_url' => public_asset_url($k->paket->thumbnail),
            ];
            if ($includePaketHarga) {
                $paketData['durasi_hari'] = (int) $k->paket->durasi_hari;
                $paketData['harga_mulai'] = $k->paket->harga_quad !== null
                    ? (float) $k->paket->harga_quad
                    : 0;
            }
        }

        return [
            'id' => $k->id,
            'kode' => $k->kode_keberangkatan,
            'nama_grup' => $k->nama_grup,
            'tanggal_berangkat' => $k->tanggal_berangkat?->toDateString(),
            'tanggal_pulang' => $k->tanggal_pulang?->toDateString(),
            'kuota' => (int) $k->kuota,
            'terisi' => (int) $k->terisi,
            'status' => $k->status,
            'paket' => $paketData,
            'pembimbing' => $k->pembimbing ? [
                'nama' => $k->pembimbing->nama,
                'foto_url' => public_asset_url($k->pembimbing->foto),
            ] : null,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    protected function transformLayanan(Layanan $l): array
    {
        return [
            'id' => $l->id,
            'nama' => $l->nama,
            'deskripsi' => $l->deskripsi,
            'ikon' => $l->ikon,
            'thumbnail_url' => public_asset_url($l->thumbnail),
            'harga_default' => (float) $l->harga_default,
            'satuan' => $l->satuan,
            'kategori' => $l->kategori,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    protected function transformHotel(Hotel $h): array
    {
        return [
            'id' => $h->id,
            'nama' => $h->nama_hotel,
            'kota' => $h->kota,
            'bintang' => (int) $h->bintang,
            'jarak' => $h->jarak_ke_masjid,
            'rating' => (float) $h->rating,
            'thumbnail_url' => public_asset_url($h->thumbnail),
        ];
    }
}

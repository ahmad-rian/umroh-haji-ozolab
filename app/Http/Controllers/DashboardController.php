<?php

namespace App\Http\Controllers;

use App\Models\Agen;
use App\Models\DokumenJamaah;
use App\Models\Jamaah;
use App\Models\Keberangkatan;
use App\Models\Paket;
use App\Models\Pembayaran;
use App\Models\Pendaftaran;
use Illuminate\Support\Carbon;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('dashboard', [
            'stats' => $this->stats(),
            'revenueChart' => $this->revenueChart(),
            'pendaftaranTrend' => $this->pendaftaranTrend(),
            'jamaahStatus' => $this->jamaahStatusBreakdown(),
            'pembayaranStatus' => $this->pembayaranStatusBreakdown(),
            'paketPopular' => $this->paketPopular(),
            'pembayaranPending' => $this->pembayaranPending(),
            'keberangkatanTerdekat' => $this->keberangkatanTerdekat(),
            'topAgen' => $this->topAgen(),
            'dokumenStatus' => $this->dokumenStatus(),
        ]);
    }

    /**
     * @return array<string, array{label: string, value: int|float, format: string}>
     */
    private function stats(): array
    {
        $totalJamaah = Jamaah::query()->count();

        $pendaftaranAktif = Pendaftaran::query()
            ->whereIn('status', ['pending', 'confirmed', 'lunas', 'proses_dokumen', 'siap_berangkat'])
            ->count();

        $pendapatanTahunIni = (float) Pembayaran::query()
            ->where('status', 'verified')
            ->whereYear('tanggal_bayar', now()->year)
            ->sum('jumlah');

        $kebTerdekat = Keberangkatan::query()
            ->where('tanggal_berangkat', '>=', now()->toDateString())
            ->orderBy('tanggal_berangkat')
            ->value('tanggal_berangkat');

        $hariKeDeparture = $kebTerdekat
            ? max(0, (int) now()->startOfDay()->diffInDays(Carbon::parse($kebTerdekat)->startOfDay(), false))
            : 0;

        return [
            'total_jamaah' => [
                'label' => 'Total Jamaah',
                'value' => $totalJamaah,
                'format' => 'number',
            ],
            'pendaftaran_aktif' => [
                'label' => 'Pendaftaran Aktif',
                'value' => $pendaftaranAktif,
                'format' => 'number',
            ],
            'pendapatan_tahun_ini' => [
                'label' => 'Pendapatan Tahun Ini',
                'value' => $pendapatanTahunIni,
                'format' => 'currency',
            ],
            'keberangkatan_terdekat' => [
                'label' => 'Keberangkatan Terdekat (hari)',
                'value' => $hariKeDeparture,
                'format' => 'number',
            ],
        ];
    }

    /**
     * @return list<array{month: string, total: int}>
     */
    private function revenueChart(): array
    {
        $start = now()->copy()->subMonths(11)->startOfMonth();

        $totals = Pembayaran::query()
            ->where('status', 'verified')
            ->where('tanggal_bayar', '>=', $start->toDateString())
            ->get(['tanggal_bayar', 'jumlah'])
            ->groupBy(fn (Pembayaran $p) => optional($p->tanggal_bayar)->format('Y-m'))
            ->map(fn ($rows) => $rows->sum('jumlah'));

        $result = [];
        for ($i = 11; $i >= 0; $i--) {
            $point = now()->copy()->subMonths($i)->startOfMonth();
            $key = $point->format('Y-m');
            $result[] = [
                'month' => $point->translatedFormat('M Y'),
                'total' => (int) ($totals[$key] ?? 0),
            ];
        }

        return $result;
    }

    /**
     * @return list<array{month: string, pendaftaran: int, pembayaran: int}>
     */
    private function pendaftaranTrend(): array
    {
        $start = now()->copy()->subMonths(5)->startOfMonth();

        $pendaftaran = Pendaftaran::query()
            ->where('created_at', '>=', $start)
            ->get(['created_at'])
            ->groupBy(fn ($p) => $p->created_at->format('Y-m'))
            ->map->count();

        $pembayaran = Pembayaran::query()
            ->where('status', 'verified')
            ->where('tanggal_bayar', '>=', $start->toDateString())
            ->get(['tanggal_bayar'])
            ->groupBy(fn ($p) => optional($p->tanggal_bayar)->format('Y-m'))
            ->map->count();

        $result = [];
        for ($i = 5; $i >= 0; $i--) {
            $point = now()->copy()->subMonths($i)->startOfMonth();
            $key = $point->format('Y-m');
            $result[] = [
                'month' => $point->translatedFormat('M'),
                'pendaftaran' => (int) ($pendaftaran[$key] ?? 0),
                'pembayaran' => (int) ($pembayaran[$key] ?? 0),
            ];
        }

        return $result;
    }

    /**
     * @return list<array{label: string, value: int}>
     */
    private function jamaahStatusBreakdown(): array
    {
        $counts = Pendaftaran::query()
            ->selectRaw('status, COUNT(*) as total')
            ->groupBy('status')
            ->pluck('total', 'status');

        $aktif = (int) ($counts['pending'] ?? 0)
            + (int) ($counts['confirmed'] ?? 0)
            + (int) ($counts['lunas'] ?? 0)
            + (int) ($counts['proses_dokumen'] ?? 0)
            + (int) ($counts['siap_berangkat'] ?? 0);

        return [
            ['label' => 'Aktif', 'value' => $aktif],
            ['label' => 'Berangkat', 'value' => (int) ($counts['berangkat'] ?? 0)],
            ['label' => 'Selesai', 'value' => (int) ($counts['selesai'] ?? 0)],
            ['label' => 'Batal', 'value' => (int) ($counts['cancelled'] ?? 0)],
        ];
    }

    /**
     * @return list<array{label: string, value: int}>
     */
    private function pembayaranStatusBreakdown(): array
    {
        $counts = Pembayaran::query()
            ->selectRaw('status, COUNT(*) as total')
            ->groupBy('status')
            ->pluck('total', 'status');

        return [
            ['label' => 'Pending', 'value' => (int) ($counts['pending'] ?? 0)],
            ['label' => 'Verified', 'value' => (int) ($counts['verified'] ?? 0)],
            ['label' => 'Rejected', 'value' => (int) ($counts['rejected'] ?? 0)],
        ];
    }

    /**
     * @return list<array{nama: string, jumlah: int}>
     */
    private function paketPopular(): array
    {
        return Paket::query()
            ->withCount('pendaftaran')
            ->orderByDesc('pendaftaran_count')
            ->take(5)
            ->get(['id', 'nama_paket'])
            ->map(fn (Paket $p): array => [
                'nama' => $p->nama_paket,
                'jumlah' => (int) $p->pendaftaran_count,
            ])
            ->all();
    }

    /**
     * @return list<array{nama: string, paket: string, jumlah: float, tanggal: string}>
     */
    private function pembayaranPending(): array
    {
        return Pembayaran::query()
            ->with('pendaftaran.jamaah:id,nama_lengkap', 'pendaftaran.paket:id,nama_paket')
            ->where('status', 'pending')
            ->orderByDesc('tanggal_bayar')
            ->limit(5)
            ->get()
            ->map(fn (Pembayaran $p): array => [
                'nama' => $p->pendaftaran?->jamaah?->nama_lengkap ?? '-',
                'paket' => $p->pendaftaran?->paket?->nama_paket ?? '-',
                'jumlah' => (float) $p->jumlah,
                'tanggal' => optional($p->tanggal_bayar)->format('Y-m-d') ?? '',
            ])
            ->all();
    }

    /**
     * @return list<array{nama: string, tanggal: string, jamaah: int}>
     */
    private function keberangkatanTerdekat(): array
    {
        return Keberangkatan::query()
            ->withCount('pendaftaran')
            ->where('tanggal_berangkat', '>=', now()->toDateString())
            ->orderBy('tanggal_berangkat')
            ->limit(5)
            ->get()
            ->map(fn (Keberangkatan $k): array => [
                'nama' => $k->nama_grup,
                'tanggal' => optional($k->tanggal_berangkat)->format('Y-m-d') ?? '',
                'jamaah' => (int) $k->pendaftaran_count,
            ])
            ->all();
    }

    /**
     * @return list<array{nama: string, jumlah_pendaftaran: int, total_komisi: float}>
     */
    private function topAgen(): array
    {
        return Agen::query()
            ->withCount('pendaftaran')
            ->orderByDesc('pendaftaran_count')
            ->take(5)
            ->get()
            ->map(function (Agen $a): array {
                $total = (float) $a->pendaftaran()
                    ->whereIn('status', ['confirmed', 'lunas', 'proses_dokumen', 'siap_berangkat', 'berangkat', 'selesai'])
                    ->sum('total_harga');

                return [
                    'nama' => $a->nama,
                    'jumlah_pendaftaran' => (int) $a->pendaftaran_count,
                    'total_komisi' => round($total * (float) $a->komisi_persen / 100, 2),
                ];
            })
            ->all();
    }

    /**
     * @return list<array{label: string, value: int}>
     */
    private function dokumenStatus(): array
    {
        $counts = DokumenJamaah::query()
            ->selectRaw('status, COUNT(*) as total')
            ->groupBy('status')
            ->pluck('total', 'status');

        return [
            ['label' => 'Belum Upload', 'value' => (int) ($counts['belum_upload'] ?? 0)],
            ['label' => 'Diupload', 'value' => (int) ($counts['diupload'] ?? 0)],
            ['label' => 'Diverifikasi', 'value' => (int) ($counts['diverifikasi'] ?? 0)],
            ['label' => 'Ditolak', 'value' => (int) ($counts['ditolak'] ?? 0)],
        ];
    }
}

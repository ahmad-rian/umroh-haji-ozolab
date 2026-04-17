<?php

namespace App\Http\Controllers;

use App\Models\DokumenJamaah;
use App\Models\Jamaah;
use App\Models\Keberangkatan;
use App\Models\Pembayaran;
use App\Models\Pendaftaran;
use App\Models\PerlengkapanJamaah;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class LaporanController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('laporan/index');
    }

    public function jamaah(Request $request): Response|StreamedResponse
    {
        $query = Jamaah::query()
            ->with('pendaftaran.keberangkatan')
            ->latest();

        if ($search = $request->string('q')->toString()) {
            $query->where(function ($q) use ($search): void {
                $q->where('nama_lengkap', 'like', "%{$search}%")
                    ->orWhere('kode_jamaah', 'like', "%{$search}%");
            });
        }

        if ($keberangkatanId = $request->string('keberangkatan_id')->toString()) {
            $query->whereHas(
                'pendaftaran',
                fn ($q) => $q->where('keberangkatan_id', $keberangkatanId),
            );
        }

        if ($request->boolean('export')) {
            return $this->streamCsv(
                'laporan-jamaah.csv',
                ['Kode', 'Nama Lengkap', 'NIK', 'Jenis Kelamin', 'Tanggal Lahir', 'Kota', 'WhatsApp'],
                $query->cursor(),
                fn (Jamaah $j): array => [
                    $j->kode_jamaah,
                    $j->nama_lengkap,
                    $j->nik,
                    $j->jenis_kelamin,
                    optional($j->tanggal_lahir)->format('Y-m-d'),
                    $j->kabupaten,
                    $j->whatsapp,
                ],
            );
        }

        return Inertia::render('laporan/jamaah', [
            'jamaah' => $query->paginate(25)->withQueryString(),
            'filters' => [
                'q' => $request->string('q')->toString(),
                'keberangkatan_id' => $request->string('keberangkatan_id')->toString(),
            ],
            'keberangkatanOptions' => Keberangkatan::query()
                ->orderByDesc('tanggal_berangkat')
                ->get(['id', 'nama_grup', 'kode_keberangkatan']),
        ]);
    }

    public function keuangan(Request $request): Response|StreamedResponse
    {
        $from = $request->string('from')->toString() ?: now()->startOfMonth()->format('Y-m-d');
        $to = $request->string('to')->toString() ?: now()->endOfMonth()->format('Y-m-d');

        $pembayaranQuery = Pembayaran::query()
            ->with('pendaftaran.jamaah:id,nama_lengkap,kode_jamaah', 'pendaftaran.paket:id,nama_paket')
            ->where('status', 'verified')
            ->whereBetween('tanggal_bayar', [$from, $to])
            ->orderByDesc('tanggal_bayar');

        if ($request->boolean('export')) {
            return $this->streamCsv(
                'laporan-keuangan.csv',
                ['Kode Pembayaran', 'Tanggal', 'Nama Jamaah', 'Paket', 'Tipe', 'Metode', 'Jumlah'],
                $pembayaranQuery->cursor(),
                fn (Pembayaran $p): array => [
                    $p->kode_pembayaran,
                    optional($p->tanggal_bayar)->format('Y-m-d'),
                    $p->pendaftaran?->jamaah?->nama_lengkap,
                    $p->pendaftaran?->paket?->nama_paket,
                    $p->tipe,
                    $p->metode,
                    $p->jumlah,
                ],
            );
        }

        $totalPemasukan = (clone $pembayaranQuery)->sum('jumlah');
        $totalPiutang = Pendaftaran::query()
            ->whereIn('status', ['confirmed', 'proses_dokumen', 'siap_berangkat'])
            ->sum('sisa_tagihan');

        return Inertia::render('laporan/keuangan', [
            'pembayaran' => $pembayaranQuery->paginate(25)->withQueryString(),
            'filters' => ['from' => $from, 'to' => $to],
            'summary' => [
                'total_pemasukan' => (float) $totalPemasukan,
                'total_piutang' => (float) $totalPiutang,
            ],
        ]);
    }

    public function keberangkatan(Request $request): Response|StreamedResponse
    {
        $query = Keberangkatan::query()
            ->withCount('pendaftaran')
            ->with('paket:id,nama_paket')
            ->orderByDesc('tanggal_berangkat');

        if ($status = $request->string('status')->toString()) {
            $query->where('status', $status);
        }

        if ($request->boolean('export')) {
            return $this->streamCsv(
                'laporan-keberangkatan.csv',
                ['Kode', 'Nama Grup', 'Paket', 'Tgl Berangkat', 'Tgl Pulang', 'Kuota', 'Terdaftar', 'Status'],
                $query->cursor(),
                fn (Keberangkatan $k): array => [
                    $k->kode_keberangkatan,
                    $k->nama_grup,
                    $k->paket?->nama_paket,
                    optional($k->tanggal_berangkat)->format('Y-m-d'),
                    optional($k->tanggal_pulang)->format('Y-m-d'),
                    $k->kuota,
                    $k->pendaftaran_count,
                    $k->status,
                ],
            );
        }

        return Inertia::render('laporan/keberangkatan', [
            'keberangkatan' => $query->paginate(25)->withQueryString(),
            'filters' => ['status' => $request->string('status')->toString()],
        ]);
    }

    public function dokumen(Request $request): Response|StreamedResponse
    {
        $query = DokumenJamaah::query()
            ->with('jamaah:id,nama_lengkap,kode_jamaah')
            ->latest();

        if ($status = $request->string('status')->toString()) {
            $query->where('status', $status);
        }

        if ($request->boolean('export')) {
            return $this->streamCsv(
                'laporan-dokumen.csv',
                ['Jamaah', 'Kode', 'Tipe Dokumen', 'Status', 'Tanggal'],
                $query->cursor(),
                fn (DokumenJamaah $d): array => [
                    $d->jamaah?->nama_lengkap,
                    $d->jamaah?->kode_jamaah,
                    $d->tipe_dokumen,
                    $d->status,
                    optional($d->created_at)->format('Y-m-d'),
                ],
            );
        }

        return Inertia::render('laporan/dokumen', [
            'dokumen' => $query->paginate(25)->withQueryString(),
            'filters' => ['status' => $request->string('status')->toString()],
        ]);
    }

    public function perlengkapan(Request $request): Response|StreamedResponse
    {
        $query = PerlengkapanJamaah::query()
            ->with([
                'perlengkapan:id,nama_item',
                'jamaah:id,nama_lengkap,kode_jamaah',
                'keberangkatan:id,nama_grup',
            ])
            ->latest();

        if ($status = $request->string('status')->toString()) {
            $query->where('status', $status);
        }

        if ($request->boolean('export')) {
            return $this->streamCsv(
                'laporan-perlengkapan.csv',
                ['Jamaah', 'Kode', 'Item', 'Qty', 'Status', 'Tanggal Distribusi', 'Keberangkatan'],
                $query->cursor(),
                fn (PerlengkapanJamaah $p): array => [
                    $p->jamaah?->nama_lengkap,
                    $p->jamaah?->kode_jamaah,
                    $p->perlengkapan?->nama_item,
                    $p->qty,
                    $p->status,
                    optional($p->tanggal_distribusi)->format('Y-m-d'),
                    $p->keberangkatan?->nama_grup,
                ],
            );
        }

        return Inertia::render('laporan/perlengkapan', [
            'distribusi' => $query->paginate(25)->withQueryString(),
            'filters' => ['status' => $request->string('status')->toString()],
        ]);
    }

    public function manifest(Keberangkatan $keberangkatan): Response
    {
        $keberangkatan->load([
            'paket:id,nama_paket',
            'pembimbing:id,nama',
            'pendaftaran.jamaah',
        ]);

        return Inertia::render('laporan/manifest', [
            'keberangkatan' => $keberangkatan,
        ]);
    }

    /**
     * @param  array<int, string>  $headers
     * @param  iterable<mixed>  $rows
     * @param  \Closure(mixed): array<int, mixed>  $map
     */
    protected function streamCsv(string $filename, array $headers, iterable $rows, \Closure $map): StreamedResponse
    {
        $safeName = Str::slug(pathinfo($filename, PATHINFO_FILENAME)).'.csv';

        return response()->streamDownload(function () use ($headers, $rows, $map): void {
            $out = fopen('php://output', 'w');
            fputs($out, "\xEF\xBB\xBF");
            fputcsv($out, $headers);
            foreach ($rows as $row) {
                fputcsv($out, $map($row));
            }
            fclose($out);
        }, $safeName, [
            'Content-Type' => 'text/csv; charset=UTF-8',
        ]);
    }
}

<?php

namespace App\Http\Controllers;

use App\Http\Requests\PendaftaranRequest;
use App\Models\Jamaah;
use App\Models\Keberangkatan;
use App\Models\Layanan;
use App\Models\Paket;
use App\Models\Pendaftaran;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class PendaftaranController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Pendaftaran::query()
            ->with([
                'jamaah:id,slug,nama_lengkap,kode_jamaah,whatsapp',
                'paket:id,nama_paket,jenis',
                'keberangkatan:id,nama_grup,kode_keberangkatan',
            ])
            ->latest();

        if ($status = $request->string('status')->toString()) {
            $query->where('status', $status);
        }

        if ($q = $request->string('q')->toString()) {
            $query->where(function ($query) use ($q): void {
                $query->where('nomor_pendaftaran', 'like', "%{$q}%")
                    ->orWhereHas('jamaah', function ($jq) use ($q): void {
                        $jq->where('nama_lengkap', 'like', "%{$q}%")
                            ->orWhere('kode_jamaah', 'like', "%{$q}%");
                    });
            });
        }

        return Inertia::render('pendaftaran/index', [
            'pendaftaran' => $query->paginate(15)->withQueryString(),
            'filters' => [
                'q' => $request->string('q')->toString(),
                'status' => $request->string('status')->toString(),
            ],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('pendaftaran/create', [
            'jamaahOptions' => $this->jamaahOptions(),
            'paketOptions' => $this->paketOptions(),
            'keberangkatanOptions' => $this->keberangkatanOptions(),
            'layananOptions' => $this->layananOptions(),
        ]);
    }

    public function store(PendaftaranRequest $request): RedirectResponse
    {
        $pendaftaran = DB::transaction(function () use ($request): Pendaftaran {
            $data = $request->validated();
            unset($data['layanan']);

            $data['created_by'] = $request->user()?->id;

            $pendaftaran = Pendaftaran::create($data);

            $this->syncLayanan($pendaftaran, $request->input('layanan', []));

            return $pendaftaran;
        });

        return redirect()
            ->route('pendaftaran.show', $pendaftaran)
            ->with('success', "Pendaftaran {$pendaftaran->nomor_pendaftaran} berhasil dibuat.");
    }

    public function show(Pendaftaran $pendaftaran): Response
    {
        $pendaftaran->load([
            'jamaah',
            'paket',
            'keberangkatan',
            'layanan',
            'pembayaran' => fn ($q) => $q->orderByDesc('tanggal_bayar'),
        ]);

        $whatsappLink = null;
        if ($pendaftaran->jamaah?->whatsapp) {
            $phone = preg_replace('/\D/', '', $pendaftaran->jamaah->whatsapp);
            $whatsappLink = 'https://wa.me/'.$phone.'?text='.urlencode($pendaftaran->generateWhatsappMessage());
        }

        return Inertia::render('pendaftaran/show', [
            'pendaftaran' => $pendaftaran,
            'whatsappLink' => $whatsappLink,
        ]);
    }

    public function edit(Pendaftaran $pendaftaran): Response
    {
        $pendaftaran->load('layanan');

        return Inertia::render('pendaftaran/edit', [
            'pendaftaran' => $pendaftaran,
            'jamaahOptions' => $this->jamaahOptions(),
            'paketOptions' => $this->paketOptions(),
            'keberangkatanOptions' => $this->keberangkatanOptions(),
            'layananOptions' => $this->layananOptions(),
        ]);
    }

    public function update(PendaftaranRequest $request, Pendaftaran $pendaftaran): RedirectResponse
    {
        DB::transaction(function () use ($request, $pendaftaran): void {
            $data = $request->validated();
            unset($data['layanan']);

            $pendaftaran->update($data);

            $this->syncLayanan($pendaftaran, $request->input('layanan', []));
        });

        return redirect()
            ->route('pendaftaran.show', $pendaftaran)
            ->with('success', 'Pendaftaran berhasil diperbarui.');
    }

    public function destroy(Pendaftaran $pendaftaran): RedirectResponse
    {
        $pendaftaran->delete();

        return redirect()
            ->route('pendaftaran.index')
            ->with('success', 'Pendaftaran diarsipkan.');
    }

    /**
     * @return list<array{id: string, label: string, whatsapp: string|null}>
     */
    private function jamaahOptions(): array
    {
        return Jamaah::query()
            ->orderBy('nama_lengkap')
            ->get(['id', 'nama_lengkap', 'kode_jamaah', 'whatsapp'])
            ->map(fn (Jamaah $j): array => [
                'id' => $j->id,
                'label' => "{$j->nama_lengkap} ({$j->kode_jamaah})",
                'whatsapp' => $j->whatsapp,
            ])
            ->all();
    }

    /**
     * @return list<array{id: string, label: string, jenis: string, harga_quad: float, harga_triple: float, harga_double: float, harga_single: float}>
     */
    private function paketOptions(): array
    {
        return Paket::query()
            ->where('is_active', true)
            ->orderBy('nama_paket')
            ->get(['id', 'nama_paket', 'jenis', 'harga_quad', 'harga_triple', 'harga_double', 'harga_single'])
            ->map(fn (Paket $p): array => [
                'id' => $p->id,
                'label' => $p->nama_paket,
                'jenis' => $p->jenis,
                'harga_quad' => (float) $p->harga_quad,
                'harga_triple' => (float) $p->harga_triple,
                'harga_double' => (float) $p->harga_double,
                'harga_single' => (float) $p->harga_single,
            ])
            ->all();
    }

    /**
     * @return list<array{id: string, label: string, kode: string, tanggal_berangkat: string|null}>
     */
    private function keberangkatanOptions(): array
    {
        return Keberangkatan::query()
            ->whereIn('status', ['draft', 'open'])
            ->orderBy('tanggal_berangkat')
            ->get(['id', 'nama_grup', 'kode_keberangkatan', 'tanggal_berangkat'])
            ->map(fn (Keberangkatan $k): array => [
                'id' => $k->id,
                'label' => "{$k->nama_grup} ({$k->kode_keberangkatan})",
                'kode' => $k->kode_keberangkatan,
                'tanggal_berangkat' => $k->tanggal_berangkat?->format('Y-m-d'),
            ])
            ->all();
    }

    /**
     * @return list<array{id: string, label: string, kategori: string, satuan: string|null, harga_default: float}>
     */
    private function layananOptions(): array
    {
        return Layanan::query()
            ->where('is_active', true)
            ->orderBy('kategori')
            ->orderBy('nama')
            ->get(['id', 'nama', 'kategori', 'harga_default', 'satuan'])
            ->map(fn (Layanan $l): array => [
                'id' => $l->id,
                'label' => $l->nama,
                'kategori' => $l->kategori,
                'satuan' => $l->satuan,
                'harga_default' => (float) $l->harga_default,
            ])
            ->all();
    }

    /**
     * @param  list<array{id: string, harga?: float|int|string|null, qty?: int|string|null, catatan?: string|null}>  $layanan
     */
    private function syncLayanan(Pendaftaran $pendaftaran, array $layanan): void
    {
        $sync = [];
        foreach ($layanan as $row) {
            if (empty($row['id'])) {
                continue;
            }
            $sync[$row['id']] = [
                'harga' => (float) ($row['harga'] ?? 0),
                'qty' => (int) ($row['qty'] ?? 1),
                'catatan' => $row['catatan'] ?? null,
            ];
        }
        $pendaftaran->layanan()->sync($sync);

        $hargaLayanan = collect($sync)->sum(fn (array $pivot) => $pivot['harga'] * $pivot['qty']);
        $pendaftaran->harga_layanan = $hargaLayanan;
        $pendaftaran->recalculate();
        $pendaftaran->save();
    }
}

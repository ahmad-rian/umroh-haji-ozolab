<?php

namespace App\Http\Controllers;

use App\Http\Requests\PembayaranRequest;
use App\Models\Pembayaran;
use App\Models\Pendaftaran;
use App\Support\ImageStorage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PembayaranController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Pembayaran::query()
            ->with([
                'pendaftaran:id,slug,nomor_pendaftaran,jamaah_id',
                'pendaftaran.jamaah:id,nama_lengkap',
            ])
            ->latest();

        if ($status = $request->string('status')->toString()) {
            $query->where('status', $status);
        }

        if ($tipe = $request->string('tipe')->toString()) {
            $query->where('tipe', $tipe);
        }

        if ($q = $request->string('q')->toString()) {
            $query->where(function ($query) use ($q): void {
                $query->where('kode_pembayaran', 'like', "%{$q}%")
                    ->orWhereHas('pendaftaran', function ($query) use ($q): void {
                        $query->where('nomor_pendaftaran', 'like', "%{$q}%")
                            ->orWhereHas('jamaah', function ($query) use ($q): void {
                                $query->where('nama_lengkap', 'like', "%{$q}%");
                            });
                    });
            });
        }

        return Inertia::render('pembayaran/index', [
            'pembayaran' => $query->paginate(15)->withQueryString(),
            'filters' => [
                'q' => $request->string('q')->toString(),
                'status' => $request->string('status')->toString(),
                'tipe' => $request->string('tipe')->toString(),
            ],
        ]);
    }

    public function create(Request $request): Response
    {
        return Inertia::render('pembayaran/create', [
            'pendaftaranOptions' => $this->pendaftaranOptions(),
        ]);
    }

    public function store(PembayaranRequest $request): RedirectResponse
    {
        $data = $request->validated();

        if ($request->hasFile('bukti_bayar')) {
            $data['bukti_bayar'] = ImageStorage::store($request->file('bukti_bayar'), 'pembayaran');
        } else {
            unset($data['bukti_bayar']);
        }

        $pembayaran = Pembayaran::create($data);

        return redirect()
            ->route('pembayaran.show', $pembayaran)
            ->with('success', "Pembayaran {$pembayaran->kode_pembayaran} berhasil ditambahkan.");
    }

    public function show(Pembayaran $pembayaran): Response
    {
        $pembayaran->load([
            'pendaftaran.jamaah',
            'pendaftaran.paket',
            'verifier',
        ]);

        $whatsappLink = null;
        if ($pembayaran->status === 'verified') {
            $jamaah = $pembayaran->pendaftaran?->jamaah;
            if ($jamaah?->whatsapp) {
                $message = $pembayaran->generateWhatsappConfirmation();
                $phone = preg_replace('/\D/', '', $jamaah->whatsapp);
                $whatsappLink = "https://wa.me/{$phone}?text=".urlencode($message);
            }
        }

        return Inertia::render('pembayaran/show', [
            'pembayaran' => $pembayaran,
            'whatsappLink' => $whatsappLink,
        ]);
    }

    public function edit(Pembayaran $pembayaran): Response
    {
        $pembayaran->load('pendaftaran');

        return Inertia::render('pembayaran/edit', [
            'pembayaran' => $pembayaran,
            'pendaftaranOptions' => $this->pendaftaranOptions(),
        ]);
    }

    public function update(PembayaranRequest $request, Pembayaran $pembayaran): RedirectResponse
    {
        $data = $request->validated();

        if ($request->hasFile('bukti_bayar')) {
            $data['bukti_bayar'] = ImageStorage::replace($pembayaran->bukti_bayar, $request->file('bukti_bayar'), 'pembayaran');
        } else {
            unset($data['bukti_bayar']);
        }

        $pembayaran->update($data);

        return redirect()
            ->route('pembayaran.show', $pembayaran)
            ->with('success', 'Pembayaran berhasil diperbarui.');
    }

    public function destroy(Pembayaran $pembayaran): RedirectResponse
    {
        $pembayaran->delete();

        return redirect()
            ->route('pembayaran.index')
            ->with('success', 'Pembayaran dipindahkan ke arsip.');
    }

    public function verify(Pembayaran $pembayaran): RedirectResponse
    {
        $pembayaran->update([
            'status' => 'verified',
            'verified_by' => auth()->id(),
            'verified_at' => now(),
        ]);

        $pembayaran->pendaftaran->recalculateTerbayar();

        return redirect()
            ->back()
            ->with('success', "Pembayaran {$pembayaran->kode_pembayaran} berhasil diverifikasi.");
    }

    public function reject(Request $request, Pembayaran $pembayaran): RedirectResponse
    {
        $request->validate([
            'alasan_reject' => ['required', 'string'],
        ]);

        $pembayaran->update([
            'status' => 'rejected',
            'alasan_reject' => $request->input('alasan_reject'),
        ]);

        return redirect()
            ->back()
            ->with('success', "Pembayaran {$pembayaran->kode_pembayaran} ditolak.");
    }

    /**
     * @return list<array{id: string, label: string, sisa: float}>
     */
    private function pendaftaranOptions(): array
    {
        return Pendaftaran::query()
            ->with('jamaah:id,nama_lengkap,kode_jamaah,whatsapp')
            ->get(['id', 'nomor_pendaftaran', 'jamaah_id', 'total_harga', 'sisa_tagihan'])
            ->map(fn (Pendaftaran $p): array => [
                'id' => $p->id,
                'label' => "{$p->nomor_pendaftaran} - {$p->jamaah?->nama_lengkap} (Sisa: Rp ".number_format((float) $p->sisa_tagihan, 0, ',', '.').')',
                'sisa' => (float) $p->sisa_tagihan,
            ])
            ->all();
    }
}

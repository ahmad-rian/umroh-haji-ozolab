<?php

namespace App\Http\Controllers;

use App\Http\Requests\DokumenJamaahRequest;
use App\Models\DokumenJamaah;
use App\Models\Jamaah;
use App\Models\Pendaftaran;
use App\Support\ImageStorage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DokumenJamaahController extends Controller
{
    public function index(Request $request): Response
    {
        $query = DokumenJamaah::query()
            ->with('jamaah:id,slug,nama_lengkap,kode_jamaah,whatsapp')
            ->latest();

        if ($tipe = $request->string('tipe_dokumen')->toString()) {
            $query->where('tipe_dokumen', $tipe);
        }

        if ($status = $request->string('status')->toString()) {
            $query->where('status', $status);
        }

        if ($q = $request->string('q')->toString()) {
            $query->where(function ($query) use ($q): void {
                $query->where('nomor_dokumen', 'like', "%{$q}%")
                    ->orWhereHas('jamaah', function ($query) use ($q): void {
                        $query->where('nama_lengkap', 'like', "%{$q}%")
                            ->orWhere('kode_jamaah', 'like', "%{$q}%");
                    });
            });
        }

        return Inertia::render('dokumen/index', [
            'dokumen' => $query->paginate(15)->withQueryString(),
            'filters' => [
                'q' => $request->string('q')->toString(),
                'tipe_dokumen' => $request->string('tipe_dokumen')->toString(),
                'status' => $request->string('status')->toString(),
            ],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('dokumen/create', [
            'jamaahOptions' => $this->jamaahOptions(),
            'pendaftaranOptions' => $this->pendaftaranOptions(),
        ]);
    }

    public function store(DokumenJamaahRequest $request): RedirectResponse
    {
        $data = $request->validated();

        if ($request->hasFile('file')) {
            $data['file_path'] = ImageStorage::store($request->file('file'), 'dokumen');
            $data['status'] = 'diupload';
        } else {
            $data['status'] = 'belum_upload';
        }

        unset($data['file']);

        $dokumen = DokumenJamaah::create($data);

        return redirect()
            ->route('dokumen.show', $dokumen)
            ->with('success', 'Dokumen berhasil ditambahkan.');
    }

    public function show(DokumenJamaah $dokumen): Response
    {
        $dokumen->load('jamaah', 'pendaftaran');

        $whatsappLink = null;
        $jamaah = $dokumen->jamaah;
        if ($jamaah?->whatsapp) {
            $message = "Assalamualaikum {$jamaah->nama_lengkap}, kami mengingatkan untuk melengkapi dokumen yang diperlukan untuk proses umroh/haji Anda. Jazakallahu khairan.";
            $phone = preg_replace('/\D/', '', $jamaah->whatsapp);
            $whatsappLink = "https://wa.me/{$phone}?text=".urlencode($message);
        }

        return Inertia::render('dokumen/show', [
            'dokumen' => $dokumen,
            'whatsappLink' => $whatsappLink,
        ]);
    }

    public function edit(DokumenJamaah $dokumen): Response
    {
        $dokumen->load('jamaah', 'pendaftaran');

        return Inertia::render('dokumen/edit', [
            'dokumen' => $dokumen,
            'jamaahOptions' => $this->jamaahOptions(),
            'pendaftaranOptions' => $this->pendaftaranOptions(),
        ]);
    }

    public function update(DokumenJamaahRequest $request, DokumenJamaah $dokumen): RedirectResponse
    {
        $data = $request->validated();

        if ($request->hasFile('file')) {
            $data['file_path'] = ImageStorage::replace($dokumen->file_path, $request->file('file'), 'dokumen');
        }

        unset($data['file']);

        $dokumen->update($data);

        return redirect()
            ->route('dokumen.show', $dokumen)
            ->with('success', 'Dokumen berhasil diperbarui.');
    }

    public function destroy(DokumenJamaah $dokumen): RedirectResponse
    {
        $dokumen->delete();

        return redirect()
            ->route('dokumen.index')
            ->with('success', 'Dokumen dipindahkan ke arsip.');
    }

    public function verify(DokumenJamaah $dokumen): RedirectResponse
    {
        $dokumen->update(['status' => 'diverifikasi']);

        return redirect()
            ->back()
            ->with('success', 'Dokumen berhasil diverifikasi.');
    }

    public function reject(Request $request, DokumenJamaah $dokumen): RedirectResponse
    {
        $request->validate([
            'catatan' => ['required', 'string'],
        ]);

        $dokumen->update([
            'status' => 'ditolak',
            'catatan' => $request->input('catatan'),
        ]);

        return redirect()
            ->back()
            ->with('success', 'Dokumen ditolak.');
    }

    /**
     * @return list<array{id: string, label: string}>
     */
    private function jamaahOptions(): array
    {
        return Jamaah::query()
            ->orderBy('nama_lengkap')
            ->limit(200)
            ->get(['id', 'nama_lengkap', 'kode_jamaah'])
            ->map(fn (Jamaah $j): array => [
                'id' => $j->id,
                'label' => "{$j->nama_lengkap} ({$j->kode_jamaah})",
            ])
            ->all();
    }

    /**
     * @return list<array{id: string, label: string}>
     */
    private function pendaftaranOptions(): array
    {
        return Pendaftaran::query()
            ->with('jamaah:id,nama_lengkap')
            ->get(['id', 'nomor_pendaftaran', 'jamaah_id'])
            ->map(fn (Pendaftaran $p): array => [
                'id' => $p->id,
                'label' => "{$p->nomor_pendaftaran} - {$p->jamaah?->nama_lengkap}",
            ])
            ->all();
    }
}

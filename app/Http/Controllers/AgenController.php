<?php

namespace App\Http\Controllers;

use App\Http\Requests\AgenRequest;
use App\Models\Agen;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AgenController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Agen::query()
            ->withCount('pendaftaran')
            ->latest();

        if ($search = $request->string('q')->toString()) {
            $query->where(function ($q) use ($search): void {
                $q->where('nama', 'like', "%{$search}%")
                    ->orWhere('kode_referral', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%");
            });
        }

        return Inertia::render('agen/index', [
            'agen' => $query->paginate(15)->withQueryString(),
            'filters' => [
                'q' => $request->string('q')->toString(),
            ],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('agen/create');
    }

    public function store(AgenRequest $request): RedirectResponse
    {
        $data = $request->validated();
        $data['is_active'] = (bool) ($data['is_active'] ?? true);

        $agen = Agen::create($data);

        return redirect()
            ->route('agen.show', $agen)
            ->with('success', "Agen {$agen->nama} berhasil ditambahkan.");
    }

    public function show(Agen $agen): Response
    {
        $agen->loadCount('pendaftaran');

        $pendaftaranList = $agen->pendaftaran()
            ->with(['jamaah:id,slug,nama_lengkap,kode_jamaah', 'paket:id,nama_paket'])
            ->latest()
            ->paginate(15, ['*'], 'pendaftaran_page');

        $totalKomisi = $agen->pendaftaran()
            ->whereIn('status', ['confirmed', 'lunas', 'proses_dokumen', 'siap_berangkat', 'berangkat', 'selesai'])
            ->sum('total_harga');

        $komisiAmount = (float) $totalKomisi * (float) $agen->komisi_persen / 100;

        return Inertia::render('agen/show', [
            'agen' => $agen,
            'pendaftaran' => $pendaftaranList,
            'totalKomisi' => round($komisiAmount, 2),
            'totalPendapatan' => (float) $totalKomisi,
        ]);
    }

    public function edit(Agen $agen): Response
    {
        return Inertia::render('agen/edit', [
            'agen' => $agen,
        ]);
    }

    public function update(AgenRequest $request, Agen $agen): RedirectResponse
    {
        $data = $request->validated();
        $data['is_active'] = (bool) ($data['is_active'] ?? true);

        $agen->update($data);

        return redirect()
            ->route('agen.show', $agen)
            ->with('success', 'Data agen berhasil diperbarui.');
    }

    public function destroy(Agen $agen): RedirectResponse
    {
        $agen->delete();

        return redirect()
            ->route('agen.index')
            ->with('success', 'Agen diarsipkan.');
    }
}

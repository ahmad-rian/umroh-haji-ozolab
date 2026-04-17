<?php

namespace App\Http\Controllers;

use App\Http\Requests\PerlengkapanRequest;
use App\Models\Jamaah;
use App\Models\Keberangkatan;
use App\Models\Perlengkapan;
use App\Models\PerlengkapanJamaah;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PerlengkapanController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Perlengkapan::query()->latest();

        if ($search = $request->string('q')->toString()) {
            $query->where('nama_item', 'like', "%{$search}%");
        }

        if ($request->has('is_active') && $request->string('is_active')->toString() !== '') {
            $query->where('is_active', $request->boolean('is_active'));
        }

        return Inertia::render('perlengkapan/index', [
            'perlengkapan' => $query->paginate(15)->withQueryString(),
            'filters' => [
                'q' => $request->string('q')->toString(),
                'is_active' => $request->string('is_active')->toString(),
            ],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('perlengkapan/create');
    }

    public function store(PerlengkapanRequest $request): RedirectResponse
    {
        $data = $request->validated();
        $data['is_active'] = (bool) ($data['is_active'] ?? true);

        $perlengkapan = Perlengkapan::create($data);

        return redirect()
            ->route('perlengkapan.show', $perlengkapan)
            ->with('success', "Perlengkapan {$perlengkapan->nama_item} berhasil dibuat.");
    }

    public function show(Perlengkapan $perlengkapan): Response
    {
        $distribusi = PerlengkapanJamaah::query()
            ->where('perlengkapan_id', $perlengkapan->id)
            ->with(['jamaah:id,slug,nama_lengkap,kode_jamaah', 'keberangkatan:id,nama_grup,kode_keberangkatan'])
            ->latest()
            ->paginate(15, ['*'], 'distribusi_page');

        $jamaahOptions = Jamaah::query()
            ->orderBy('nama_lengkap')
            ->get(['id', 'nama_lengkap', 'kode_jamaah'])
            ->map(fn (Jamaah $j): array => [
                'id' => $j->id,
                'label' => "{$j->nama_lengkap} ({$j->kode_jamaah})",
            ])
            ->all();

        $keberangkatanOptions = Keberangkatan::query()
            ->orderByDesc('tanggal_berangkat')
            ->get(['id', 'nama_grup', 'kode_keberangkatan'])
            ->map(fn (Keberangkatan $k): array => [
                'id' => $k->id,
                'label' => "{$k->nama_grup} ({$k->kode_keberangkatan})",
            ])
            ->all();

        return Inertia::render('perlengkapan/show', [
            'perlengkapan' => $perlengkapan,
            'distribusi' => $distribusi,
            'jamaahOptions' => $jamaahOptions,
            'keberangkatanOptions' => $keberangkatanOptions,
        ]);
    }

    public function edit(Perlengkapan $perlengkapan): Response
    {
        return Inertia::render('perlengkapan/edit', [
            'perlengkapan' => $perlengkapan,
        ]);
    }

    public function update(PerlengkapanRequest $request, Perlengkapan $perlengkapan): RedirectResponse
    {
        $data = $request->validated();
        $data['is_active'] = (bool) ($data['is_active'] ?? true);

        $perlengkapan->update($data);

        return redirect()
            ->route('perlengkapan.show', $perlengkapan)
            ->with('success', 'Perlengkapan berhasil diperbarui.');
    }

    public function destroy(Perlengkapan $perlengkapan): RedirectResponse
    {
        $perlengkapan->delete();

        return redirect()
            ->route('perlengkapan.index')
            ->with('success', 'Perlengkapan diarsipkan.');
    }

    public function distribusi(Request $request, Perlengkapan $perlengkapan): RedirectResponse
    {
        $validated = $request->validate([
            'jamaah_id' => ['required', 'exists:jamaah,id'],
            'keberangkatan_id' => ['nullable', 'exists:keberangkatan,id'],
            'qty' => ['required', 'integer', 'min:1'],
            'status' => ['required', 'in:belum_diterima,diterima'],
            'tanggal_distribusi' => ['nullable', 'date'],
            'catatan' => ['nullable', 'string'],
        ]);

        $validated['perlengkapan_id'] = $perlengkapan->id;

        PerlengkapanJamaah::create($validated);

        return redirect()
            ->route('perlengkapan.show', $perlengkapan)
            ->with('success', 'Distribusi perlengkapan berhasil dicatat.');
    }
}

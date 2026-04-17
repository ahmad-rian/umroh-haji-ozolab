<?php

namespace App\Http\Controllers;

use App\Http\Requests\PenerbanganRequest;
use App\Models\Keberangkatan;
use App\Models\Penerbangan;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PenerbanganController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Penerbangan::query()
            ->with('keberangkatan:id,slug,nama_grup,kode_keberangkatan')
            ->latest();

        if ($tipe = $request->string('tipe')->toString()) {
            $query->where('tipe', $tipe);
        }

        if ($keberangkatanId = $request->string('keberangkatan_id')->toString()) {
            $query->where('keberangkatan_id', $keberangkatanId);
        }

        if ($q = $request->string('q')->toString()) {
            $query->where(function ($builder) use ($q): void {
                $builder->where('nomor_penerbangan', 'like', "%{$q}%")
                    ->orWhere('maskapai', 'like', "%{$q}%")
                    ->orWhere('rute', 'like', "%{$q}%");
            });
        }

        return Inertia::render('penerbangan/index', [
            'penerbangan' => $query->paginate(15)->withQueryString(),
            'filters' => [
                'q' => $request->string('q')->toString(),
                'tipe' => $request->string('tipe')->toString(),
            ],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('penerbangan/create', [
            'keberangkatanOptions' => $this->keberangkatanOptions(),
        ]);
    }

    public function store(PenerbanganRequest $request): RedirectResponse
    {
        $penerbangan = Penerbangan::create($request->validated());

        return redirect()
            ->route('penerbangan.show', $penerbangan)
            ->with('success', "Penerbangan {$penerbangan->nomor_penerbangan} berhasil ditambahkan.");
    }

    public function show(Penerbangan $penerbangan): Response
    {
        $penerbangan->load('keberangkatan:id,slug,nama_grup,kode_keberangkatan');

        return Inertia::render('penerbangan/show', [
            'penerbangan' => $penerbangan,
        ]);
    }

    public function edit(Penerbangan $penerbangan): Response
    {
        return Inertia::render('penerbangan/edit', [
            'penerbangan' => $penerbangan,
            'keberangkatanOptions' => $this->keberangkatanOptions(),
        ]);
    }

    public function update(PenerbanganRequest $request, Penerbangan $penerbangan): RedirectResponse
    {
        $penerbangan->update($request->validated());

        return redirect()
            ->route('penerbangan.show', $penerbangan)
            ->with('success', 'Data penerbangan berhasil diperbarui.');
    }

    public function destroy(Penerbangan $penerbangan): RedirectResponse
    {
        $penerbangan->delete();

        return redirect()->route('penerbangan.index')->with('success', 'Penerbangan diarsipkan.');
    }

    /**
     * @return list<array{id: string, label: string, kode: string}>
     */
    private function keberangkatanOptions(): array
    {
        return Keberangkatan::query()
            ->whereIn('status', ['draft', 'open'])
            ->orderBy('nama_grup')
            ->get(['id', 'nama_grup', 'kode_keberangkatan'])
            ->map(fn (Keberangkatan $k): array => [
                'id' => $k->id,
                'label' => $k->nama_grup,
                'kode' => $k->kode_keberangkatan,
            ])
            ->all();
    }
}

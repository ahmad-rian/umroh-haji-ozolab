<?php

namespace App\Http\Controllers;

use App\Http\Requests\KeberangkatanRequest;
use App\Models\Keberangkatan;
use App\Models\Paket;
use App\Models\Pembimbing;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class KeberangkatanController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Keberangkatan::query()
            ->with(['paket:id,nama_paket,jenis', 'pembimbing:id,nama'])
            ->latest();

        if ($status = $request->string('status')->toString()) {
            $query->where('status', $status);
        }

        if ($q = $request->string('q')->toString()) {
            $query->where(function ($builder) use ($q): void {
                $builder->where('nama_grup', 'like', "%{$q}%")
                    ->orWhere('kode_keberangkatan', 'like', "%{$q}%");
            });
        }

        return Inertia::render('keberangkatan/index', [
            'keberangkatan' => $query->paginate(15)->withQueryString(),
            'filters' => [
                'q' => $request->string('q')->toString(),
                'status' => $request->string('status')->toString(),
            ],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('keberangkatan/create', [
            'paketOptions' => $this->paketOptions(),
            'pembimbingOptions' => $this->pembimbingOptions(),
        ]);
    }

    public function store(KeberangkatanRequest $request): RedirectResponse
    {
        $keberangkatan = Keberangkatan::create($request->validated());

        return redirect()
            ->route('keberangkatan.show', $keberangkatan)
            ->with('success', "Keberangkatan {$keberangkatan->nama_grup} berhasil dibuat.");
    }

    public function show(Keberangkatan $keberangkatan): Response
    {
        $keberangkatan->load([
            'paket:id,nama_paket,jenis',
            'pembimbing:id,slug,nama',
            'muthawwif:id,slug,nama',
            'handling:id,slug,nama',
            'hotels',
        ]);

        return Inertia::render('keberangkatan/show', [
            'keberangkatan' => $keberangkatan->append(['sisa_kuota', 'progress_percent']),
        ]);
    }

    public function edit(Keberangkatan $keberangkatan): Response
    {
        $keberangkatan->load([
            'paket:id,nama_paket,jenis',
            'pembimbing:id,slug,nama',
            'muthawwif:id,slug,nama',
            'handling:id,slug,nama',
        ]);

        return Inertia::render('keberangkatan/edit', [
            'keberangkatan' => $keberangkatan,
            'paketOptions' => $this->paketOptions(),
            'pembimbingOptions' => $this->pembimbingOptions(),
        ]);
    }

    public function update(KeberangkatanRequest $request, Keberangkatan $keberangkatan): RedirectResponse
    {
        $keberangkatan->update($request->validated());

        return redirect()
            ->route('keberangkatan.show', $keberangkatan)
            ->with('success', 'Keberangkatan berhasil diperbarui.');
    }

    public function destroy(Keberangkatan $keberangkatan): RedirectResponse
    {
        $keberangkatan->delete();

        return redirect()->route('keberangkatan.index')->with('success', 'Keberangkatan diarsipkan.');
    }

    /**
     * @return list<array{id: string, label: string, jenis: string}>
     */
    private function paketOptions(): array
    {
        return Paket::query()
            ->where('is_active', true)
            ->orderBy('nama_paket')
            ->get(['id', 'nama_paket', 'jenis'])
            ->map(fn (Paket $p): array => [
                'id' => $p->id,
                'label' => $p->nama_paket,
                'jenis' => $p->jenis,
            ])
            ->all();
    }

    /**
     * @return list<array{id: string, label: string, tipe: string}>
     */
    private function pembimbingOptions(): array
    {
        return Pembimbing::query()
            ->where('is_active', true)
            ->orderBy('nama')
            ->get(['id', 'nama', 'tipe'])
            ->map(fn (Pembimbing $p): array => [
                'id' => $p->id,
                'label' => $p->nama,
                'tipe' => $p->tipe,
            ])
            ->all();
    }
}

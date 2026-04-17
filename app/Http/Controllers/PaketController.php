<?php

namespace App\Http\Controllers;

use App\Http\Requests\PaketRequest;
use App\Models\Hotel;
use App\Models\Layanan;
use App\Models\Paket;
use App\Support\ImageStorage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class PaketController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Paket::query()
            ->with(['hotelMekkah:id,nama_hotel,bintang', 'hotelMadinah:id,nama_hotel,bintang'])
            ->orderBy('urutan')
            ->latest();

        if ($jenis = $request->string('jenis')->toString()) {
            $query->where('jenis', $jenis);
        }

        if ($q = $request->string('q')->toString()) {
            $query->where('nama_paket', 'like', "%{$q}%");
        }

        return Inertia::render('paket/index', [
            'paket' => $query->paginate(12)->withQueryString(),
            'filters' => [
                'q' => $request->string('q')->toString(),
                'jenis' => $request->string('jenis')->toString(),
            ],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('paket/create', [
            'hotels' => $this->hotelOptions(),
            'layanan' => $this->layananOptions(),
        ]);
    }

    public function store(PaketRequest $request): RedirectResponse
    {
        $paket = DB::transaction(function () use ($request): Paket {
            $data = $this->prepareData($request);
            $paket = Paket::create($data);

            $this->syncLayanan($paket, $request->input('layanan', []));

            return $paket;
        });

        return redirect()
            ->route('paket.show', $paket)
            ->with('success', "Paket {$paket->nama_paket} berhasil dibuat.");
    }

    public function show(Paket $paket): Response
    {
        $paket->load([
            'hotelMekkah',
            'hotelMadinah',
            'layanan',
        ]);

        return Inertia::render('paket/show', ['paket' => $paket]);
    }

    public function edit(Paket $paket): Response
    {
        $paket->load('layanan');

        return Inertia::render('paket/edit', [
            'paket' => $paket,
            'hotels' => $this->hotelOptions(),
            'layanan' => $this->layananOptions(),
        ]);
    }

    public function update(PaketRequest $request, Paket $paket): RedirectResponse
    {
        DB::transaction(function () use ($request, $paket): void {
            $data = $this->prepareData($request, $paket);
            $paket->update($data);
            $this->syncLayanan($paket, $request->input('layanan', []));
        });

        return redirect()
            ->route('paket.show', $paket)
            ->with('success', 'Paket berhasil diperbarui.');
    }

    public function destroy(Paket $paket): RedirectResponse
    {
        $paket->delete();

        return redirect()->route('paket.index')->with('success', 'Paket diarsipkan.');
    }

    public function duplicate(Paket $paket): RedirectResponse
    {
        $copy = $paket->replicate(['kode_paket', 'slug', 'kuota_terisi']);
        $copy->nama_paket = $paket->nama_paket.' (Copy)';
        $copy->is_featured = false;
        $copy->kuota_terisi = 0;
        $copy->save();

        $sync = [];
        foreach ($paket->layanan as $l) {
            $sync[$l->id] = [
                'included' => $l->pivot->included,
                'harga_tambahan' => $l->pivot->harga_tambahan,
                'catatan' => $l->pivot->catatan,
            ];
        }
        $copy->layanan()->sync($sync);

        return redirect()
            ->route('paket.edit', $copy)
            ->with('success', 'Paket berhasil diduplikasi.');
    }

    /**
     * @return array<string, mixed>
     */
    private function prepareData(PaketRequest $request, ?Paket $existing = null): array
    {
        $data = $request->validated();
        unset($data['layanan']);

        if ($request->hasFile('thumbnail')) {
            $data['thumbnail'] = ImageStorage::replace($existing?->thumbnail, $request->file('thumbnail'), 'paket');
        } else {
            unset($data['thumbnail']);
        }

        if ($request->hasFile('galeri')) {
            $newGaleri = collect($request->file('galeri'))
                ->map(fn ($f) => ImageStorage::store($f, 'paket/galeri'))
                ->filter()
                ->all();
            $existingGaleri = $request->input('existing_galeri', []);
            $data['galeri'] = array_merge($existingGaleri, $newGaleri);
        } else {
            unset($data['galeri']);
        }

        $data['is_active'] = (bool) ($data['is_active'] ?? true);
        $data['is_featured'] = (bool) ($data['is_featured'] ?? false);
        $data['harga_termasuk_handling'] = (bool) ($data['harga_termasuk_handling'] ?? true);

        return $data;
    }

    /**
     * @param  list<array{id: string, included?: bool, harga_tambahan?: float|int|string, catatan?: string|null}>  $layanan
     */
    private function syncLayanan(Paket $paket, array $layanan): void
    {
        $sync = [];
        foreach ($layanan as $row) {
            if (empty($row['id'])) {
                continue;
            }
            $sync[$row['id']] = [
                'included' => filter_var($row['included'] ?? true, FILTER_VALIDATE_BOOLEAN),
                'harga_tambahan' => (float) ($row['harga_tambahan'] ?? 0),
                'catatan' => $row['catatan'] ?? null,
            ];
        }
        $paket->layanan()->sync($sync);
    }

    /**
     * @return list<array{id: string, label: string, kota: string}>
     */
    private function hotelOptions(): array
    {
        return Hotel::query()
            ->orderBy('kota')
            ->orderBy('nama_hotel')
            ->get(['id', 'nama_hotel', 'kota', 'bintang'])
            ->map(fn (Hotel $h): array => [
                'id' => $h->id,
                'label' => "{$h->nama_hotel} ({$h->bintang}★)",
                'kota' => $h->kota,
            ])
            ->all();
    }

    /**
     * @return list<array{id: string, label: string, kategori: string, harga_default: float}>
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
}

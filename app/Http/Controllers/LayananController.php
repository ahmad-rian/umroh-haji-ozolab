<?php

namespace App\Http\Controllers;

use App\Http\Requests\LayananRequest;
use App\Models\Layanan;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class LayananController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Layanan::query()->orderBy('kategori')->orderBy('nama');

        if ($k = $request->string('kategori')->toString()) {
            $query->where('kategori', $k);
        }

        return Inertia::render('layanan/index', [
            'layanan' => $query->paginate(20)->withQueryString(),
            'filters' => ['kategori' => $request->string('kategori')->toString()],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('layanan/create');
    }

    public function store(LayananRequest $request): RedirectResponse
    {
        $data = $request->validated();
        $data['is_active'] = (bool) ($data['is_active'] ?? true);

        Layanan::create($data);

        return redirect()
            ->route('layanan.index')
            ->with('success', 'Layanan berhasil ditambahkan.');
    }

    public function show(Layanan $layanan): Response
    {
        return Inertia::render('layanan/show', ['layanan' => $layanan]);
    }

    public function edit(Layanan $layanan): Response
    {
        return Inertia::render('layanan/edit', ['layanan' => $layanan]);
    }

    public function update(LayananRequest $request, Layanan $layanan): RedirectResponse
    {
        $data = $request->validated();
        $data['is_active'] = (bool) ($data['is_active'] ?? true);

        $layanan->update($data);

        return redirect()
            ->route('layanan.index')
            ->with('success', 'Layanan berhasil diperbarui.');
    }

    public function destroy(Layanan $layanan): RedirectResponse
    {
        $layanan->delete();

        return redirect()->route('layanan.index')->with('success', 'Layanan diarsipkan.');
    }
}

<?php

namespace App\Http\Controllers;

use App\Http\Requests\PembimbingRequest;
use App\Models\Pembimbing;
use App\Support\ImageStorage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PembimbingController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Pembimbing::query()->latest();

        if ($search = $request->string('q')->toString()) {
            $query->where(function ($q) use ($search): void {
                $q->where('nama', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%")
                    ->orWhere('whatsapp', 'like', "%{$search}%");
            });
        }

        if ($tipe = $request->string('tipe')->toString()) {
            $query->where('tipe', $tipe);
        }

        return Inertia::render('pembimbing/index', [
            'pembimbing' => $query->paginate(15)->withQueryString(),
            'filters' => [
                'q' => $request->string('q')->toString(),
                'tipe' => $request->string('tipe')->toString(),
            ],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('pembimbing/create');
    }

    public function store(PembimbingRequest $request): RedirectResponse
    {
        $data = $request->validated();

        if ($request->hasFile('foto')) {
            $data['foto'] = ImageStorage::store($request->file('foto'), 'pembimbing');
        } else {
            unset($data['foto']);
        }

        $pembimbing = Pembimbing::create($data);

        return redirect()
            ->route('pembimbing.show', $pembimbing)
            ->with('success', "Pembimbing {$pembimbing->nama} berhasil ditambahkan.");
    }

    public function show(Pembimbing $pembimbing): Response
    {
        return Inertia::render('pembimbing/show', [
            'pembimbing' => $pembimbing,
        ]);
    }

    public function edit(Pembimbing $pembimbing): Response
    {
        return Inertia::render('pembimbing/edit', [
            'pembimbing' => $pembimbing,
        ]);
    }

    public function update(PembimbingRequest $request, Pembimbing $pembimbing): RedirectResponse
    {
        $data = $request->validated();

        if ($request->hasFile('foto')) {
            $data['foto'] = ImageStorage::replace($pembimbing->foto, $request->file('foto'), 'pembimbing');
        } else {
            unset($data['foto']);
        }

        $pembimbing->update($data);

        return redirect()
            ->route('pembimbing.show', $pembimbing)
            ->with('success', 'Data pembimbing berhasil diperbarui.');
    }

    public function destroy(Pembimbing $pembimbing): RedirectResponse
    {
        $pembimbing->delete();

        return redirect()
            ->route('pembimbing.index')
            ->with('success', 'Pembimbing dipindahkan ke arsip.');
    }
}

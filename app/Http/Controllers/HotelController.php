<?php

namespace App\Http\Controllers;

use App\Http\Requests\HotelRequest;
use App\Models\Hotel;
use App\Support\ImageStorage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class HotelController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Hotel::query()->orderBy('urutan')->orderBy('nama_hotel');

        if ($kota = $request->string('kota')->toString()) {
            $query->where('kota', $kota);
        }

        if ($q = $request->string('q')->toString()) {
            $query->where('nama_hotel', 'like', "%{$q}%");
        }

        return Inertia::render('hotel/index', [
            'hotels' => $query->paginate(12)->withQueryString(),
            'filters' => [
                'q' => $request->string('q')->toString(),
                'kota' => $request->string('kota')->toString(),
            ],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('hotel/create');
    }

    public function store(HotelRequest $request): RedirectResponse
    {
        $data = $this->prepareData($request);

        if ($request->hasFile('thumbnail')) {
            $data['thumbnail'] = ImageStorage::store($request->file('thumbnail'), 'hotel');
        }

        if ($request->hasFile('galeri')) {
            $data['galeri'] = collect($request->file('galeri'))
                ->map(fn ($f) => ImageStorage::store($f, 'hotel/galeri'))
                ->filter()
                ->all();
        }

        $hotel = Hotel::create($data);

        return redirect()
            ->route('hotel.show', $hotel)
            ->with('success', "Hotel {$hotel->nama_hotel} berhasil ditambahkan.");
    }

    public function show(Hotel $hotel): Response
    {
        return Inertia::render('hotel/show', ['hotel' => $hotel]);
    }

    public function edit(Hotel $hotel): Response
    {
        return Inertia::render('hotel/edit', ['hotel' => $hotel]);
    }

    public function update(HotelRequest $request, Hotel $hotel): RedirectResponse
    {
        $data = $this->prepareData($request);

        if ($request->hasFile('thumbnail')) {
            $data['thumbnail'] = ImageStorage::replace($hotel->thumbnail, $request->file('thumbnail'), 'hotel');
        }

        if ($request->hasFile('galeri')) {
            $newGaleri = collect($request->file('galeri'))
                ->map(fn ($f) => ImageStorage::store($f, 'hotel/galeri'))
                ->filter()
                ->all();
            $data['galeri'] = array_merge($hotel->galeri ?? [], $newGaleri);
        }

        $hotel->update($data);

        return redirect()
            ->route('hotel.show', $hotel)
            ->with('success', 'Data hotel berhasil diperbarui.');
    }

    public function destroy(Hotel $hotel): RedirectResponse
    {
        $hotel->delete();

        return redirect()->route('hotel.index')->with('success', 'Hotel diarsipkan.');
    }

    /**
     * @return array<string, mixed>
     */
    private function prepareData(HotelRequest $request): array
    {
        $data = $request->validated();
        unset($data['thumbnail'], $data['galeri']);

        $data['is_active'] = (bool) ($data['is_active'] ?? true);

        return $data;
    }
}

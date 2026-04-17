<?php

namespace App\Http\Controllers;

use App\Http\Requests\JamaahRequest;
use App\Models\Jamaah;
use App\Support\ImageStorage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class JamaahController extends Controller
{
    private const FILE_FIELDS = [
        'foto_paspor',
        'foto_ktp',
        'foto_kk',
        'foto_buku_nikah',
        'foto_akte_lahir',
        'pas_foto',
        'foto_vaksin',
    ];

    public function index(Request $request): Response
    {
        $query = Jamaah::query()->latest();

        if ($search = $request->string('q')->toString()) {
            $query->where(function ($q) use ($search): void {
                $q->where('nama_lengkap', 'like', "%{$search}%")
                    ->orWhere('kode_jamaah', 'like', "%{$search}%")
                    ->orWhere('nik', 'like', "%{$search}%")
                    ->orWhere('whatsapp', 'like', "%{$search}%");
            });
        }

        if ($status = $request->string('status')->toString()) {
            $query->where('status', $status);
        }

        return Inertia::render('jamaah/index', [
            'jamaah' => $query->paginate(15)->withQueryString(),
            'filters' => [
                'q' => $request->string('q')->toString(),
                'status' => $request->string('status')->toString(),
            ],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('jamaah/create', [
            'mahramOptions' => $this->mahramOptions(),
        ]);
    }

    public function store(JamaahRequest $request): RedirectResponse
    {
        $data = $request->validated();
        $data['created_by'] = $request->user()?->id;

        foreach (self::FILE_FIELDS as $field) {
            if ($request->hasFile($field)) {
                $data[$field] = ImageStorage::store($request->file($field), 'jamaah');
            } else {
                unset($data[$field]);
            }
        }

        $jamaah = Jamaah::create($data);

        return redirect()
            ->route('jamaah.show', $jamaah)
            ->with('success', "Jamaah {$jamaah->nama_lengkap} berhasil ditambahkan.");
    }

    public function show(Jamaah $jamaah): Response
    {
        $jamaah->load('mahram', 'creator');

        return Inertia::render('jamaah/show', [
            'jamaah' => $jamaah,
        ]);
    }

    public function edit(Jamaah $jamaah): Response
    {
        return Inertia::render('jamaah/edit', [
            'jamaah' => $jamaah,
            'mahramOptions' => $this->mahramOptions($jamaah->id),
        ]);
    }

    public function update(JamaahRequest $request, Jamaah $jamaah): RedirectResponse
    {
        $data = $request->validated();

        foreach (self::FILE_FIELDS as $field) {
            if ($request->hasFile($field)) {
                $data[$field] = ImageStorage::replace($jamaah->{$field}, $request->file($field), 'jamaah');
            } else {
                unset($data[$field]);
            }
        }

        $jamaah->update($data);

        return redirect()
            ->route('jamaah.show', $jamaah)
            ->with('success', 'Data jamaah berhasil diperbarui.');
    }

    public function destroy(Jamaah $jamaah): RedirectResponse
    {
        $jamaah->delete();

        return redirect()
            ->route('jamaah.index')
            ->with('success', 'Jamaah dipindahkan ke arsip.');
    }

    /**
     * @return list<array{id: string, label: string}>
     */
    private function mahramOptions(?string $exceptId = null): array
    {
        return Jamaah::query()
            ->when($exceptId, fn ($q) => $q->where('id', '!=', $exceptId))
            ->orderBy('nama_lengkap')
            ->limit(100)
            ->get(['id', 'nama_lengkap', 'kode_jamaah'])
            ->map(fn (Jamaah $j): array => [
                'id' => $j->id,
                'label' => "{$j->nama_lengkap} ({$j->kode_jamaah})",
            ])
            ->all();
    }
}

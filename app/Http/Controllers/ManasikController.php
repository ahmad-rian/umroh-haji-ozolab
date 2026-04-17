<?php

namespace App\Http\Controllers;

use App\Http\Requests\ManasikRequest;
use App\Models\Keberangkatan;
use App\Models\Manasik;
use App\Models\ManasikAbsensi;
use App\Models\Pembimbing;
use App\Models\Pendaftaran;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ManasikController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Manasik::query()
            ->with([
                'keberangkatan:id,slug,nama_grup,kode_keberangkatan',
                'pembimbing:id,slug,nama',
            ])
            ->latest();

        if ($keberangkatanId = $request->string('keberangkatan_id')->toString()) {
            $query->where('keberangkatan_id', $keberangkatanId);
        }

        if ($search = $request->string('q')->toString()) {
            $query->where('judul', 'like', "%{$search}%");
        }

        return Inertia::render('manasik/index', [
            'manasik' => $query->paginate(15)->withQueryString(),
            'filters' => [
                'q' => $request->string('q')->toString(),
                'keberangkatan_id' => $request->string('keberangkatan_id')->toString(),
            ],
            'keberangkatanOptions' => Keberangkatan::query()
                ->select(['id', 'nama_grup', 'kode_keberangkatan'])
                ->orderByDesc('tanggal_berangkat')
                ->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('manasik/create', [
            'keberangkatanOptions' => Keberangkatan::query()
                ->select(['id', 'nama_grup', 'kode_keberangkatan'])
                ->orderByDesc('tanggal_berangkat')
                ->get(),
            'pembimbingOptions' => Pembimbing::query()
                ->select(['id', 'nama'])
                ->where('is_active', true)
                ->orderBy('nama')
                ->get(),
        ]);
    }

    public function store(ManasikRequest $request): RedirectResponse
    {
        $manasik = Manasik::create($request->validated());

        return redirect()
            ->route('manasik.show', $manasik)
            ->with('success', "Manasik \"{$manasik->judul}\" berhasil ditambahkan.");
    }

    public function show(Manasik $manasik): Response
    {
        $manasik->load([
            'keberangkatan:id,slug,nama_grup,kode_keberangkatan',
            'pembimbing:id,slug,nama',
            'absensi.jamaah:id,slug,nama_lengkap,kode_jamaah',
        ]);

        $whatsappInvites = Pendaftaran::query()
            ->where('keberangkatan_id', $manasik->keberangkatan_id)
            ->with('jamaah:id,nama_lengkap,kode_jamaah,whatsapp')
            ->get()
            ->map(function (Pendaftaran $pendaftaran) use ($manasik) {
                $jamaah = $pendaftaran->jamaah;
                if (! $jamaah?->whatsapp) {
                    return null;
                }
                $phone = preg_replace('/\D/', '', $jamaah->whatsapp);

                return [
                    'jamaah_id' => $jamaah->id,
                    'nama_lengkap' => $jamaah->nama_lengkap,
                    'kode_jamaah' => $jamaah->kode_jamaah,
                    'whatsapp' => $jamaah->whatsapp,
                    'link' => "https://wa.me/{$phone}?text=".urlencode(
                        $manasik->generateWhatsappInvite($jamaah->nama_lengkap),
                    ),
                ];
            })
            ->filter()
            ->values();

        return Inertia::render('manasik/show', [
            'manasik' => $manasik,
            'whatsappInvites' => $whatsappInvites,
        ]);
    }

    public function edit(Manasik $manasik): Response
    {
        return Inertia::render('manasik/edit', [
            'manasik' => $manasik,
            'keberangkatanOptions' => Keberangkatan::query()
                ->select(['id', 'nama_grup', 'kode_keberangkatan'])
                ->orderByDesc('tanggal_berangkat')
                ->get(),
            'pembimbingOptions' => Pembimbing::query()
                ->select(['id', 'nama'])
                ->where('is_active', true)
                ->orderBy('nama')
                ->get(),
        ]);
    }

    public function update(ManasikRequest $request, Manasik $manasik): RedirectResponse
    {
        $manasik->update($request->validated());

        return redirect()
            ->route('manasik.show', $manasik)
            ->with('success', 'Data manasik berhasil diperbarui.');
    }

    public function destroy(Manasik $manasik): RedirectResponse
    {
        $manasik->delete();

        return redirect()
            ->route('manasik.index')
            ->with('success', 'Manasik dipindahkan ke arsip.');
    }

    public function absensi(Request $request, Manasik $manasik): RedirectResponse
    {
        $validated = $request->validate([
            'absensi' => ['required', 'array'],
            'absensi.*.jamaah_id' => ['required', 'ulid', 'exists:jamaah,id'],
            'absensi.*.status' => ['required', 'in:hadir,tidak_hadir,izin'],
            'absensi.*.catatan' => ['nullable', 'string'],
        ]);

        foreach ($validated['absensi'] as $item) {
            ManasikAbsensi::updateOrCreate(
                [
                    'manasik_id' => $manasik->id,
                    'jamaah_id' => $item['jamaah_id'],
                ],
                [
                    'status' => $item['status'],
                    'catatan' => $item['catatan'] ?? null,
                ],
            );
        }

        return redirect()
            ->back()
            ->with('success', 'Absensi berhasil disimpan.');
    }

    public function showAbsensi(Manasik $manasik): Response
    {
        $manasik->load([
            'keberangkatan:id,slug,nama_grup,kode_keberangkatan',
            'pembimbing:id,slug,nama',
        ]);

        $jamaahList = Pendaftaran::where('keberangkatan_id', $manasik->keberangkatan_id)
            ->with('jamaah:id,nama_lengkap,kode_jamaah')
            ->get()
            ->map(function (Pendaftaran $pendaftaran) use ($manasik) {
                $absensi = ManasikAbsensi::where('manasik_id', $manasik->id)
                    ->where('jamaah_id', $pendaftaran->jamaah_id)
                    ->first();

                return [
                    'id' => $pendaftaran->jamaah->id,
                    'nama_lengkap' => $pendaftaran->jamaah->nama_lengkap,
                    'kode_jamaah' => $pendaftaran->jamaah->kode_jamaah,
                    'status' => $absensi?->status ?? 'tidak_hadir',
                    'catatan' => $absensi?->catatan,
                ];
            });

        return Inertia::render('manasik/absensi', [
            'manasik' => $manasik,
            'jamaahList' => $jamaahList,
        ]);
    }
}

<?php

use App\Models\Jamaah;
use App\Models\Keberangkatan;
use App\Models\Manasik;
use App\Models\ManasikAbsensi;
use App\Models\Pembimbing;
use App\Models\Pendaftaran;
use App\Models\User;

beforeEach(function () {
    $this->actingAs(User::factory()->superadmin()->create());
});

test('manasik index renders', function () {
    Manasik::factory()->count(2)->create();
    $this->get(route('manasik.index'))->assertOk();
});

test('manasik index can filter by keberangkatan_id', function () {
    $keberangkatan = Keberangkatan::factory()->create();
    Manasik::factory()->for($keberangkatan)->create(['judul' => 'Manasik A']);
    Manasik::factory()->create(['judul' => 'Manasik B']);

    $this->get(route('manasik.index', ['keberangkatan_id' => $keberangkatan->id]))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->where('manasik.total', 1));
});

test('manasik index can search by judul', function () {
    Manasik::factory()->create(['judul' => 'Tata Cara Ihram']);
    Manasik::factory()->create(['judul' => 'Praktik Tawaf']);

    $this->get(route('manasik.index', ['q' => 'Ihram']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->where('manasik.total', 1));
});

test('manasik can be created', function () {
    $keberangkatan = Keberangkatan::factory()->create();
    $pembimbing = Pembimbing::factory()->pembimbing()->create();

    $payload = [
        'keberangkatan_id' => $keberangkatan->id,
        'judul' => 'Manasik Pertemuan 1',
        'tanggal' => '2026-05-01',
        'waktu_mulai' => '09:00',
        'waktu_selesai' => '12:00',
        'lokasi' => 'Masjid Al-Ikhlas',
        'pembimbing_id' => $pembimbing->id,
        'materi' => 'Tata cara ihram dan tawaf.',
        'catatan' => 'Harap hadir tepat waktu.',
    ];

    $this->post(route('manasik.store'), $payload)->assertRedirect();

    $created = Manasik::where('judul', 'Manasik Pertemuan 1')->first();
    expect($created)->not->toBeNull();
    expect($created->keberangkatan_id)->toBe($keberangkatan->id);
    expect($created->pembimbing_id)->toBe($pembimbing->id);
});

test('manasik validation rejects missing required fields', function () {
    $this->post(route('manasik.store'), [])
        ->assertSessionHasErrors(['keberangkatan_id', 'judul', 'tanggal']);
});

test('manasik can be updated', function () {
    $manasik = Manasik::factory()->create(['judul' => 'Old Title']);

    $this->put(route('manasik.update', $manasik), [
        'keberangkatan_id' => $manasik->keberangkatan_id,
        'judul' => 'New Title',
        'tanggal' => $manasik->tanggal->format('Y-m-d'),
    ])->assertRedirect();

    expect($manasik->fresh()->judul)->toBe('New Title');
});

test('manasik can be soft-deleted', function () {
    $manasik = Manasik::factory()->create();

    $this->delete(route('manasik.destroy', $manasik))
        ->assertRedirect(route('manasik.index'));

    expect(Manasik::find($manasik->id))->toBeNull();
    expect(Manasik::withTrashed()->find($manasik->id)?->trashed())->toBeTrue();
});

test('manasik show page renders', function () {
    $manasik = Manasik::factory()->create();
    $this->get(route('manasik.show', $manasik))->assertOk();
});

test('manasik create page renders', function () {
    $this->get(route('manasik.create'))->assertOk();
});

test('manasik edit page renders', function () {
    $manasik = Manasik::factory()->create();
    $this->get(route('manasik.edit', $manasik))->assertOk();
});

test('manasik absensi page renders', function () {
    $manasik = Manasik::factory()->create();
    $this->get(route('manasik.absensi', $manasik))->assertOk();
});

test('manasik show page includes whatsapp invites for jamaah with phone', function () {
    $keberangkatan = Keberangkatan::factory()->create();
    $manasik = Manasik::factory()->for($keberangkatan)->create([
        'judul' => 'Manasik Praktik Tawaf',
        'tanggal' => '2026-05-10',
        'lokasi' => 'Masjid Agung',
    ]);

    $jamaahWithPhone = Jamaah::factory()->create([
        'whatsapp' => '081234567890',
    ]);
    $jamaahNoPhone = Jamaah::factory()->create(['whatsapp' => null]);

    Pendaftaran::factory()->for($jamaahWithPhone)->for($keberangkatan)->create();
    Pendaftaran::factory()->for($jamaahNoPhone)->for($keberangkatan)->create();

    $this->get(route('manasik.show', $manasik))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('manasik/show')
            ->has('whatsappInvites', 1)
            ->where('whatsappInvites.0.jamaah_id', $jamaahWithPhone->id),
        );
});

test('manasik absensi can be saved', function () {
    $keberangkatan = Keberangkatan::factory()->create();
    $manasik = Manasik::factory()->for($keberangkatan)->create();
    $jamaah = Jamaah::factory()->create();
    Pendaftaran::factory()->for($jamaah)->for($keberangkatan)->create();

    $this->post(route('manasik.absensi.store', $manasik), [
        'absensi' => [
            [
                'jamaah_id' => $jamaah->id,
                'status' => 'hadir',
                'catatan' => 'Tepat waktu',
            ],
        ],
    ])->assertRedirect();

    $absensi = ManasikAbsensi::where('manasik_id', $manasik->id)
        ->where('jamaah_id', $jamaah->id)
        ->first();

    expect($absensi)->not->toBeNull();
    expect($absensi->status)->toBe('hadir');
    expect($absensi->catatan)->toBe('Tepat waktu');
});

test('manasik absensi upserts existing records', function () {
    $keberangkatan = Keberangkatan::factory()->create();
    $manasik = Manasik::factory()->for($keberangkatan)->create();
    $jamaah = Jamaah::factory()->create();
    Pendaftaran::factory()->for($jamaah)->for($keberangkatan)->create();

    ManasikAbsensi::factory()->for($manasik)->create([
        'jamaah_id' => $jamaah->id,
        'status' => 'tidak_hadir',
    ]);

    $this->post(route('manasik.absensi.store', $manasik), [
        'absensi' => [
            [
                'jamaah_id' => $jamaah->id,
                'status' => 'izin',
                'catatan' => 'Sakit',
            ],
        ],
    ])->assertRedirect();

    expect(ManasikAbsensi::where('manasik_id', $manasik->id)->count())->toBe(1);
    expect(ManasikAbsensi::where('manasik_id', $manasik->id)->first()->status)->toBe('izin');
});

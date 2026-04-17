<?php

use App\Models\Keberangkatan;
use App\Models\Penerbangan;
use App\Models\User;

beforeEach(function () {
    $this->actingAs(User::factory()->superadmin()->create());
});

test('penerbangan index renders', function () {
    Penerbangan::factory()->count(2)->create();
    $this->get(route('penerbangan.index'))->assertOk();
});

test('penerbangan index can filter by tipe', function () {
    Penerbangan::factory()->berangkat()->create();
    Penerbangan::factory()->pulang()->create();

    $this->get(route('penerbangan.index', ['tipe' => 'berangkat']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->where('penerbangan.total', 1));
});

test('penerbangan index can search by nomor_penerbangan', function () {
    Penerbangan::factory()->create(['nomor_penerbangan' => 'GA-123']);
    Penerbangan::factory()->create(['nomor_penerbangan' => 'SV-456']);

    $this->get(route('penerbangan.index', ['q' => 'GA-123']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->where('penerbangan.total', 1));
});

test('penerbangan can be created', function () {
    $keberangkatan = Keberangkatan::factory()->create();

    $payload = [
        'keberangkatan_id' => $keberangkatan->id,
        'tipe' => 'berangkat',
        'maskapai' => 'Garuda Indonesia',
        'nomor_penerbangan' => 'GA-100',
        'rute' => 'CGK-JED',
        'terminal' => '3',
        'jadwal_berangkat' => '2026-06-01 08:00:00',
        'jadwal_tiba' => '2026-06-01 16:00:00',
        'pnr' => 'ABC123',
    ];

    $this->post(route('penerbangan.store'), $payload)->assertRedirect();

    $created = Penerbangan::where('nomor_penerbangan', 'GA-100')->first();
    expect($created)->not->toBeNull();
    expect($created->maskapai)->toBe('Garuda Indonesia');
    expect($created->keberangkatan_id)->toBe($keberangkatan->id);
});

test('penerbangan validation rejects missing required fields', function () {
    $this->post(route('penerbangan.store'), [])
        ->assertSessionHasErrors(['keberangkatan_id', 'tipe', 'maskapai', 'nomor_penerbangan', 'rute', 'jadwal_berangkat', 'jadwal_tiba']);
});

test('penerbangan validation rejects jadwal_tiba before jadwal_berangkat', function () {
    $keberangkatan = Keberangkatan::factory()->create();

    $this->post(route('penerbangan.store'), [
        'keberangkatan_id' => $keberangkatan->id,
        'tipe' => 'berangkat',
        'maskapai' => 'Garuda',
        'nomor_penerbangan' => 'GA-100',
        'rute' => 'CGK-JED',
        'jadwal_berangkat' => '2026-06-01 16:00:00',
        'jadwal_tiba' => '2026-06-01 08:00:00',
    ])->assertSessionHasErrors(['jadwal_tiba']);
});

test('penerbangan can be updated', function () {
    $p = Penerbangan::factory()->create(['maskapai' => 'Old Airline']);

    $this->put(route('penerbangan.update', $p), [
        'keberangkatan_id' => $p->keberangkatan_id,
        'tipe' => $p->tipe,
        'maskapai' => 'New Airline',
        'nomor_penerbangan' => $p->nomor_penerbangan,
        'rute' => $p->rute,
        'jadwal_berangkat' => $p->jadwal_berangkat->format('Y-m-d H:i:s'),
        'jadwal_tiba' => $p->jadwal_tiba->format('Y-m-d H:i:s'),
    ])->assertRedirect();

    expect($p->fresh()->maskapai)->toBe('New Airline');
});

test('penerbangan can be soft-deleted', function () {
    $p = Penerbangan::factory()->create();

    $this->delete(route('penerbangan.destroy', $p))
        ->assertRedirect(route('penerbangan.index'));

    expect(Penerbangan::find($p->id))->toBeNull();
    expect(Penerbangan::withTrashed()->find($p->id)?->trashed())->toBeTrue();
});

test('penerbangan show page renders', function () {
    $p = Penerbangan::factory()->create();
    $this->get(route('penerbangan.show', $p))->assertOk();
});

test('penerbangan create page passes keberangkatan options', function () {
    Keberangkatan::factory()->open()->create();

    $this->get(route('penerbangan.create'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->has('keberangkatanOptions'));
});

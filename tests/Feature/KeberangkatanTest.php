<?php

use App\Models\Keberangkatan;
use App\Models\Paket;
use App\Models\Pembimbing;
use App\Models\User;

beforeEach(function () {
    $this->actingAs(User::factory()->superadmin()->create());
});

test('keberangkatan index renders', function () {
    Keberangkatan::factory()->count(2)->create();
    $this->get(route('keberangkatan.index'))->assertOk();
});

test('keberangkatan index can filter by status', function () {
    Keberangkatan::factory()->open()->create(['nama_grup' => 'Grup Open']);
    Keberangkatan::factory()->draft()->create(['nama_grup' => 'Grup Draft']);

    $this->get(route('keberangkatan.index', ['status' => 'open']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->where('keberangkatan.total', 1));
});

test('keberangkatan index can search by nama_grup', function () {
    Keberangkatan::factory()->create(['nama_grup' => 'Grup Zamzam']);
    Keberangkatan::factory()->create(['nama_grup' => 'Grup Safa']);

    $this->get(route('keberangkatan.index', ['q' => 'Zamzam']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->where('keberangkatan.total', 1));
});

test('keberangkatan create page renders', function () {
    $this->get(route('keberangkatan.create'))->assertOk();
});

test('keberangkatan can be created', function () {
    $paket = Paket::factory()->create(['is_active' => true]);
    $pembimbing = Pembimbing::factory()->pembimbing()->create();

    $payload = [
        'paket_id' => $paket->id,
        'nama_grup' => 'Grup Test Baru',
        'tanggal_berangkat' => '2026-06-01',
        'tanggal_pulang' => '2026-06-12',
        'kuota' => 45,
        'status' => 'draft',
        'pembimbing_id' => $pembimbing->id,
        'muthawwif_id' => null,
        'handling_id' => null,
        'catatan' => 'Test catatan',
    ];

    $this->post(route('keberangkatan.store'), $payload)->assertRedirect();

    $created = Keberangkatan::where('nama_grup', 'Grup Test Baru')->first();
    expect($created)->not->toBeNull();
    expect($created->kode_keberangkatan)->toStartWith('KBR-');
    expect($created->paket_id)->toBe($paket->id);
});

test('keberangkatan validation rejects missing required fields', function () {
    $this->post(route('keberangkatan.store'), [])
        ->assertSessionHasErrors(['paket_id', 'nama_grup', 'tanggal_berangkat', 'tanggal_pulang', 'kuota', 'status']);
});

test('keberangkatan validation rejects tanggal_pulang before tanggal_berangkat', function () {
    $paket = Paket::factory()->create();

    $this->post(route('keberangkatan.store'), [
        'paket_id' => $paket->id,
        'nama_grup' => 'Test',
        'tanggal_berangkat' => '2026-06-12',
        'tanggal_pulang' => '2026-06-01',
        'kuota' => 45,
        'status' => 'draft',
    ])->assertSessionHasErrors(['tanggal_pulang']);
});

test('keberangkatan show page renders', function () {
    $k = Keberangkatan::factory()->create();
    $this->get(route('keberangkatan.show', $k))->assertOk();
});

test('keberangkatan can be updated', function () {
    $k = Keberangkatan::factory()->create(['nama_grup' => 'Old Grup']);

    $this->put(route('keberangkatan.update', $k), [
        'paket_id' => $k->paket_id,
        'nama_grup' => 'New Grup',
        'tanggal_berangkat' => $k->tanggal_berangkat->format('Y-m-d'),
        'tanggal_pulang' => $k->tanggal_pulang->format('Y-m-d'),
        'kuota' => $k->kuota,
        'status' => 'open',
    ])->assertRedirect();

    expect($k->fresh()->nama_grup)->toBe('New Grup');
    expect($k->fresh()->status)->toBe('open');
});

test('keberangkatan can be soft-deleted', function () {
    $k = Keberangkatan::factory()->create();

    $this->delete(route('keberangkatan.destroy', $k))
        ->assertRedirect(route('keberangkatan.index'));

    expect(Keberangkatan::find($k->id))->toBeNull();
    expect(Keberangkatan::withTrashed()->find($k->id)?->trashed())->toBeTrue();
});

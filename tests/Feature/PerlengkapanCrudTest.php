<?php

use App\Models\Jamaah;
use App\Models\Keberangkatan;
use App\Models\Perlengkapan;
use App\Models\PerlengkapanJamaah;
use App\Models\User;

beforeEach(function () {
    $this->actingAs(User::factory()->superadmin()->create());
});

test('perlengkapan index renders', function () {
    Perlengkapan::factory()->count(3)->create();
    $this->get(route('perlengkapan.index'))->assertOk();
});

test('perlengkapan index can search by nama_item', function () {
    Perlengkapan::factory()->create(['nama_item' => 'Koper Cabin X1']);
    Perlengkapan::factory()->create(['nama_item' => 'Sajadah Travel Y2']);

    $this->get(route('perlengkapan.index', ['q' => 'Koper']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->where('perlengkapan.total', 1));
});

test('perlengkapan index can filter by is_active', function () {
    Perlengkapan::factory()->create(['is_active' => true]);
    Perlengkapan::factory()->inactive()->create();

    $this->get(route('perlengkapan.index', ['is_active' => '0']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->where('perlengkapan.total', 1));
});

test('perlengkapan can be created', function () {
    $payload = [
        'nama_item' => 'Koper Premium',
        'harga' => 750_000,
        'stok' => 50,
        'deskripsi' => 'Koper bagasi 24 inci.',
        'is_active' => true,
    ];

    $this->post(route('perlengkapan.store'), $payload)->assertRedirect();

    expect(Perlengkapan::where('nama_item', 'Koper Premium')->exists())->toBeTrue();
});

test('perlengkapan validation rejects missing nama_item', function () {
    $this->post(route('perlengkapan.store'), [
        'harga' => 100_000,
        'stok' => 10,
    ])->assertSessionHasErrors('nama_item');
});

test('perlengkapan can be updated', function () {
    $perlengkapan = Perlengkapan::factory()->create(['nama_item' => 'Lama']);

    $this->put(route('perlengkapan.update', $perlengkapan), [
        'nama_item' => 'Baru',
        'harga' => $perlengkapan->harga,
        'stok' => $perlengkapan->stok,
        'is_active' => true,
    ])->assertRedirect();

    expect($perlengkapan->fresh()->nama_item)->toBe('Baru');
});

test('perlengkapan can be deleted', function () {
    $perlengkapan = Perlengkapan::factory()->create();

    $this->delete(route('perlengkapan.destroy', $perlengkapan))
        ->assertRedirect(route('perlengkapan.index'));
});

test('perlengkapan show page renders with distribusi list', function () {
    $perlengkapan = Perlengkapan::factory()->create();
    $this->get(route('perlengkapan.show', $perlengkapan))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->component('perlengkapan/show'));
});

test('perlengkapan distribusi can be recorded', function () {
    $perlengkapan = Perlengkapan::factory()->create();
    $jamaah = Jamaah::factory()->create();
    $keberangkatan = Keberangkatan::factory()->create();

    $this->post(route('perlengkapan.distribusi', $perlengkapan), [
        'jamaah_id' => $jamaah->id,
        'keberangkatan_id' => $keberangkatan->id,
        'qty' => 1,
        'status' => 'diterima',
        'tanggal_distribusi' => '2026-05-01',
        'catatan' => 'OK',
    ])->assertRedirect();

    expect(PerlengkapanJamaah::where('perlengkapan_id', $perlengkapan->id)
        ->where('jamaah_id', $jamaah->id)
        ->first()?->status)->toBe('diterima');
});

test('perlengkapan distribusi validation rejects invalid status', function () {
    $perlengkapan = Perlengkapan::factory()->create();
    $jamaah = Jamaah::factory()->create();

    $this->post(route('perlengkapan.distribusi', $perlengkapan), [
        'jamaah_id' => $jamaah->id,
        'qty' => 1,
        'status' => 'unknown_status',
    ])->assertSessionHasErrors('status');
});

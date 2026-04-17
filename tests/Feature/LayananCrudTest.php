<?php

use App\Models\Layanan;
use App\Models\User;

beforeEach(function () {
    $this->actingAs(User::factory()->superadmin()->create());
});

test('layanan index renders', function () {
    Layanan::factory()->count(3)->create();
    $this->get(route('layanan.index'))->assertOk();
});

test('layanan can be created', function () {
    $this->post(route('layanan.store'), [
        'nama' => 'Test Layanan',
        'kategori' => 'transportasi',
        'harga_default' => 1500000,
        'satuan' => 'per orang',
        'ikon' => 'bus',
    ])->assertRedirect(route('layanan.index'));

    expect(Layanan::where('nama', 'Test Layanan')->exists())->toBeTrue();
});

test('layanan validation', function () {
    $this->post(route('layanan.store'), [])
        ->assertSessionHasErrors(['nama', 'kategori', 'harga_default', 'satuan']);
});

test('layanan can be updated', function () {
    $l = Layanan::factory()->create(['nama' => 'Old']);

    $this->put(route('layanan.update', $l), [
        'nama' => 'New',
        'kategori' => $l->kategori,
        'harga_default' => 999000,
        'satuan' => 'per grup',
    ])->assertRedirect();

    expect($l->fresh()->nama)->toBe('New');
});

test('layanan can be soft-deleted', function () {
    $l = Layanan::factory()->create();

    $this->delete(route('layanan.destroy', $l))
        ->assertRedirect(route('layanan.index'));

    expect(Layanan::find($l->id))->toBeNull();
});

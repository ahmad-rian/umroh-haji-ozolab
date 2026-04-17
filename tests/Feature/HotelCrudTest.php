<?php

use App\Models\Hotel;
use App\Models\User;

beforeEach(function () {
    $this->actingAs(User::factory()->superadmin()->create());
});

test('hotel index renders', function () {
    Hotel::factory()->count(2)->create();
    $this->get(route('hotel.index'))->assertOk();
});

test('hotel index can filter by kota', function () {
    Hotel::factory()->mekkah()->create(['nama_hotel' => 'Hilton Mekkah']);
    Hotel::factory()->madinah()->create(['nama_hotel' => 'Anjum Madinah']);

    $this->get(route('hotel.index', ['kota' => 'mekkah']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->where('hotels.total', 1));
});

test('hotel can be created', function () {
    $payload = [
        'nama_hotel' => 'Test Hotel',
        'kota' => 'mekkah',
        'bintang' => 5,
        'fasilitas' => [['icon' => 'wifi', 'label' => 'WiFi']],
        'tipe_kamar_tersedia' => [['tipe' => 'double', 'kapasitas' => 2]],
        'harga_per_malam_double' => 1500000,
    ];

    $this->post(route('hotel.store'), $payload)->assertRedirect();

    $created = Hotel::where('nama_hotel', 'Test Hotel')->first();
    expect($created)->not->toBeNull();
    expect($created->slug)->toContain('mekkah');
    expect($created->fasilitas)->toBeArray()->toHaveCount(1);
});

test('hotel validation rejects missing required fields', function () {
    $this->post(route('hotel.store'), [])
        ->assertSessionHasErrors(['nama_hotel', 'kota', 'bintang']);
});

test('hotel can be updated', function () {
    $h = Hotel::factory()->create(['nama_hotel' => 'Old']);

    $this->put(route('hotel.update', $h), [
        'nama_hotel' => 'New',
        'kota' => $h->kota,
        'bintang' => 5,
    ])->assertRedirect();

    expect($h->fresh()->nama_hotel)->toBe('New');
    expect($h->fresh()->bintang)->toBe(5);
});

test('hotel can be soft-deleted', function () {
    $h = Hotel::factory()->create();

    $this->delete(route('hotel.destroy', $h))
        ->assertRedirect(route('hotel.index'));

    expect(Hotel::find($h->id))->toBeNull();
    expect(Hotel::withTrashed()->find($h->id)?->trashed())->toBeTrue();
});

test('hotel show page renders', function () {
    $h = Hotel::factory()->create();
    $this->get(route('hotel.show', $h))->assertOk();
});

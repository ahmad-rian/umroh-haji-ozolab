<?php

use App\Models\Pembimbing;
use App\Models\User;

beforeEach(function () {
    $this->actingAs(User::factory()->superadmin()->create());
});

test('pembimbing index renders', function () {
    Pembimbing::factory()->count(2)->create();
    $this->get(route('pembimbing.index'))->assertOk();
});

test('pembimbing index can filter by tipe', function () {
    Pembimbing::factory()->pembimbing()->create(['nama' => 'Guide A']);
    Pembimbing::factory()->muthawwif()->create(['nama' => 'Guide B']);

    $this->get(route('pembimbing.index', ['tipe' => 'pembimbing']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->where('pembimbing.total', 1));
});

test('pembimbing index can search by nama', function () {
    Pembimbing::factory()->create(['nama' => 'Ahmad Fauzi']);
    Pembimbing::factory()->create(['nama' => 'Budi Santoso']);

    $this->get(route('pembimbing.index', ['q' => 'Ahmad']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->where('pembimbing.total', 1));
});

test('pembimbing can be created', function () {
    $payload = [
        'nama' => 'Test Pembimbing',
        'tipe' => 'pembimbing',
        'telepon' => '081234567890',
        'whatsapp' => '6281234567890',
        'email' => 'test@example.com',
        'bio' => 'A test bio.',
        'sertifikasi' => 'Sertifikasi Kemenag',
        'is_active' => true,
    ];

    $this->post(route('pembimbing.store'), $payload)->assertRedirect();

    $created = Pembimbing::where('nama', 'Test Pembimbing')->first();
    expect($created)->not->toBeNull();
    expect($created->tipe)->toBe('pembimbing');
    expect($created->email)->toBe('test@example.com');
});

test('pembimbing validation rejects missing required fields', function () {
    $this->post(route('pembimbing.store'), [])
        ->assertSessionHasErrors(['nama', 'tipe']);
});

test('pembimbing can be updated', function () {
    $p = Pembimbing::factory()->create(['nama' => 'Old Name']);

    $this->put(route('pembimbing.update', $p), [
        'nama' => 'New Name',
        'tipe' => $p->tipe,
    ])->assertRedirect();

    expect($p->fresh()->nama)->toBe('New Name');
});

test('pembimbing can be soft-deleted', function () {
    $p = Pembimbing::factory()->create();

    $this->delete(route('pembimbing.destroy', $p))
        ->assertRedirect(route('pembimbing.index'));

    expect(Pembimbing::find($p->id))->toBeNull();
    expect(Pembimbing::withTrashed()->find($p->id)?->trashed())->toBeTrue();
});

test('pembimbing show page renders', function () {
    $p = Pembimbing::factory()->create();
    $this->get(route('pembimbing.show', $p))->assertOk();
});

test('pembimbing create page renders', function () {
    $this->get(route('pembimbing.create'))->assertOk();
});

test('pembimbing edit page renders', function () {
    $p = Pembimbing::factory()->create();
    $this->get(route('pembimbing.edit', $p))->assertOk();
});

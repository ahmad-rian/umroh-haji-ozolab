<?php

use App\Models\Jamaah;
use App\Models\User;

beforeEach(function () {
    $this->user = User::factory()->superadmin()->create();
    $this->actingAs($this->user);
});

test('jamaah index renders', function () {
    Jamaah::factory()->count(3)->create();

    $this->get(route('jamaah.index'))->assertOk();
});

test('jamaah index supports search', function () {
    Jamaah::factory()->create(['nama_lengkap' => 'Ahmad Fauzi']);
    Jamaah::factory()->create(['nama_lengkap' => 'Siti Aminah']);

    $this->get(route('jamaah.index', ['q' => 'Ahmad']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->where('jamaah.total', 1)
        );
});

test('jamaah create form renders', function () {
    $this->get(route('jamaah.create'))->assertOk();
});

test('jamaah can be created with auto kode', function () {
    $payload = [
        'nama_lengkap' => 'Test Jamaah',
        'jenis_kelamin' => 'L',
        'tanggal_lahir' => '1980-01-15',
        'status' => 'calon',
    ];

    $this->post(route('jamaah.store'), $payload)
        ->assertRedirect();

    $created = Jamaah::where('nama_lengkap', 'Test Jamaah')->first();
    expect($created)->not->toBeNull();
    expect($created->kode_jamaah)->toStartWith('JMH-');
    expect($created->slug)->not->toBeEmpty();
    expect($created->created_by)->toBe($this->user->id);
});

test('jamaah validation rejects missing required fields', function () {
    $this->post(route('jamaah.store'), [])
        ->assertSessionHasErrors([
            'nama_lengkap',
            'jenis_kelamin',
            'tanggal_lahir',
            'status',
        ]);
});

test('jamaah show page renders', function () {
    $j = Jamaah::factory()->create();

    $this->get(route('jamaah.show', $j))->assertOk();
});

test('jamaah edit page renders', function () {
    $j = Jamaah::factory()->create();

    $this->get(route('jamaah.edit', $j))->assertOk();
});

test('jamaah can be updated', function () {
    $j = Jamaah::factory()->create(['nama_lengkap' => 'Old Name']);

    $this->put(route('jamaah.update', $j), [
        'nama_lengkap' => 'New Name',
        'jenis_kelamin' => $j->jenis_kelamin,
        'tanggal_lahir' => $j->tanggal_lahir->format('Y-m-d'),
        'status' => 'terdaftar',
    ])->assertRedirect();

    expect($j->fresh()->nama_lengkap)->toBe('New Name');
    expect($j->fresh()->status)->toBe('terdaftar');
});

test('jamaah can be soft-deleted', function () {
    $j = Jamaah::factory()->create();

    $this->delete(route('jamaah.destroy', $j))
        ->assertRedirect(route('jamaah.index'));

    expect(Jamaah::find($j->id))->toBeNull();
    expect(Jamaah::withTrashed()->find($j->id)?->trashed())->toBeTrue();
});

test('jamaah requires authentication', function () {
    auth()->logout();

    $this->get(route('jamaah.index'))->assertRedirect(route('login'));
});

test('jamaah kode is sequential within year', function () {
    $j1 = Jamaah::factory()->create();
    $j2 = Jamaah::factory()->create();

    expect((int) substr($j2->kode_jamaah, -4))
        ->toBe((int) substr($j1->kode_jamaah, -4) + 1);
});

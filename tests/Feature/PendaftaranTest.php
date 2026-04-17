<?php

use App\Models\Jamaah;
use App\Models\Keberangkatan;
use App\Models\Layanan;
use App\Models\Paket;
use App\Models\Pendaftaran;
use App\Models\User;

beforeEach(function () {
    $this->user = User::factory()->superadmin()->create();
    $this->actingAs($this->user);
});

test('pendaftaran index renders', function () {
    Pendaftaran::factory()->count(3)->create();

    $this->get(route('pendaftaran.index'))->assertOk();
});

test('pendaftaran index filters by status', function () {
    Pendaftaran::factory()->pending()->create();
    Pendaftaran::factory()->lunas()->create();

    $this->get(route('pendaftaran.index', ['status' => 'pending']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->where('pendaftaran.total', 1)
        );
});

test('pendaftaran index supports search', function () {
    $jamaah = Jamaah::factory()->create(['nama_lengkap' => 'Ahmad Fauzi']);
    Pendaftaran::factory()->create(['jamaah_id' => $jamaah->id]);
    Pendaftaran::factory()->create();

    $this->get(route('pendaftaran.index', ['q' => 'Ahmad']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->where('pendaftaran.total', 1)
        );
});

test('pendaftaran create page renders', function () {
    $this->get(route('pendaftaran.create'))->assertOk();
});

test('pendaftaran can be stored with layanan', function () {
    $jamaah = Jamaah::factory()->create();
    $paket = Paket::factory()->create();
    $keberangkatan = Keberangkatan::factory()->create(['status' => 'open']);
    $layanan = Layanan::factory()->create(['is_active' => true, 'harga_default' => 500000]);

    $payload = [
        'jamaah_id' => $jamaah->id,
        'paket_id' => $paket->id,
        'keberangkatan_id' => $keberangkatan->id,
        'tipe_kamar' => 'double',
        'harga_paket' => 30000000,
        'diskon' => 1000000,
        'status' => 'pending',
        'catatan' => 'Test catatan',
        'layanan' => [
            [
                'id' => $layanan->id,
                'harga' => 500000,
                'qty' => 2,
                'catatan' => 'Extra',
            ],
        ],
    ];

    $this->post(route('pendaftaran.store'), $payload)
        ->assertRedirect();

    $created = Pendaftaran::where('jamaah_id', $jamaah->id)->first();
    expect($created)->not->toBeNull();
    expect($created->nomor_pendaftaran)->toStartWith('REG-');
    expect($created->created_by)->toBe($this->user->id);
    expect($created->harga_layanan)->toBe('1000000.00');
    expect($created->layanan)->toHaveCount(1);
});

test('pendaftaran validation rejects missing required fields', function () {
    $this->post(route('pendaftaran.store'), [])
        ->assertSessionHasErrors([
            'jamaah_id',
            'paket_id',
            'tipe_kamar',
            'harga_paket',
            'status',
        ]);
});

test('pendaftaran show page renders', function () {
    $p = Pendaftaran::factory()->create();

    $this->get(route('pendaftaran.show', $p))->assertOk();
});

test('pendaftaran edit page renders', function () {
    $p = Pendaftaran::factory()->create();

    $this->get(route('pendaftaran.edit', $p))->assertOk();
});

test('pendaftaran can be updated', function () {
    $p = Pendaftaran::factory()->create(['status' => 'pending']);

    $this->put(route('pendaftaran.update', $p), [
        'jamaah_id' => $p->jamaah_id,
        'paket_id' => $p->paket_id,
        'tipe_kamar' => $p->tipe_kamar,
        'harga_paket' => $p->harga_paket,
        'status' => 'confirmed',
    ])->assertRedirect();

    expect($p->fresh()->status)->toBe('confirmed');
});

test('pendaftaran can be soft-deleted', function () {
    $p = Pendaftaran::factory()->create();

    $this->delete(route('pendaftaran.destroy', $p))
        ->assertRedirect(route('pendaftaran.index'));

    expect(Pendaftaran::find($p->id))->toBeNull();
    expect(Pendaftaran::withTrashed()->find($p->id)?->trashed())->toBeTrue();
});

test('pendaftaran requires authentication', function () {
    auth()->logout();

    $this->get(route('pendaftaran.index'))->assertRedirect(route('login'));
});

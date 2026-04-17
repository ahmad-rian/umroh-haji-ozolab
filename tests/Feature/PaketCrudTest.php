<?php

use App\Models\Hotel;
use App\Models\Layanan;
use App\Models\Paket;
use App\Models\User;

beforeEach(function () {
    $this->actingAs(User::factory()->superadmin()->create());
});

test('paket index renders', function () {
    Paket::factory()->count(2)->create();
    $this->get(route('paket.index'))->assertOk();
});

test('paket can be created with auto kode', function () {
    $hotelMekkah = Hotel::factory()->mekkah()->create();
    $hotelMadinah = Hotel::factory()->madinah()->create();
    $layanan = Layanan::factory()->create();

    $payload = [
        'jenis' => 'umroh',
        'kategori' => 'standard',
        'nama_paket' => 'Paket Test',
        'durasi_hari' => 9,
        'harga_double' => 30_000_000,
        'harga_triple' => 28_000_000,
        'harga_quad' => 26_000_000,
        'dp_minimum' => 5_000_000,
        'kelas_penerbangan' => 'economy',
        'kuota_total' => 45,
        'hotel_mekkah_id' => $hotelMekkah->id,
        'hotel_madinah_id' => $hotelMadinah->id,
        'layanan' => [
            [
                'id' => $layanan->id,
                'included' => true,
                'harga_tambahan' => 0,
            ],
        ],
    ];

    $this->post(route('paket.store'), $payload)->assertRedirect();

    $created = Paket::where('nama_paket', 'Paket Test')->first();
    expect($created)->not->toBeNull();
    expect($created->kode_paket)->toStartWith('PKT-UMR');
    expect($created->layanan)->toHaveCount(1);
});

test('paket validation rejects invalid jenis', function () {
    $this->post(route('paket.store'), [
        'jenis' => 'invalid',
    ])->assertSessionHasErrors(['jenis']);
});

test('paket can be updated', function () {
    $p = Paket::factory()->create(['nama_paket' => 'Old']);

    $this->put(route('paket.update', $p), [
        'jenis' => $p->jenis,
        'kategori' => $p->kategori,
        'nama_paket' => 'New Name',
        'durasi_hari' => $p->durasi_hari,
        'harga_double' => $p->harga_double,
        'harga_triple' => $p->harga_triple,
        'harga_quad' => $p->harga_quad,
        'dp_minimum' => $p->dp_minimum,
        'kelas_penerbangan' => $p->kelas_penerbangan,
        'kuota_total' => $p->kuota_total,
    ])->assertRedirect();

    expect($p->fresh()->nama_paket)->toBe('New Name');
});

test('paket can be soft-deleted', function () {
    $p = Paket::factory()->create();

    $this->delete(route('paket.destroy', $p))
        ->assertRedirect(route('paket.index'));

    expect(Paket::find($p->id))->toBeNull();
});

test('paket can be duplicated', function () {
    $original = Paket::factory()->create(['nama_paket' => 'Original']);
    $layanan = Layanan::factory()->create();
    $original->layanan()->attach($layanan->id, [
        'included' => true,
        'harga_tambahan' => 100_000,
    ]);

    $this->post(route('paket.duplicate', $original))->assertRedirect();

    $copy = Paket::where('nama_paket', 'Original (Copy)')->first();
    expect($copy)->not->toBeNull();
    expect($copy->id)->not->toBe($original->id);
    expect($copy->kode_paket)->not->toBe($original->kode_paket);
    expect($copy->layanan)->toHaveCount(1);
});

test('paket show page renders', function () {
    $p = Paket::factory()->create();
    $this->get(route('paket.show', $p))->assertOk();
});

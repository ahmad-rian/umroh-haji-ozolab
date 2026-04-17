<?php

use App\Models\Agen;
use App\Models\Pendaftaran;
use App\Models\User;

beforeEach(function () {
    $this->actingAs(User::factory()->superadmin()->create());
});

test('agen index renders', function () {
    Agen::factory()->count(3)->create();
    $this->get(route('agen.index'))->assertOk();
});

test('agen index can search by nama or kode_referral', function () {
    Agen::factory()->create(['nama' => 'Travel Barokah Jaya']);
    Agen::factory()->create(['nama' => 'Travel Sukses Mandiri']);

    $this->get(route('agen.index', ['q' => 'Barokah']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->where('agen.total', 1));
});

test('agen can be created and auto-generates kode_referral', function () {
    $payload = [
        'nama' => 'Agen Mitra Jaya',
        'kontak' => 'Pak Ahmad',
        'whatsapp' => '6281234567890',
        'email' => 'mitra@example.test',
        'komisi_persen' => 2.5,
        'is_active' => true,
    ];

    $this->post(route('agen.store'), $payload)->assertRedirect();

    $agen = Agen::where('nama', 'Agen Mitra Jaya')->first();
    expect($agen)->not->toBeNull();
    expect($agen->kode_referral)->toStartWith('AGN-');
});

test('agen validation rejects missing required fields', function () {
    $this->post(route('agen.store'), [])
        ->assertSessionHasErrors(['nama', 'komisi_persen']);
});

test('agen validation rejects invalid komisi_persen', function () {
    $this->post(route('agen.store'), [
        'nama' => 'Test',
        'komisi_persen' => 150,
    ])->assertSessionHasErrors('komisi_persen');
});

test('agen can be updated', function () {
    $agen = Agen::factory()->create(['nama' => 'Lama']);

    $this->put(route('agen.update', $agen), [
        'nama' => 'Baru',
        'komisi_persen' => $agen->komisi_persen,
        'is_active' => true,
    ])->assertRedirect();

    expect($agen->fresh()->nama)->toBe('Baru');
});

test('agen can be soft-deleted', function () {
    $agen = Agen::factory()->create();
    $this->delete(route('agen.destroy', $agen))->assertRedirect(route('agen.index'));
    expect(Agen::find($agen->id))->toBeNull();
    expect(Agen::withTrashed()->find($agen->id)?->trashed())->toBeTrue();
});

test('agen show page computes komisi based on confirmed pendaftaran', function () {
    $agen = Agen::factory()->create(['komisi_persen' => 5]);

    Pendaftaran::factory()->for($agen)->create([
        'status' => 'confirmed',
        'harga_paket' => 10_000_000,
        'harga_layanan' => 0,
        'diskon' => 0,
    ]);
    Pendaftaran::factory()->for($agen)->create([
        'status' => 'lunas',
        'harga_paket' => 20_000_000,
        'harga_layanan' => 0,
        'diskon' => 0,
    ]);
    // pending pendaftaran should not count toward komisi
    Pendaftaran::factory()->for($agen)->create([
        'status' => 'pending',
        'harga_paket' => 5_000_000,
        'harga_layanan' => 0,
        'diskon' => 0,
    ]);

    $response = $this->get(route('agen.show', $agen))->assertOk();
    $props = $response->viewData('page')['props'];
    expect((float) $props['totalPendapatan'])->toBe(30_000_000.0);
    expect((float) $props['totalKomisi'])->toBe(1_500_000.0);
});

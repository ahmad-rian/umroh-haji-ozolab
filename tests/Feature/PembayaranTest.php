<?php

use App\Models\Pembayaran;
use App\Models\Pendaftaran;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

beforeEach(function () {
    $this->actingAs(User::factory()->superadmin()->create());
});

test('pembayaran index renders', function () {
    Pembayaran::factory()->count(2)->create();
    $this->get(route('pembayaran.index'))->assertOk();
});

test('pembayaran index can filter by status', function () {
    Pembayaran::factory()->create(['status' => 'pending']);
    Pembayaran::factory()->verified()->create();

    $this->get(route('pembayaran.index', ['status' => 'verified']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->where('pembayaran.total', 1));
});

test('pembayaran index can filter by tipe', function () {
    Pembayaran::factory()->create(['tipe' => 'dp']);
    Pembayaran::factory()->create(['tipe' => 'cicilan']);

    $this->get(route('pembayaran.index', ['tipe' => 'dp']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->where('pembayaran.total', 1));
});

test('pembayaran index can search by kode', function () {
    $pembayaran = Pembayaran::factory()->create();

    $this->get(route('pembayaran.index', ['q' => $pembayaran->kode_pembayaran]))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->where('pembayaran.total', 1));
});

test('pembayaran create renders', function () {
    $this->get(route('pembayaran.create'))->assertOk();
});

test('pembayaran can be stored', function () {
    $pendaftaran = Pendaftaran::factory()->create();

    $payload = [
        'pendaftaran_id' => $pendaftaran->id,
        'jumlah' => 5000000,
        'tipe' => 'dp',
        'metode' => 'transfer_bank',
        'tanggal_bayar' => '2026-04-16',
        'rekening_pengirim' => 'BCA 1234567890',
        'keterangan' => 'Pembayaran DP',
    ];

    $this->post(route('pembayaran.store'), $payload)->assertRedirect();

    $created = Pembayaran::where('pendaftaran_id', $pendaftaran->id)->first();
    expect($created)->not->toBeNull();
    expect($created->kode_pembayaran)->toStartWith('PAY-');
    expect((float) $created->jumlah)->toBe(5000000.0);
});

test('pembayaran store with bukti_bayar', function () {
    Storage::fake('public');
    $pendaftaran = Pendaftaran::factory()->create();

    $payload = [
        'pendaftaran_id' => $pendaftaran->id,
        'jumlah' => 1000000,
        'tipe' => 'cicilan',
        'metode' => 'qris',
        'tanggal_bayar' => '2026-04-16',
        'bukti_bayar' => UploadedFile::fake()->image('bukti.jpg'),
    ];

    $this->post(route('pembayaran.store'), $payload)->assertRedirect();

    $created = Pembayaran::where('pendaftaran_id', $pendaftaran->id)->first();
    expect($created->bukti_bayar)->not->toBeNull();
    Storage::disk('public')->assertExists($created->bukti_bayar);
});

test('pembayaran store validates required fields', function () {
    $this->post(route('pembayaran.store'), [])
        ->assertSessionHasErrors(['pendaftaran_id', 'jumlah', 'tipe', 'metode', 'tanggal_bayar']);
});

test('pembayaran show renders', function () {
    $pembayaran = Pembayaran::factory()->create();
    $this->get(route('pembayaran.show', $pembayaran))->assertOk();
});

test('pembayaran can be updated', function () {
    $pembayaran = Pembayaran::factory()->create(['jumlah' => 1000000]);

    $this->put(route('pembayaran.update', $pembayaran), [
        'pendaftaran_id' => $pembayaran->pendaftaran_id,
        'jumlah' => 2000000,
        'tipe' => $pembayaran->tipe,
        'metode' => $pembayaran->metode,
        'tanggal_bayar' => $pembayaran->tanggal_bayar->format('Y-m-d'),
    ])->assertRedirect();

    expect((float) $pembayaran->fresh()->jumlah)->toBe(2000000.0);
});

test('pembayaran can be verified', function () {
    $pendaftaran = Pendaftaran::factory()->create([
        'status' => 'confirmed',
        'total_harga' => 30000000,
        'total_terbayar' => 0,
        'sisa_tagihan' => 30000000,
    ]);

    $pembayaran = Pembayaran::factory()->create([
        'pendaftaran_id' => $pendaftaran->id,
        'jumlah' => 5000000,
        'status' => 'pending',
    ]);

    $this->post(route('pembayaran.verify', $pembayaran))
        ->assertRedirect();

    $pembayaran->refresh();
    expect($pembayaran->status)->toBe('verified');
    expect($pembayaran->verified_by)->not->toBeNull();
    expect($pembayaran->verified_at)->not->toBeNull();

    $pendaftaran->refresh();
    expect((float) $pendaftaran->total_terbayar)->toBe(5000000.0);
    expect((float) $pendaftaran->sisa_tagihan)->toBe((float) $pendaftaran->total_harga - 5000000.0);
});

test('pembayaran can be rejected', function () {
    $pembayaran = Pembayaran::factory()->create(['status' => 'pending']);

    $this->post(route('pembayaran.reject', $pembayaran), [
        'alasan_reject' => 'Bukti tidak valid',
    ])->assertRedirect();

    $pembayaran->refresh();
    expect($pembayaran->status)->toBe('rejected');
    expect($pembayaran->alasan_reject)->toBe('Bukti tidak valid');
});

test('pembayaran reject requires alasan', function () {
    $pembayaran = Pembayaran::factory()->create(['status' => 'pending']);

    $this->post(route('pembayaran.reject', $pembayaran), [])
        ->assertSessionHasErrors(['alasan_reject']);
});

test('pembayaran can be soft deleted', function () {
    $pembayaran = Pembayaran::factory()->create();

    $this->delete(route('pembayaran.destroy', $pembayaran))
        ->assertRedirect(route('pembayaran.index'));

    expect(Pembayaran::find($pembayaran->id))->toBeNull();
    expect(Pembayaran::withTrashed()->find($pembayaran->id)?->trashed())->toBeTrue();
});

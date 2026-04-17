<?php

use App\Models\DokumenJamaah;
use App\Models\Jamaah;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

beforeEach(function () {
    $this->actingAs(User::factory()->superadmin()->create());
});

test('dokumen index renders', function () {
    DokumenJamaah::factory()->count(2)->create();
    $this->get(route('dokumen.index'))->assertOk();
});

test('dokumen index can filter by tipe_dokumen', function () {
    DokumenJamaah::factory()->create(['tipe_dokumen' => 'ktp']);
    DokumenJamaah::factory()->create(['tipe_dokumen' => 'paspor']);

    $this->get(route('dokumen.index', ['tipe_dokumen' => 'ktp']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->where('dokumen.total', 1));
});

test('dokumen index can filter by status', function () {
    DokumenJamaah::factory()->create(['status' => 'belum_upload']);
    DokumenJamaah::factory()->uploaded()->create();

    $this->get(route('dokumen.index', ['status' => 'diupload']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->where('dokumen.total', 1));
});

test('dokumen index can search by jamaah name', function () {
    $jamaah = Jamaah::factory()->create(['nama_lengkap' => 'Ahmad Fauzi']);
    DokumenJamaah::factory()->create(['jamaah_id' => $jamaah->id]);
    DokumenJamaah::factory()->create();

    $this->get(route('dokumen.index', ['q' => 'Ahmad Fauzi']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->where('dokumen.total', 1));
});

test('dokumen create renders', function () {
    $this->get(route('dokumen.create'))->assertOk();
});

test('dokumen can be stored without file', function () {
    $jamaah = Jamaah::factory()->create();

    $payload = [
        'jamaah_id' => $jamaah->id,
        'tipe_dokumen' => 'ktp',
        'nomor_dokumen' => '1234567890123456',
    ];

    $this->post(route('dokumen.store'), $payload)->assertRedirect();

    $created = DokumenJamaah::where('jamaah_id', $jamaah->id)->first();
    expect($created)->not->toBeNull();
    expect($created->status)->toBe('belum_upload');
    expect($created->tipe_dokumen)->toBe('ktp');
});

test('dokumen can be stored with file upload', function () {
    Storage::fake('public');
    $jamaah = Jamaah::factory()->create();

    $payload = [
        'jamaah_id' => $jamaah->id,
        'tipe_dokumen' => 'paspor',
        'nomor_dokumen' => 'A1234567',
        'file' => UploadedFile::fake()->image('paspor.jpg'),
    ];

    $this->post(route('dokumen.store'), $payload)->assertRedirect();

    $created = DokumenJamaah::where('jamaah_id', $jamaah->id)->first();
    expect($created->status)->toBe('diupload');
    expect($created->file_path)->not->toBeNull();
    Storage::disk('public')->assertExists($created->file_path);
});

test('dokumen store validates required fields', function () {
    $this->post(route('dokumen.store'), [])
        ->assertSessionHasErrors(['jamaah_id', 'tipe_dokumen']);
});

test('dokumen show renders', function () {
    $dokumen = DokumenJamaah::factory()->create();
    $this->get(route('dokumen.show', $dokumen))->assertOk();
});

test('dokumen can be updated', function () {
    $dokumen = DokumenJamaah::factory()->create(['nomor_dokumen' => 'OLD123']);

    $this->put(route('dokumen.update', $dokumen), [
        'jamaah_id' => $dokumen->jamaah_id,
        'tipe_dokumen' => $dokumen->tipe_dokumen,
        'nomor_dokumen' => 'NEW456',
    ])->assertRedirect();

    expect($dokumen->fresh()->nomor_dokumen)->toBe('NEW456');
});

test('dokumen can be verified', function () {
    $dokumen = DokumenJamaah::factory()->uploaded()->create();

    $this->post(route('dokumen.verify', $dokumen))->assertRedirect();

    expect($dokumen->fresh()->status)->toBe('diverifikasi');
});

test('dokumen can be rejected', function () {
    $dokumen = DokumenJamaah::factory()->uploaded()->create();

    $this->post(route('dokumen.reject', $dokumen), [
        'catatan' => 'Dokumen tidak jelas',
    ])->assertRedirect();

    $dokumen->refresh();
    expect($dokumen->status)->toBe('ditolak');
    expect($dokumen->catatan)->toBe('Dokumen tidak jelas');
});

test('dokumen reject requires catatan', function () {
    $dokumen = DokumenJamaah::factory()->uploaded()->create();

    $this->post(route('dokumen.reject', $dokumen), [])
        ->assertSessionHasErrors(['catatan']);
});

test('dokumen can be soft deleted', function () {
    $dokumen = DokumenJamaah::factory()->create();

    $this->delete(route('dokumen.destroy', $dokumen))
        ->assertRedirect(route('dokumen.index'));

    expect(DokumenJamaah::find($dokumen->id))->toBeNull();
    expect(DokumenJamaah::withTrashed()->find($dokumen->id)?->trashed())->toBeTrue();
});

test('isPasporExpired returns true when paspor expires within 7 months', function () {
    $dokumen = DokumenJamaah::factory()->pasporExpiringSoon()->create();
    expect($dokumen->isPasporExpired())->toBeTrue();
});

test('isPasporExpired returns false for non-paspor documents', function () {
    $dokumen = DokumenJamaah::factory()->create([
        'tipe_dokumen' => 'ktp',
        'tanggal_kadaluarsa' => now()->addMonth(),
    ]);
    expect($dokumen->isPasporExpired())->toBeFalse();
});

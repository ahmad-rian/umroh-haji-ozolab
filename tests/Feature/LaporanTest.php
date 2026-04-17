<?php

use App\Models\DokumenJamaah;
use App\Models\Jamaah;
use App\Models\Keberangkatan;
use App\Models\Pembayaran;
use App\Models\Pendaftaran;
use App\Models\Perlengkapan;
use App\Models\PerlengkapanJamaah;
use App\Models\User;

beforeEach(function () {
    $this->actingAs(User::factory()->superadmin()->create());
});

test('laporan index renders', function () {
    $this->get(route('laporan.index'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->component('laporan/index'));
});

test('laporan jamaah renders', function () {
    Jamaah::factory()->count(2)->create();
    $this->get(route('laporan.jamaah'))->assertOk();
});

test('laporan jamaah exports CSV', function () {
    Jamaah::factory()->create(['nama_lengkap' => 'Ahmad Yani']);

    $response = $this->get(route('laporan.jamaah', ['export' => 1]));
    $response->assertOk();
    expect($response->headers->get('Content-Type'))->toContain('text/csv');
    expect($response->streamedContent())->toContain('Ahmad Yani');
});

test('laporan keuangan renders and shows summary', function () {
    $pendaftaran = Pendaftaran::factory()->create([
        'harga_paket' => 30_000_000,
        'harga_layanan' => 0,
        'diskon' => 0,
    ]);

    Pembayaran::factory()->create([
        'pendaftaran_id' => $pendaftaran->id,
        'jumlah' => 5_000_000,
        'status' => 'verified',
        'tanggal_bayar' => now()->format('Y-m-d'),
    ]);

    $this->get(route('laporan.keuangan'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('laporan/keuangan')
            ->has('summary.total_pemasukan')
            ->has('summary.total_piutang'),
        );
});

test('laporan keuangan exports CSV', function () {
    $pendaftaran = Pendaftaran::factory()->create();
    Pembayaran::factory()->create([
        'pendaftaran_id' => $pendaftaran->id,
        'status' => 'verified',
        'tanggal_bayar' => now()->format('Y-m-d'),
        'jumlah' => 1_000_000,
    ]);

    $response = $this->get(route('laporan.keuangan', [
        'from' => now()->startOfMonth()->format('Y-m-d'),
        'to' => now()->endOfMonth()->format('Y-m-d'),
        'export' => 1,
    ]));

    $response->assertOk();
    expect($response->headers->get('Content-Type'))->toContain('text/csv');
});

test('laporan keberangkatan renders', function () {
    Keberangkatan::factory()->count(2)->create();
    $this->get(route('laporan.keberangkatan'))->assertOk();
});

test('laporan keberangkatan exports CSV', function () {
    Keberangkatan::factory()->create(['nama_grup' => 'Grup Alpha']);
    $response = $this->get(route('laporan.keberangkatan', ['export' => 1]));
    $response->assertOk();
    expect($response->streamedContent())->toContain('Grup Alpha');
});

test('laporan dokumen renders', function () {
    DokumenJamaah::factory()->count(2)->create();
    $this->get(route('laporan.dokumen'))->assertOk();
});

test('laporan dokumen exports CSV', function () {
    DokumenJamaah::factory()->create();
    $response = $this->get(route('laporan.dokumen', ['export' => 1]));
    $response->assertOk();
});

test('laporan perlengkapan renders', function () {
    $perlengkapan = Perlengkapan::factory()->create();
    $jamaah = Jamaah::factory()->create();
    PerlengkapanJamaah::create([
        'perlengkapan_id' => $perlengkapan->id,
        'jamaah_id' => $jamaah->id,
        'qty' => 1,
        'status' => 'diterima',
        'tanggal_distribusi' => now()->format('Y-m-d'),
    ]);

    $this->get(route('laporan.perlengkapan'))->assertOk();
});

test('laporan perlengkapan exports CSV', function () {
    $response = $this->get(route('laporan.perlengkapan', ['export' => 1]));
    $response->assertOk();
});

test('laporan manifest renders', function () {
    $keberangkatan = Keberangkatan::factory()->create(['nama_grup' => 'Alpha']);
    Pendaftaran::factory()->for($keberangkatan)->create();

    $this->get(route('laporan.manifest', $keberangkatan))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->component('laporan/manifest'));
});

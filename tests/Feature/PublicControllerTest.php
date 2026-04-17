<?php

use App\Models\Hotel;
use App\Models\Keberangkatan;
use App\Models\Layanan;
use App\Models\Paket;
use App\Models\Pembimbing;

test('home renders without auth', function () {
    $this->get(route('home'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('public/home')
            ->has('featuredPakets')
            ->has('upcomingKeberangkatan')
            ->has('layanan')
            ->has('hotels')
            ->has('stats')
        );
});

test('paket index renders only active packages', function () {
    Paket::factory()->count(3)->create(['is_active' => true]);
    Paket::factory()->count(2)->create(['is_active' => false]);

    $this->get(route('public.paket.index'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('public/paket/index')
            ->where('pakets.total', 3)
        );
});

test('paket index filters by jenis', function () {
    Paket::factory()->create(['is_active' => true, 'jenis' => 'umroh']);
    Paket::factory()->create(['is_active' => true, 'jenis' => 'umroh']);
    Paket::factory()->create(['is_active' => true, 'jenis' => 'haji_reguler']);

    $this->get(route('public.paket.index', ['jenis' => 'umroh']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->where('pakets.total', 2));
});

test('paket index searches by name', function () {
    Paket::factory()->create([
        'is_active' => true,
        'nama_paket' => 'Paket Barokah Mekkah 12 Hari',
    ]);
    Paket::factory()->create([
        'is_active' => true,
        'nama_paket' => 'Paket Sederhana 9 Hari',
    ]);

    $this->get(route('public.paket.index', ['q' => 'barokah']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->where('pakets.total', 1));
});

test('paket show renders for active paket', function () {
    $paket = Paket::factory()->create(['is_active' => true]);

    $this->get(route('public.paket.show', $paket))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('public/paket/show')
            ->where('paket.slug', $paket->slug)
            ->has('keberangkatans')
            ->has('related')
        );
});

test('paket show 404 for inactive paket', function () {
    $paket = Paket::factory()->create(['is_active' => false]);

    $this->get(route('public.paket.show', $paket))->assertNotFound();
});

test('paket show returns related packages with same jenis', function () {
    $paket = Paket::factory()->create([
        'is_active' => true,
        'jenis' => 'umroh',
    ]);
    Paket::factory()->count(2)->create([
        'is_active' => true,
        'jenis' => 'umroh',
    ]);
    Paket::factory()->create(['is_active' => true, 'jenis' => 'haji_plus']);

    $this->get(route('public.paket.show', $paket))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->has('related', 2));
});

test('keberangkatan index lists open departures in the future', function () {
    $paket = Paket::factory()->create(['is_active' => true]);

    Keberangkatan::factory()->count(2)->create([
        'paket_id' => $paket->id,
        'status' => 'open',
        'tanggal_berangkat' => now()->addMonth(),
    ]);

    Keberangkatan::factory()->create([
        'paket_id' => $paket->id,
        'status' => 'completed',
        'tanggal_berangkat' => now()->subMonth(),
    ]);
    Keberangkatan::factory()->create([
        'paket_id' => $paket->id,
        'status' => 'open',
        'tanggal_berangkat' => now()->subDay(),
    ]);

    $this->get(route('public.keberangkatan.index'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('public/keberangkatan/index')
            ->has('keberangkatans', 2)
        );
});

test('tentang page renders with stats', function () {
    $this->get(route('public.tentang'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('public/tentang')
            ->has('stats.jamaah_berangkat')
            ->has('stats.paket_aktif')
            ->has('stats.keberangkatan_tahun_ini')
            ->has('stats.pembimbing')
        );
});

test('kontak page renders', function () {
    $this->get(route('public.kontak'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->component('public/kontak'));
});

test('home stats count active resources', function () {
    Paket::factory()->count(4)->create(['is_active' => true]);
    Hotel::factory()->count(2)->create(['is_active' => true]);
    Layanan::factory()->count(2)->create(['is_active' => true]);
    Pembimbing::factory()->count(3)->create(['is_active' => true]);

    $this->get(route('home'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->where('stats.paket_aktif', 4)
            ->where('stats.pembimbing', 3)
        );
});

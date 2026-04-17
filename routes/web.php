<?php

use App\Http\Controllers\AgenController;
use App\Http\Controllers\CaptchaController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\DokumenJamaahController;
use App\Http\Controllers\HotelController;
use App\Http\Controllers\JamaahController;
use App\Http\Controllers\KeberangkatanController;
use App\Http\Controllers\LaporanController;
use App\Http\Controllers\LayananController;
use App\Http\Controllers\LlmsTxtController;
use App\Http\Controllers\ManasikController;
use App\Http\Controllers\PaketController;
use App\Http\Controllers\PembayaranController;
use App\Http\Controllers\PembimbingController;
use App\Http\Controllers\PendaftaranController;
use App\Http\Controllers\PenerbanganController;
use App\Http\Controllers\PengaturanController;
use App\Http\Controllers\PerlengkapanController;
use App\Http\Controllers\PublicController;
use App\Http\Controllers\RoleController;
use App\Http\Controllers\SitemapController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

Route::get('/sitemap.xml', SitemapController::class)->name('sitemap');
Route::get('/llms.txt', LlmsTxtController::class)->name('llms-txt');

Route::get('/', [PublicController::class, 'home'])->name('home');
Route::get('/paket', [PublicController::class, 'paketIndex'])->name('public.paket.index');
Route::get('/paket/{paket:slug}', [PublicController::class, 'paketShow'])->name('public.paket.show');
Route::get('/keberangkatan', [PublicController::class, 'keberangkatanIndex'])->name('public.keberangkatan.index');
Route::get('/tentang-kami', [PublicController::class, 'tentang'])->name('public.tentang');
Route::get('/kontak', [PublicController::class, 'kontak'])->name('public.kontak');

Route::get('/captcha/image', [CaptchaController::class, 'image'])->name('captcha.image');

Route::middleware(['auth'])->prefix('admin')->group(function () {
    Route::get('dashboard', DashboardController::class)
        ->middleware('permission:dashboard.view')
        ->name('dashboard');

    Route::middleware('permission:jamaah.view')->group(function () {
        Route::resource('jamaah', JamaahController::class);
    });

    Route::middleware('permission:hotel.view')->group(function () {
        Route::resource('hotel', HotelController::class);
    });

    Route::middleware('permission:layanan.view')->group(function () {
        Route::resource('layanan', LayananController::class);
    });

    Route::middleware('permission:pembimbing.view')->group(function () {
        Route::resource('pembimbing', PembimbingController::class);
    });

    Route::middleware('permission:keberangkatan.view')->group(function () {
        Route::resource('keberangkatan', KeberangkatanController::class);
    });

    Route::middleware('permission:paket.view')->group(function () {
        Route::post('paket/{paket}/duplicate', [PaketController::class, 'duplicate'])
            ->middleware('permission:paket.create')
            ->name('paket.duplicate');
        Route::resource('paket', PaketController::class);
    });

    Route::middleware('permission:pendaftaran.view')->group(function () {
        Route::resource('pendaftaran', PendaftaranController::class);
    });

    Route::middleware('permission:penerbangan.view')->group(function () {
        Route::resource('penerbangan', PenerbanganController::class);
    });

    Route::middleware('permission:dokumen.view')->group(function () {
        Route::post('dokumen/{dokumen}/verify', [DokumenJamaahController::class, 'verify'])
            ->middleware('permission:dokumen.verify')
            ->name('dokumen.verify');
        Route::post('dokumen/{dokumen}/reject', [DokumenJamaahController::class, 'reject'])
            ->middleware('permission:dokumen.verify')
            ->name('dokumen.reject');
        Route::resource('dokumen', DokumenJamaahController::class)->parameters(['dokumen' => 'dokumen']);
    });

    Route::middleware('permission:pembayaran.view')->group(function () {
        Route::post('pembayaran/{pembayaran}/verify', [PembayaranController::class, 'verify'])
            ->middleware('permission:pembayaran.verify')
            ->name('pembayaran.verify');
        Route::post('pembayaran/{pembayaran}/reject', [PembayaranController::class, 'reject'])
            ->middleware('permission:pembayaran.verify')
            ->name('pembayaran.reject');
        Route::resource('pembayaran', PembayaranController::class);
    });

    Route::middleware('permission:manasik.view')->group(function () {
        Route::post('manasik/{manasik}/absensi', [ManasikController::class, 'absensi'])->name('manasik.absensi.store');
        Route::get('manasik/{manasik}/absensi', [ManasikController::class, 'showAbsensi'])->name('manasik.absensi');
        Route::resource('manasik', ManasikController::class);
    });

    Route::middleware('permission:perlengkapan.view')->group(function () {
        Route::post('perlengkapan/{perlengkapan}/distribusi', [PerlengkapanController::class, 'distribusi'])->name('perlengkapan.distribusi');
        Route::resource('perlengkapan', PerlengkapanController::class);
    });

    Route::middleware('permission:agen.view')->group(function () {
        Route::resource('agen', AgenController::class);
    });

    Route::middleware('permission:pengaturan.view')->group(function () {
        Route::get('pengaturan', [PengaturanController::class, 'edit'])->name('pengaturan.edit');
        Route::put('pengaturan', [PengaturanController::class, 'update'])
            ->middleware('permission:pengaturan.update')
            ->name('pengaturan.update');
    });

    Route::middleware('permission:users.view')->group(function () {
        Route::post('users/{user}/toggle-active', [UserController::class, 'toggleActive'])
            ->middleware('permission:users.toggle-active')
            ->name('users.toggle-active');
        Route::resource('users', UserController::class);
    });

    Route::middleware('permission:roles.view')->group(function () {
        Route::resource('roles', RoleController::class)->except(['show']);
    });

    Route::middleware('permission:laporan.view')->prefix('laporan')->name('laporan.')->group(function () {
        Route::get('/', [LaporanController::class, 'index'])->name('index');
        Route::get('jamaah', [LaporanController::class, 'jamaah'])->name('jamaah');
        Route::get('keuangan', [LaporanController::class, 'keuangan'])->name('keuangan');
        Route::get('keberangkatan', [LaporanController::class, 'keberangkatan'])->name('keberangkatan');
        Route::get('dokumen', [LaporanController::class, 'dokumen'])->name('dokumen');
        Route::get('perlengkapan', [LaporanController::class, 'perlengkapan'])->name('perlengkapan');
        Route::get('manifest/{keberangkatan}', [LaporanController::class, 'manifest'])->name('manifest');
    });
});

require __DIR__.'/settings.php';

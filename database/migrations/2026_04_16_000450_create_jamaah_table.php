<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('jamaah', function (Blueprint $table) {
            $table->ulid('id')->primary();
            $table->string('slug')->unique();
            $table->string('kode_jamaah', 20)->unique();

            $table->string('nama_lengkap');
            $table->string('nama_paspor')->nullable();
            $table->string('nik', 16)->nullable();
            $table->enum('jenis_kelamin', ['L', 'P']);
            $table->string('tempat_lahir')->nullable();
            $table->date('tanggal_lahir');
            $table->string('golongan_darah', 3)->nullable();

            $table->string('telepon', 20)->nullable();
            $table->string('whatsapp', 20)->nullable();
            $table->string('email')->nullable();

            $table->text('alamat')->nullable();
            $table->string('kelurahan')->nullable();
            $table->string('kecamatan')->nullable();
            $table->string('kabupaten')->nullable();
            $table->string('provinsi')->nullable();
            $table->string('kode_pos', 10)->nullable();

            $table->string('nomor_paspor', 20)->nullable();
            $table->date('paspor_berlaku_sampai')->nullable();
            $table->string('paspor_tempat_terbit')->nullable();
            $table->string('foto_paspor')->nullable();

            $table->string('foto_ktp')->nullable();
            $table->string('foto_kk')->nullable();
            $table->string('foto_buku_nikah')->nullable();
            $table->string('foto_akte_lahir')->nullable();
            $table->string('pas_foto')->nullable();
            $table->string('foto_vaksin')->nullable();

            $table->text('riwayat_penyakit')->nullable();
            $table->text('alergi')->nullable();
            $table->string('ukuran_baju', 5)->nullable();
            $table->string('ukuran_sepatu', 5)->nullable();

            $table->foreignUlid('mahram_id')->nullable()->constrained('jamaah')->nullOnDelete();
            $table->string('hubungan_mahram')->nullable();

            $table->enum('status', [
                'calon', 'terdaftar', 'proses_dokumen',
                'siap_berangkat', 'berangkat', 'selesai', 'batal',
            ])->default('calon');

            $table->text('catatan')->nullable();
            $table->foreignUlid('created_by')->nullable()->constrained('users')->nullOnDelete();

            $table->softDeletes();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('jamaah');
    }
};

<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('dokumen_jamaah', function (Blueprint $table) {
            $table->ulid('id')->primary();
            $table->foreignUlid('jamaah_id')->constrained('jamaah')->cascadeOnDelete();
            $table->foreignUlid('pendaftaran_id')->nullable()->constrained('pendaftaran')->nullOnDelete();
            $table->enum('tipe_dokumen', [
                'ktp', 'kk', 'paspor', 'foto', 'vaksin_meningitis',
                'vaksin_covid', 'buku_nikah', 'akte_lahir', 'surat_mahram', 'lainnya',
            ]);
            $table->string('file_path')->nullable();
            $table->string('nomor_dokumen')->nullable();
            $table->date('tanggal_terbit')->nullable();
            $table->date('tanggal_kadaluarsa')->nullable();
            $table->enum('status', ['belum_upload', 'diupload', 'diverifikasi', 'ditolak'])->default('belum_upload');
            $table->text('catatan')->nullable();
            $table->softDeletes();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('dokumen_jamaah');
    }
};

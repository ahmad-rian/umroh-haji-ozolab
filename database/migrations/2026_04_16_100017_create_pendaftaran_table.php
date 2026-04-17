<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('pendaftaran', function (Blueprint $table) {
            $table->ulid('id')->primary();
            $table->string('slug')->unique();
            $table->string('nomor_pendaftaran', 20)->unique();

            $table->foreignUlid('jamaah_id')->constrained('jamaah')->cascadeOnDelete();
            $table->foreignUlid('paket_id')->constrained('paket')->cascadeOnDelete();
            $table->foreignUlid('keberangkatan_id')->nullable()->constrained('keberangkatan')->nullOnDelete();

            $table->enum('tipe_kamar', ['quad', 'triple', 'double', 'single'])->default('quad');

            $table->decimal('harga_paket', 15, 2)->default(0);
            $table->decimal('harga_layanan', 15, 2)->default(0);
            $table->decimal('diskon', 15, 2)->default(0);
            $table->decimal('total_harga', 15, 2)->default(0);
            $table->decimal('total_terbayar', 15, 2)->default(0);
            $table->decimal('sisa_tagihan', 15, 2)->default(0);

            $table->enum('status', [
                'pending', 'confirmed', 'lunas', 'proses_dokumen',
                'siap_berangkat', 'berangkat', 'selesai', 'batal',
            ])->default('pending');

            $table->text('catatan')->nullable();
            $table->foreignUlid('created_by')->nullable()->constrained('users')->nullOnDelete();

            $table->softDeletes();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('pendaftaran');
    }
};

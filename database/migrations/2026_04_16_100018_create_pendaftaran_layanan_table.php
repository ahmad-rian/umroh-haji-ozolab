<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('pendaftaran_layanan', function (Blueprint $table) {
            $table->ulid('id')->primary();

            $table->foreignUlid('pendaftaran_id')->constrained('pendaftaran')->cascadeOnDelete();
            $table->foreignUlid('layanan_id')->constrained('layanan')->cascadeOnDelete();

            $table->decimal('harga', 15, 2)->default(0);
            $table->integer('qty')->default(1);
            $table->text('catatan')->nullable();

            $table->timestamps();

            $table->unique(['pendaftaran_id', 'layanan_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('pendaftaran_layanan');
    }
};

<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('paket_layanan', function (Blueprint $table) {
            $table->id();
            $table->foreignUlid('paket_id')->constrained('paket')->cascadeOnDelete();
            $table->foreignUlid('layanan_id')->constrained('layanan')->cascadeOnDelete();
            $table->boolean('included')->default(true);
            $table->decimal('harga_tambahan', 15, 2)->default(0);
            $table->text('catatan')->nullable();
            $table->timestamps();

            $table->unique(['paket_id', 'layanan_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('paket_layanan');
    }
};

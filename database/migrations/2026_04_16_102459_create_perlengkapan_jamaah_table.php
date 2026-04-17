<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('perlengkapan_jamaah', function (Blueprint $table) {
            $table->ulid('id')->primary();
            $table->foreignUlid('perlengkapan_id')->constrained('perlengkapan')->cascadeOnDelete();
            $table->foreignUlid('jamaah_id')->constrained('jamaah')->cascadeOnDelete();
            $table->foreignUlid('keberangkatan_id')->nullable()->constrained('keberangkatan')->nullOnDelete();
            $table->integer('qty')->default(1);
            $table->enum('status', ['belum_diterima', 'diterima'])->default('belum_diterima');
            $table->date('tanggal_distribusi')->nullable();
            $table->text('catatan')->nullable();
            $table->timestamps();

            $table->unique(['perlengkapan_id', 'jamaah_id', 'keberangkatan_id'], 'perlengkapan_jamaah_unique');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('perlengkapan_jamaah');
    }
};

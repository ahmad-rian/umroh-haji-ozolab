<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('manasik_absensi', function (Blueprint $table) {
            $table->ulid('id')->primary();
            $table->foreignUlid('manasik_id')->constrained('manasik')->cascadeOnDelete();
            $table->foreignUlid('jamaah_id')->constrained('jamaah')->cascadeOnDelete();
            $table->enum('status', ['hadir', 'tidak_hadir', 'izin'])->default('tidak_hadir');
            $table->text('catatan')->nullable();
            $table->timestamps();

            $table->unique(['manasik_id', 'jamaah_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('manasik_absensi');
    }
};

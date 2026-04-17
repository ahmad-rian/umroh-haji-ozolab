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
        Schema::create('penerbangan', function (Blueprint $table) {
            $table->ulid('id')->primary();
            $table->string('slug')->unique();
            $table->foreignUlid('keberangkatan_id')->constrained('keberangkatan')->cascadeOnDelete();
            $table->enum('tipe', ['berangkat', 'pulang', 'transit']);
            $table->string('maskapai');
            $table->string('nomor_penerbangan');
            $table->string('rute');
            $table->string('terminal')->nullable();
            $table->dateTime('jadwal_berangkat');
            $table->dateTime('jadwal_tiba');
            $table->string('pnr')->nullable();
            $table->text('catatan')->nullable();
            $table->softDeletes();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('penerbangan');
    }
};

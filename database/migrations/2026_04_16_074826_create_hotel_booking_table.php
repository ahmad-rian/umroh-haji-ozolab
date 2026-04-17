<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('hotel_booking', function (Blueprint $table) {
            $table->ulid('id')->primary();

            $table->foreignUlid('keberangkatan_id')->constrained('keberangkatan')->cascadeOnDelete();
            $table->foreignUlid('hotel_id')->constrained('hotel')->cascadeOnDelete();

            $table->date('check_in');
            $table->date('check_out');
            $table->integer('jumlah_kamar')->default(0);
            $table->text('catatan')->nullable();

            $table->timestamps();

            $table->unique(['keberangkatan_id', 'hotel_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('hotel_booking');
    }
};

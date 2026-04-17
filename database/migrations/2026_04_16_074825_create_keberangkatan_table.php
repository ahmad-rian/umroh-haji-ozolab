<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('keberangkatan', function (Blueprint $table) {
            $table->ulid('id')->primary();
            $table->string('slug')->unique();
            $table->string('kode_keberangkatan', 20)->unique();

            $table->foreignUlid('paket_id')->constrained('paket')->cascadeOnDelete();
            $table->string('nama_grup');
            $table->date('tanggal_berangkat');
            $table->date('tanggal_pulang');
            $table->integer('kuota')->default(45);
            $table->integer('terisi')->default(0);

            $table->enum('status', ['draft', 'open', 'closed', 'departed', 'completed', 'cancelled'])->default('draft');

            $table->foreignUlid('pembimbing_id')->nullable()->constrained('pembimbing')->nullOnDelete();
            $table->foreignUlid('muthawwif_id')->nullable()->constrained('pembimbing')->nullOnDelete();
            $table->foreignUlid('handling_id')->nullable()->constrained('pembimbing')->nullOnDelete();

            $table->text('catatan')->nullable();

            $table->softDeletes();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('keberangkatan');
    }
};

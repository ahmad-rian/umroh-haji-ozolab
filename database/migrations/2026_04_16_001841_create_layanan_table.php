<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('layanan', function (Blueprint $table) {
            $table->ulid('id')->primary();
            $table->string('slug')->unique();

            $table->string('nama');
            $table->text('deskripsi')->nullable();
            $table->string('ikon')->nullable();
            $table->string('thumbnail')->nullable();
            $table->enum('kategori', [
                'transportasi', 'makan', 'ziarah', 'kesehatan',
                'komunikasi', 'foto_video', 'laundry', 'handling',
                'upgrade', 'lainnya',
            ]);
            $table->decimal('harga_default', 15, 2)->default(0);
            $table->string('satuan')->default('per orang');
            $table->boolean('is_active')->default(true);

            $table->softDeletes();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('layanan');
    }
};

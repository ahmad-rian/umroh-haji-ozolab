<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('hotel', function (Blueprint $table) {
            $table->ulid('id')->primary();
            $table->string('slug')->unique();

            $table->string('nama_hotel');
            $table->enum('kota', ['mekkah', 'madinah']);
            $table->tinyInteger('bintang')->default(3);
            $table->text('alamat')->nullable();
            $table->string('jarak_ke_masjid')->nullable();
            $table->integer('jarak_meter')->nullable();
            $table->decimal('latitude', 10, 7)->nullable();
            $table->decimal('longitude', 10, 7)->nullable();
            $table->string('telepon')->nullable();
            $table->string('website')->nullable();

            $table->string('thumbnail')->nullable();
            $table->json('galeri')->nullable();

            $table->json('tipe_kamar_tersedia')->nullable();
            $table->json('fasilitas')->nullable();

            $table->decimal('harga_per_malam_double', 15, 2)->nullable();
            $table->decimal('harga_per_malam_triple', 15, 2)->nullable();
            $table->decimal('harga_per_malam_quad', 15, 2)->nullable();

            $table->decimal('rating', 3, 1)->nullable();
            $table->integer('jumlah_review')->default(0);

            $table->text('deskripsi')->nullable();
            $table->text('catatan')->nullable();
            $table->boolean('is_active')->default(true);
            $table->integer('urutan')->default(0);

            $table->softDeletes();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('hotel');
    }
};

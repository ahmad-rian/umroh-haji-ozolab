<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('paket', function (Blueprint $table) {
            $table->ulid('id')->primary();
            $table->string('slug')->unique();
            $table->string('kode_paket', 20)->unique();

            $table->enum('jenis', ['umroh', 'haji_reguler', 'haji_plus', 'haji_furoda']);
            $table->enum('kategori', ['ekonomi', 'standard', 'premium', 'vip', 'vvip'])->default('standard');
            $table->string('nama_paket');
            $table->text('deskripsi')->nullable();
            $table->text('deskripsi_singkat')->nullable();
            $table->integer('durasi_hari');

            $table->decimal('harga_double', 15, 2);
            $table->decimal('harga_triple', 15, 2);
            $table->decimal('harga_quad', 15, 2);
            $table->decimal('harga_single', 15, 2)->nullable();
            $table->decimal('dp_minimum', 15, 2)->default(5_000_000);
            $table->decimal('harga_anak', 15, 2)->nullable();
            $table->boolean('harga_termasuk_handling')->default(true);

            $table->foreignUlid('hotel_mekkah_id')->nullable()->constrained('hotel')->nullOnDelete();
            $table->foreignUlid('hotel_madinah_id')->nullable()->constrained('hotel')->nullOnDelete();

            $table->string('maskapai')->nullable();
            $table->string('rute_penerbangan')->nullable();
            $table->enum('kelas_penerbangan', ['economy', 'premium_economy', 'business'])->default('economy');

            $table->integer('kuota_total')->default(45);
            $table->integer('kuota_terisi')->default(0);

            $table->string('thumbnail')->nullable();
            $table->json('galeri')->nullable();

            $table->json('fasilitas')->nullable();
            $table->json('tidak_termasuk')->nullable();
            $table->json('itinerary')->nullable();
            $table->json('syarat_ketentuan')->nullable();

            $table->decimal('harga_coret', 15, 2)->nullable();
            $table->string('label_promo')->nullable();
            $table->date('promo_berlaku_sampai')->nullable();

            $table->boolean('is_active')->default(true);
            $table->boolean('is_featured')->default(false);
            $table->integer('urutan')->default(0);

            $table->softDeletes();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('paket');
    }
};

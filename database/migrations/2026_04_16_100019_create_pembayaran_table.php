<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('pembayaran', function (Blueprint $table) {
            $table->ulid('id')->primary();
            $table->string('kode_pembayaran', 20)->unique();

            $table->foreignUlid('pendaftaran_id')->constrained('pendaftaran')->cascadeOnDelete();

            $table->decimal('jumlah', 15, 2);
            $table->enum('tipe', ['dp', 'cicilan', 'pelunasan', 'tambahan', 'refund']);
            $table->enum('metode', ['transfer_bank', 'cash', 'qris', 'lainnya'])->default('transfer_bank');

            $table->string('bukti_bayar')->nullable();
            $table->string('rekening_pengirim')->nullable();
            $table->date('tanggal_bayar');
            $table->text('keterangan')->nullable();

            $table->enum('status', ['pending', 'verified', 'rejected'])->default('pending');
            $table->text('alasan_reject')->nullable();

            $table->foreignUlid('verified_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('verified_at')->nullable();

            $table->softDeletes();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('pembayaran');
    }
};

<?php

namespace App\Models;

use Database\Factories\PembayaranFactory;
use Illuminate\Database\Eloquent\Concerns\HasUlids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class Pembayaran extends Model
{
    /** @use HasFactory<PembayaranFactory> */
    use HasFactory, HasUlids, SoftDeletes;

    protected $table = 'pembayaran';

    protected $guarded = ['id'];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'jumlah' => 'decimal:2',
            'tanggal_bayar' => 'date',
            'verified_at' => 'datetime',
        ];
    }

    public function getRouteKeyName(): string
    {
        return 'kode_pembayaran';
    }

    protected static function booted(): void
    {
        static::creating(function (Pembayaran $p): void {
            if (empty($p->kode_pembayaran)) {
                $p->kode_pembayaran = self::generateKode();
            }
        });
    }

    public static function generateKode(): string
    {
        $year = date('Y');
        $prefix = "PAY-{$year}";

        $last = self::withTrashed()
            ->where('kode_pembayaran', 'like', "{$prefix}-%")
            ->orderByDesc('kode_pembayaran')
            ->value('kode_pembayaran');

        $next = $last ? ((int) substr($last, -5)) + 1 : 1;

        return "{$prefix}-".str_pad((string) $next, 5, '0', STR_PAD_LEFT);
    }

    public function pendaftaran(): BelongsTo
    {
        return $this->belongsTo(Pendaftaran::class);
    }

    public function verifier(): BelongsTo
    {
        return $this->belongsTo(User::class, 'verified_by');
    }

    public function generateWhatsappConfirmation(): string
    {
        $pendaftaran = $this->pendaftaran;
        $jamaah = $pendaftaran->jamaah;
        $jumlah = number_format((float) $this->jumlah, 0, ',', '.');
        $sisa = number_format((float) $pendaftaran->sisa_tagihan, 0, ',', '.');

        return "Assalamu'alaikum {$jamaah->nama_lengkap},\n\n"
            ."Pembayaran Anda telah diverifikasi:\n"
            ."Kode: {$this->kode_pembayaran}\n"
            ."Jumlah: Rp {$jumlah}\n"
            ."Sisa Tagihan: Rp {$sisa}\n\n"
            ."Jazakallahu khairan.";
    }
}

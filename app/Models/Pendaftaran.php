<?php

namespace App\Models;

use Database\Factories\PendaftaranFactory;
use Illuminate\Database\Eloquent\Concerns\HasUlids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Spatie\Sluggable\HasSlug;
use Spatie\Sluggable\SlugOptions;

class Pendaftaran extends Model
{
    /** @use HasFactory<PendaftaranFactory> */
    use HasFactory, HasSlug, HasUlids, SoftDeletes;

    protected $table = 'pendaftaran';

    protected $guarded = ['id'];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'harga_paket' => 'decimal:2',
            'harga_layanan' => 'decimal:2',
            'diskon' => 'decimal:2',
            'total_harga' => 'decimal:2',
            'total_terbayar' => 'decimal:2',
            'sisa_tagihan' => 'decimal:2',
        ];
    }

    public function getSlugOptions(): SlugOptions
    {
        return SlugOptions::create()
            ->generateSlugsFrom('nomor_pendaftaran')
            ->saveSlugsTo('slug');
    }

    public function getRouteKeyName(): string
    {
        return 'slug';
    }

    protected static function booted(): void
    {
        static::creating(function (Pendaftaran $p): void {
            if (empty($p->nomor_pendaftaran)) {
                $p->nomor_pendaftaran = self::generateNomor();
            }

            $p->recalculate();
        });
    }

    public static function generateNomor(): string
    {
        $year = date('Y');
        $prefix = "REG-{$year}";

        $last = self::withTrashed()
            ->where('nomor_pendaftaran', 'like', "{$prefix}-%")
            ->orderByDesc('nomor_pendaftaran')
            ->value('nomor_pendaftaran');

        $next = $last ? ((int) substr($last, -5)) + 1 : 1;

        return "{$prefix}-".str_pad((string) $next, 5, '0', STR_PAD_LEFT);
    }

    public function recalculate(): void
    {
        $this->total_harga = $this->harga_paket + $this->harga_layanan - $this->diskon;
        $this->sisa_tagihan = $this->total_harga - $this->total_terbayar;
    }

    public function recalculateTerbayar(): void
    {
        $this->total_terbayar = $this->pembayaran()
            ->where('status', 'verified')
            ->sum('jumlah');

        $this->sisa_tagihan = $this->total_harga - $this->total_terbayar;

        if ($this->sisa_tagihan <= 0 && $this->status === 'confirmed') {
            $this->status = 'lunas';
        }

        $this->save();
    }

    public function jamaah(): BelongsTo
    {
        return $this->belongsTo(Jamaah::class);
    }

    public function paket(): BelongsTo
    {
        return $this->belongsTo(Paket::class);
    }

    public function keberangkatan(): BelongsTo
    {
        return $this->belongsTo(Keberangkatan::class);
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function layanan(): BelongsToMany
    {
        return $this->belongsToMany(Layanan::class, 'pendaftaran_layanan')
            ->using(PendaftaranLayanan::class)
            ->withPivot(['harga', 'qty', 'catatan'])
            ->withTimestamps();
    }

    public function pembayaran(): HasMany
    {
        return $this->hasMany(Pembayaran::class);
    }

    public function agen(): BelongsTo
    {
        return $this->belongsTo(Agen::class);
    }

    public function generateWhatsappMessage(): string
    {
        $jamaah = $this->jamaah;
        $paket = $this->paket;
        $sisa = number_format((float) $this->sisa_tagihan, 0, ',', '.');

        return "Assalamu'alaikum {$jamaah->nama_lengkap},\n\n"
            ."Berikut ringkasan pendaftaran Anda:\n"
            ."No. Pendaftaran: {$this->nomor_pendaftaran}\n"
            ."Paket: {$paket->nama_paket}\n"
            ."Tipe Kamar: ".ucfirst($this->tipe_kamar)."\n"
            ."Total: Rp ".number_format((float) $this->total_harga, 0, ',', '.')."\n"
            ."Terbayar: Rp ".number_format((float) $this->total_terbayar, 0, ',', '.')."\n"
            ."Sisa Tagihan: Rp {$sisa}\n\n"
            ."Jazakallahu khairan.";
    }
}

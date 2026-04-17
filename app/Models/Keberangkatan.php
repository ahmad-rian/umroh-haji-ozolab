<?php

namespace App\Models;

use Database\Factories\KeberangkatanFactory;
use Illuminate\Database\Eloquent\Concerns\HasUlids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Spatie\Sluggable\HasSlug;
use Spatie\Sluggable\SlugOptions;

class Keberangkatan extends Model
{
    /** @use HasFactory<KeberangkatanFactory> */
    use HasFactory, HasSlug, HasUlids, SoftDeletes;

    protected $table = 'keberangkatan';

    protected $guarded = ['id'];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'tanggal_berangkat' => 'date',
            'tanggal_pulang' => 'date',
        ];
    }

    public function getSlugOptions(): SlugOptions
    {
        return SlugOptions::create()
            ->generateSlugsFrom(['nama_grup'])
            ->saveSlugsTo('slug');
    }

    public function getRouteKeyName(): string
    {
        return 'slug';
    }

    protected static function booted(): void
    {
        static::creating(function (Keberangkatan $keberangkatan): void {
            if (empty($keberangkatan->kode_keberangkatan)) {
                $keberangkatan->kode_keberangkatan = self::generateKode($keberangkatan->tanggal_berangkat);
            }
        });
    }

    public static function generateKode(\DateTimeInterface|string|null $tanggal = null): string
    {
        $date = $tanggal ? \Carbon\Carbon::parse($tanggal)->format('ymd') : date('ymd');
        $prefix = "KBR-{$date}";

        $last = self::withTrashed()
            ->where('kode_keberangkatan', 'like', "{$prefix}-%")
            ->orderByDesc('kode_keberangkatan')
            ->value('kode_keberangkatan');

        $next = $last ? ((int) substr($last, -1)) + 1 : 1;

        return "{$prefix}-{$next}";
    }

    public function paket(): BelongsTo
    {
        return $this->belongsTo(Paket::class);
    }

    public function pembimbing(): BelongsTo
    {
        return $this->belongsTo(Pembimbing::class, 'pembimbing_id');
    }

    public function muthawwif(): BelongsTo
    {
        return $this->belongsTo(Pembimbing::class, 'muthawwif_id');
    }

    public function handling(): BelongsTo
    {
        return $this->belongsTo(Pembimbing::class, 'handling_id');
    }

    public function hotels(): BelongsToMany
    {
        return $this->belongsToMany(Hotel::class, 'hotel_booking')
            ->withPivot(['check_in', 'check_out', 'jumlah_kamar', 'catatan'])
            ->withTimestamps();
    }

    public function pendaftaran(): HasMany
    {
        return $this->hasMany(Pendaftaran::class);
    }

    public function getSisaKuotaAttribute(): int
    {
        return $this->kuota - $this->terisi;
    }

    public function getProgressPercentAttribute(): float
    {
        return $this->kuota > 0 ? round(($this->terisi / $this->kuota) * 100, 1) : 0;
    }
}

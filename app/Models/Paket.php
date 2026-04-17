<?php

namespace App\Models;

use Database\Factories\PaketFactory;
use Illuminate\Database\Eloquent\Concerns\HasUlids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Spatie\Sluggable\HasSlug;
use Spatie\Sluggable\SlugOptions;

class Paket extends Model
{
    /** @use HasFactory<PaketFactory> */
    use HasFactory, HasSlug, HasUlids, SoftDeletes;

    protected $table = 'paket';

    protected $guarded = ['id'];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'harga_double' => 'decimal:2',
            'harga_triple' => 'decimal:2',
            'harga_quad' => 'decimal:2',
            'harga_single' => 'decimal:2',
            'harga_anak' => 'decimal:2',
            'dp_minimum' => 'decimal:2',
            'harga_coret' => 'decimal:2',
            'harga_termasuk_handling' => 'boolean',
            'fasilitas' => 'array',
            'tidak_termasuk' => 'array',
            'itinerary' => 'array',
            'syarat_ketentuan' => 'array',
            'galeri' => 'array',
            'is_active' => 'boolean',
            'is_featured' => 'boolean',
            'promo_berlaku_sampai' => 'date',
        ];
    }

    public function getSlugOptions(): SlugOptions
    {
        return SlugOptions::create()
            ->generateSlugsFrom(['jenis', 'nama_paket'])
            ->saveSlugsTo('slug');
    }

    public function getRouteKeyName(): string
    {
        return 'slug';
    }

    protected static function booted(): void
    {
        static::creating(function (Paket $paket): void {
            if (empty($paket->kode_paket)) {
                $paket->kode_paket = self::generateKode($paket->jenis);
            }
        });
    }

    public static function generateKode(string $jenis): string
    {
        $prefixMap = [
            'umroh' => 'PKT-UMR',
            'haji_reguler' => 'PKT-HJR',
            'haji_plus' => 'PKT-HJP',
            'haji_furoda' => 'PKT-HJF',
        ];
        $prefix = $prefixMap[$jenis] ?? 'PKT-XXX';

        $last = self::withTrashed()
            ->where('kode_paket', 'like', "{$prefix}%")
            ->orderByDesc('kode_paket')
            ->value('kode_paket');

        $next = $last ? ((int) substr($last, -3)) + 1 : 1;

        return $prefix.'-'.str_pad((string) $next, 3, '0', STR_PAD_LEFT);
    }

    public function hotelMekkah(): BelongsTo
    {
        return $this->belongsTo(Hotel::class, 'hotel_mekkah_id');
    }

    public function hotelMadinah(): BelongsTo
    {
        return $this->belongsTo(Hotel::class, 'hotel_madinah_id');
    }

    public function layanan(): BelongsToMany
    {
        return $this->belongsToMany(Layanan::class, 'paket_layanan')
            ->withPivot(['included', 'harga_tambahan', 'catatan'])
            ->withTimestamps();
    }

    public function pendaftaran(): HasMany
    {
        return $this->hasMany(Pendaftaran::class);
    }
}

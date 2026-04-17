<?php

namespace App\Models;

use Database\Factories\AgenFactory;
use Illuminate\Database\Eloquent\Concerns\HasUlids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;
use Spatie\Sluggable\HasSlug;
use Spatie\Sluggable\SlugOptions;

class Agen extends Model
{
    /** @use HasFactory<AgenFactory> */
    use HasFactory, HasSlug, HasUlids, SoftDeletes;

    protected $table = 'agen';

    protected $guarded = ['id'];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'komisi_persen' => 'decimal:2',
            'is_active' => 'boolean',
        ];
    }

    public function getSlugOptions(): SlugOptions
    {
        return SlugOptions::create()
            ->generateSlugsFrom('nama')
            ->saveSlugsTo('slug');
    }

    public function getRouteKeyName(): string
    {
        return 'slug';
    }

    protected static function booted(): void
    {
        static::creating(function (Agen $agen): void {
            if (empty($agen->kode_referral)) {
                $agen->kode_referral = self::generateKodeReferral();
            }
        });
    }

    public static function generateKodeReferral(): string
    {
        do {
            $code = 'AGN-'.Str::upper(Str::random(4));
        } while (self::withTrashed()->where('kode_referral', $code)->exists());

        return $code;
    }

    public function pendaftaran(): HasMany
    {
        return $this->hasMany(Pendaftaran::class);
    }
}

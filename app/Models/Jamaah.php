<?php

namespace App\Models;

use Database\Factories\JamaahFactory;
use Illuminate\Database\Eloquent\Concerns\HasUlids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Spatie\Sluggable\HasSlug;
use Spatie\Sluggable\SlugOptions;

class Jamaah extends Model
{
    /** @use HasFactory<JamaahFactory> */
    use HasFactory, HasSlug, HasUlids, SoftDeletes;

    protected $table = 'jamaah';

    protected $guarded = ['id'];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'tanggal_lahir' => 'date',
            'paspor_berlaku_sampai' => 'date',
        ];
    }

    public function getSlugOptions(): SlugOptions
    {
        return SlugOptions::create()
            ->generateSlugsFrom('nama_lengkap')
            ->saveSlugsTo('slug')
            ->doNotGenerateSlugsOnUpdate();
    }

    public function getRouteKeyName(): string
    {
        return 'slug';
    }

    protected static function booted(): void
    {
        static::creating(function (Jamaah $jamaah): void {
            if (empty($jamaah->kode_jamaah)) {
                $jamaah->kode_jamaah = self::generateKode();
            }
        });
    }

    public static function generateKode(): string
    {
        $year = date('y');
        $prefix = "JMH-{$year}";
        $last = self::withTrashed()
            ->where('kode_jamaah', 'like', "{$prefix}%")
            ->orderByDesc('kode_jamaah')
            ->value('kode_jamaah');

        $next = $last ? ((int) substr($last, -4)) + 1 : 1;

        return $prefix.str_pad((string) $next, 4, '0', STR_PAD_LEFT);
    }

    public function mahram(): BelongsTo
    {
        return $this->belongsTo(self::class, 'mahram_id');
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function pendaftaran(): HasMany
    {
        return $this->hasMany(Pendaftaran::class);
    }
}

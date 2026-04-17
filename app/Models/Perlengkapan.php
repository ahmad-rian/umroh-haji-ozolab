<?php

namespace App\Models;

use Database\Factories\PerlengkapanFactory;
use Illuminate\Database\Eloquent\Concerns\HasUlids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Spatie\Sluggable\HasSlug;
use Spatie\Sluggable\SlugOptions;

class Perlengkapan extends Model
{
    /** @use HasFactory<PerlengkapanFactory> */
    use HasFactory, HasSlug, HasUlids, SoftDeletes;

    protected $table = 'perlengkapan';

    protected $guarded = ['id'];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'harga' => 'decimal:2',
            'is_active' => 'boolean',
        ];
    }

    public function getSlugOptions(): SlugOptions
    {
        return SlugOptions::create()
            ->generateSlugsFrom('nama_item')
            ->saveSlugsTo('slug');
    }

    public function getRouteKeyName(): string
    {
        return 'slug';
    }

    public function jamaah(): BelongsToMany
    {
        return $this->belongsToMany(Jamaah::class, 'perlengkapan_jamaah')
            ->withPivot(['id', 'qty', 'status', 'tanggal_distribusi', 'catatan', 'keberangkatan_id'])
            ->withTimestamps();
    }
}

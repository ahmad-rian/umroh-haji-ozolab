<?php

namespace App\Models;

use Database\Factories\PembimbingFactory;
use Illuminate\Database\Eloquent\Concerns\HasUlids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Spatie\Sluggable\HasSlug;
use Spatie\Sluggable\SlugOptions;

class Pembimbing extends Model
{
    /** @use HasFactory<PembimbingFactory> */
    use HasFactory, HasSlug, HasUlids, SoftDeletes;

    protected $table = 'pembimbing';

    protected $guarded = ['id'];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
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

    public function keberangkatanSebagaiPembimbing(): HasMany
    {
        return $this->hasMany(Keberangkatan::class, 'pembimbing_id');
    }

    public function keberangkatanSebagaiMuthawwif(): HasMany
    {
        return $this->hasMany(Keberangkatan::class, 'muthawwif_id');
    }

    public function keberangkatanSebagaiHandling(): HasMany
    {
        return $this->hasMany(Keberangkatan::class, 'handling_id');
    }
}

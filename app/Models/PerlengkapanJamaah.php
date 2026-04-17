<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUlids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PerlengkapanJamaah extends Model
{
    use HasUlids;

    protected $table = 'perlengkapan_jamaah';

    protected $guarded = ['id'];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'tanggal_distribusi' => 'date',
        ];
    }

    public function perlengkapan(): BelongsTo
    {
        return $this->belongsTo(Perlengkapan::class);
    }

    public function jamaah(): BelongsTo
    {
        return $this->belongsTo(Jamaah::class);
    }

    public function keberangkatan(): BelongsTo
    {
        return $this->belongsTo(Keberangkatan::class);
    }
}

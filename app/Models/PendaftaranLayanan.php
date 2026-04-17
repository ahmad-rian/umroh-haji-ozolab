<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUlids;
use Illuminate\Database\Eloquent\Relations\Pivot;

class PendaftaranLayanan extends Pivot
{
    use HasUlids;

    protected $table = 'pendaftaran_layanan';

    public $incrementing = false;

    protected $keyType = 'string';
}

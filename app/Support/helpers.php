<?php

declare(strict_types=1);

if (! function_exists('format_rupiah')) {
    function format_rupiah(int|float $amount): string
    {
        return 'Rp '.number_format((float) $amount, 0, ',', '.');
    }
}

if (! function_exists('format_rupiah_compact')) {
    function format_rupiah_compact(int|float $amount): string
    {
        $amount = (float) $amount;

        if ($amount >= 1_000_000_000) {
            $value = rtrim(rtrim(number_format($amount / 1_000_000_000, 1, ',', ''), '0'), ',');

            return 'Rp '.$value.'M';
        }

        if ($amount >= 1_000_000) {
            $value = rtrim(rtrim(number_format($amount / 1_000_000, 1, ',', ''), '0'), ',');

            return 'Rp '.$value.'jt';
        }

        if ($amount >= 1_000) {
            return 'Rp '.number_format($amount / 1_000, 0, ',', '.').'rb';
        }

        return 'Rp '.number_format($amount, 0, ',', '.');
    }
}

if (! function_exists('public_asset_url')) {
    function public_asset_url(?string $path): ?string
    {
        if (! $path) {
            return null;
        }

        return \Illuminate\Support\Facades\Storage::disk('public')->url($path);
    }
}

if (! function_exists('parse_rupiah')) {
    function parse_rupiah(?string $value): int
    {
        if ($value === null || $value === '') {
            return 0;
        }

        $clean = preg_replace('/[^0-9-]/', '', $value);

        return (int) $clean;
    }
}

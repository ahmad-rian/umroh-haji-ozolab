<?php

namespace App\Support;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class SeederImage
{
    /**
     * Curated Unsplash photo IDs per category. Fokus ke subjek yang relevan
     * dengan umroh/haji: Kaaba, Masjidil Haram, Masjid Nabawi, Madinah,
     * jamaah ihram, hotel kawasan Mekkah/Madinah, penerbangan, dsb.
     *
     * Diverifikasi eksis di Unsplash CDN per April 2026.
     *
     * @var array<string, list<string>>
     */
    protected const UNSPLASH_PHOTOS = [
        'mecca' => [
            '1591604129939-f1efa4d9f7fa',
            '1542816417-0983c9c9ad53',
            '1591604466107-ec97de577aff',
            '1564769662533-4f00a87b4056',
            '1565019001609-0e34a6a22189',
            '1605976528013-638e49b6599f',
            '1633546707050-88e2b545831c',
            '1616774231126-96ad214ae697',
            '1591604157118-b94e2684f857',
            '1710695198971-3abdf7fcc82e',
            '1704104501136-8f35402af395',
            '1693590614566-1d3ea9ef32f7',
            '1627728734379-a5f8c099763e',
            '1542521148-51306e7ffc1e',
            '1694112901375-1ad46056820d',
            '1585155967849-91c736589c84',
            '1659255068757-259124c6d867',
            '1654138641985-fe5a85c0af60',
            '1513072064285-240f87fa81e8',
            '1738987196047-173f7e61a30e',
        ],
        'kaaba' => [
            '1591604129939-f1efa4d9f7fa',
            '1591604466107-ec97de577aff',
            '1565019001609-0e34a6a22189',
            '1605976528013-638e49b6599f',
            '1633546707050-88e2b545831c',
            '1591604157118-b94e2684f857',
            '1710695198971-3abdf7fcc82e',
            '1704104501136-8f35402af395',
            '1627728734379-a5f8c099763e',
            '1585155967849-91c736589c84',
            '1659255068757-259124c6d867',
            '1654138641985-fe5a85c0af60',
            '1738987196047-173f7e61a30e',
        ],
        'madinah' => [
            '1564769662533-4f00a87b4056',
            '1542816417-0983c9c9ad53',
            '1589827577276-65d717348780',
            '1513072064285-240f87fa81e8',
            '1745697001534-e2dbc74eece3',
            '1694112901375-1ad46056820d',
            '1542521148-51306e7ffc1e',
        ],
        'mosque' => [
            '1542816417-0983c9c9ad53',
            '1564769662533-4f00a87b4056',
            '1745697001534-e2dbc74eece3',
            '1589827577276-65d717348780',
            '1616774231126-96ad214ae697',
            '1693590614566-1d3ea9ef32f7',
        ],
        'hotel' => [
            '1566073771259-6a8506099945',
            '1551882547-ff40c63fe5fa',
            '1564501049412-61c2a3083791',
            '1582719508461-905c673771fd',
            '1520250497591-112f2f40a3f4',
            '1542314831-068cd1dbfeeb',
            '1611892440504-42a792e24d32',
            '1590490360182-c33d57733427',
            '1445019980597-93fa8acb246c',
            '1569629743817-70d8db6c323b',
        ],
        'hotel_mekkah' => [
            '1566073771259-6a8506099945',
            '1564501049412-61c2a3083791',
            '1542314831-068cd1dbfeeb',
            '1611892440504-42a792e24d32',
            '1569629743817-70d8db6c323b',
            '1582719508461-905c673771fd',
        ],
        'hotel_madinah' => [
            '1551882547-ff40c63fe5fa',
            '1582719508461-905c673771fd',
            '1445019980597-93fa8acb246c',
            '1590490360182-c33d57733427',
            '1520250497591-112f2f40a3f4',
        ],
        'ihram' => [
            '1591604466107-ec97de577aff',
            '1704104501136-8f35402af395',
            '1627728734379-a5f8c099763e',
            '1694112901375-1ad46056820d',
        ],
        'man' => [
            '1500648767791-00dcc994a43e',
            '1507003211169-0a1dd7228f2d',
            '1519085360753-af0119f7cbe7',
            '1531427186611-ecfd6d936c79',
            '1463453091185-61582044d556',
            '1568602471122-7832951cc4c5',
        ],
        'woman' => [
            '1494790108377-be9c29b29330',
            '1573496359142-b8d87734a5a2',
            '1438761681033-6461ffad8d80',
            '1487412720507-e7ab37603c6f',
            '1544005313-94ddf0286df2',
        ],
        'paspor' => [
            '1554224311-beee415c201f',
            '1488646953014-85cb44e25828',
            '1502920917128-1aa500764cbd',
        ],
        'ktp' => [
            '1554224155-6726b3ff858f',
            '1517245386807-bb43f82c33c4',
        ],
        'plane' => [
            '1436491865332-7a61a109cc05',
            '1540575467063-178a50c2df87',
            '1569154941061-e231b4725ef1',
            '1556388158-158ea5ccacbd',
            '1542296332-2e4473faf563',
            '1500835556837-99ac94a94552',
            '1545922016-87c93aaca2ce',
            '1608562412610-ad90d4766799',
            '1525396524423-64f7b55f5b33',
            '1507812984078-917a274065be',
            '1689915523996-d98f7f5b48f4',
            '1519666336592-e225a99dcd2f',
        ],
        'travel' => [
            '1488085061387-422e29b40080',
            '1469474968028-56623f02e42e',
            '1507525428034-b723cf961d3e',
            '1507608616759-54f48f0af0ee',
            '1720774102378-270d8296092b',
            '1569629743817-70d8db6c323b',
        ],
        'document' => [
            '1517245386807-bb43f82c33c4',
            '1554224154-26032ffc0d07',
            '1554224155-1696413565d3',
        ],
        'gear' => [
            '1556228720-195a672e8a03',
            '1553062407-98eeb64c6a62',
            '1547949003-9792a18a2601',
            '1581605405669-fcdf81165afa',
        ],
        'group' => [
            '1529156069898-49953e39b3ac',
            '1517048676732-d65bc937f952',
            '1558403194-611308249627',
        ],
    ];

    /**
     * Kaaba-focused color palette untuk placeholder (jika Unsplash gagal).
     *
     * @var array<string, array{bg: array{int,int,int}, accent: array{int,int,int}, title: string}>
     */
    protected const PALETTES = [
        'mecca' => ['bg' => [15, 40, 70], 'accent' => [218, 165, 32], 'title' => 'MAKKAH AL-MUKARRAMAH'],
        'kaaba' => ['bg' => [10, 30, 60], 'accent' => [218, 165, 32], 'title' => 'BAITULLAH'],
        'madinah' => ['bg' => [30, 65, 50], 'accent' => [218, 165, 32], 'title' => 'MADINAH AL-MUNAWWARAH'],
        'mosque' => ['bg' => [25, 55, 75], 'accent' => [212, 175, 55], 'title' => 'MASJID'],
        'hotel' => ['bg' => [60, 45, 30], 'accent' => [230, 210, 170], 'title' => 'HOTEL'],
        'hotel_mekkah' => ['bg' => [50, 35, 25], 'accent' => [218, 165, 32], 'title' => 'HOTEL MEKKAH'],
        'hotel_madinah' => ['bg' => [30, 55, 40], 'accent' => [230, 210, 170], 'title' => 'HOTEL MADINAH'],
        'ihram' => ['bg' => [200, 200, 200], 'accent' => [180, 140, 40], 'title' => 'IHRAM'],
        'plane' => ['bg' => [20, 60, 110], 'accent' => [240, 240, 240], 'title' => 'PENERBANGAN'],
        'travel' => ['bg' => [40, 80, 120], 'accent' => [240, 200, 100], 'title' => 'PERJALANAN'],
    ];

    /**
     * Download an Unsplash image for the given category and store as WebP.
     * Falls back to a generated placeholder when the network or GD fails.
     */
    public static function unsplash(
        string $folder,
        string $category,
        string $label,
        int $width = 800,
        int $height = 600,
    ): ?string {
        if (app()->environment('testing')) {
            return null;
        }

        $photos = self::UNSPLASH_PHOTOS[$category] ?? null;
        if (! $photos) {
            return self::placeholder($folder, $label, $width, $height, category: $category);
        }

        $photoId = $photos[array_rand($photos)];
        $url = "https://images.unsplash.com/photo-{$photoId}?w={$width}&h={$height}&fit=crop&q=80&auto=format";

        try {
            $response = Http::timeout(10)
                ->retry(2, 250)
                ->get($url);

            if (! $response->successful() || strlen((string) $response->body()) < 2048) {
                return self::placeholder($folder, $label, $width, $height, category: $category);
            }

            $tmp = tempnam(sys_get_temp_dir(), 'unsplash_').'.jpg';
            file_put_contents($tmp, $response->body());

            $relative = self::convertFileToWebp($tmp, $folder, Str::slug($label) ?: 'image');
            @unlink($tmp);

            return $relative ?: self::placeholder($folder, $label, $width, $height, category: $category);
        } catch (\Throwable) {
            return self::placeholder($folder, $label, $width, $height, category: $category);
        }
    }

    protected static function convertFileToWebp(string $absolutePath, string $folder, string $slug): ?string
    {
        if (! function_exists('imagewebp')) {
            return null;
        }

        $img = @imagecreatefromjpeg($absolutePath) ?: @imagecreatefrompng($absolutePath);
        if (! $img) {
            return null;
        }

        $filename = $slug.'-'.Str::random(6).'.webp';
        $relative = trim($folder, '/').'/'.$filename;

        Storage::disk('public')->makeDirectory($folder);
        imagewebp($img, Storage::disk('public')->path($relative), 82);
        imagedestroy($img);

        return $relative;
    }

    /**
     * Generate a visually rich placeholder image with gradient background,
     * decorative accent, category label, and caption.
     */
    public static function placeholder(
        string $folder,
        string $label,
        int $width = 800,
        int $height = 500,
        ?string $bg = null,
        ?string $category = null,
    ): ?string {
        if (app()->environment('testing') || ! function_exists('imagewebp')) {
            return null;
        }

        $slug = Str::slug($label) ?: 'image';

        $palette = self::PALETTES[$category ?? ''] ?? null;
        [$r, $g, $b] = $palette['bg']
            ?? ($bg ? self::hexToRgb($bg) : self::deterministicColor($label));
        [$ar, $ag, $ab] = $palette['accent'] ?? [218, 165, 32];
        $title = $palette['title'] ?? strtoupper(substr(Str::slug($category ?? 'image', ' '), 0, 40));

        $img = imagecreatetruecolor($width, $height);

        // Vertical gradient
        for ($y = 0; $y < $height; $y++) {
            $t = $y / max(1, $height);
            $rr = (int) (self::lerp($r, (int) ($r * 0.55), $t));
            $gg = (int) (self::lerp($g, (int) ($g * 0.55), $t));
            $bb = (int) (self::lerp($b, (int) ($b * 0.55), $t));
            $color = imagecolorallocate($img, $rr, $gg, $bb);
            imageline($img, 0, $y, $width, $y, (int) $color);
        }

        // Accent diagonal band
        $accent = imagecolorallocatealpha($img, $ar, $ag, $ab, 100);
        $poly = [
            0, (int) ($height * 0.7),
            $width, (int) ($height * 0.35),
            $width, (int) ($height * 0.45),
            0, (int) ($height * 0.85),
        ];
        imagefilledpolygon($img, $poly, (int) $accent);

        // Decorative dotted arches (Islamic geometric hint)
        $dot = imagecolorallocatealpha($img, $ar, $ag, $ab, 70);
        $cx = (int) ($width * 0.85);
        $cy = (int) ($height * 0.28);
        for ($i = 0; $i < 360; $i += 6) {
            $rad = deg2rad($i);
            $x = (int) ($cx + cos($rad) * ($width * 0.22));
            $y = (int) ($cy + sin($rad) * ($width * 0.22));
            if ($x >= 0 && $x < $width && $y >= 0 && $y < $height) {
                imagefilledellipse($img, $x, $y, 4, 4, (int) $dot);
            }
        }

        // Title (category label)
        $white = imagecolorallocate($img, 255, 255, 255);
        $font = 5;
        $cwSmall = imagefontwidth(3);
        $cwBig = imagefontwidth($font);
        $chBig = imagefontheight($font);

        if ($title) {
            $tw = strlen($title) * $cwSmall;
            $tx = (int) (($width - $tw) / 2);
            imagestring($img, 3, $tx, (int) ($height * 0.32), $title, (int) $white);
        }

        // Main label
        $text = strtoupper(mb_substr($label, 0, 32));
        $textW = strlen($text) * $cwBig;
        $x = (int) (($width - $textW) / 2);
        $y = (int) (($height - $chBig) / 2 + 8);
        imagestring($img, $font, $x, $y, $text, (int) $white);

        // Footer accent bar
        $bar = imagecolorallocate($img, $ar, $ag, $ab);
        imagefilledrectangle($img, (int) ($width * 0.42), (int) ($height * 0.64), (int) ($width * 0.58), (int) ($height * 0.64) + 3, (int) $bar);

        $filename = $slug.'-'.Str::random(6).'.webp';
        $relative = trim($folder, '/').'/'.$filename;

        Storage::disk('public')->makeDirectory($folder);
        imagewebp($img, Storage::disk('public')->path($relative), 85);
        imagedestroy($img);

        return $relative;
    }

    protected static function lerp(int $a, int $b, float $t): float
    {
        return $a + ($b - $a) * $t;
    }

    /**
     * @return array{int, int, int}
     */
    protected static function deterministicColor(string $seed): array
    {
        $hash = md5($seed);

        return [
            hexdec(substr($hash, 0, 2)) % 156 + 60,
            hexdec(substr($hash, 2, 2)) % 156 + 60,
            hexdec(substr($hash, 4, 2)) % 156 + 60,
        ];
    }

    /**
     * @return array{int, int, int}
     */
    protected static function hexToRgb(string $hex): array
    {
        $hex = ltrim($hex, '#');

        return [
            (int) hexdec(substr($hex, 0, 2)),
            (int) hexdec(substr($hex, 2, 2)),
            (int) hexdec(substr($hex, 4, 2)),
        ];
    }
}

<?php

declare(strict_types=1);

namespace App\Support;

use Illuminate\Http\Request;

class ImageCaptcha
{
    public const SESSION_KEY = 'login_image_captcha';

    private const LENGTH = 5;

    private const CHARSET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

    public static function generateCode(): string
    {
        $charset = self::CHARSET;
        $max = strlen($charset) - 1;
        $code = '';

        for ($i = 0; $i < self::LENGTH; $i++) {
            $code .= $charset[random_int(0, $max)];
        }

        return $code;
    }

    public static function issue(Request $request): string
    {
        $code = self::generateCode();
        $request->session()->put(self::SESSION_KEY, $code);

        return $code;
    }

    public static function verify(Request $request, ?string $answer): bool
    {
        $expected = $request->session()->get(self::SESSION_KEY);

        if ($expected === null || $answer === null || trim($answer) === '') {
            return false;
        }

        return strcasecmp(trim($answer), $expected) === 0;
    }

    public static function clear(Request $request): void
    {
        $request->session()->forget(self::SESSION_KEY);
    }

    /**
     * Render PNG bytes for the given code.
     */
    public static function render(string $code): string
    {
        $width = 180;
        $height = 60;

        $image = imagecreatetruecolor($width, $height);

        for ($y = 0; $y < $height; $y++) {
            $ratio = $y / $height;
            $r = (int) (14 + (11 - 14) * $ratio);
            $g = (int) (68 + (46 - 68) * $ratio);
            $b = (int) (47 + (48 - 47) * $ratio);
            $color = imagecolorallocate($image, $r, $g, $b);
            imageline($image, 0, $y, $width, $y, $color);
        }

        $noiseColor = imagecolorallocatealpha($image, 213, 245, 227, 90);
        for ($i = 0; $i < 60; $i++) {
            imagesetpixel(
                $image,
                random_int(0, $width - 1),
                random_int(0, $height - 1),
                $noiseColor
            );
        }

        for ($i = 0; $i < 4; $i++) {
            $lineColor = imagecolorallocatealpha($image, 121, 219, 167, random_int(80, 110));
            imageline(
                $image,
                random_int(0, intdiv($width, 2)),
                random_int(0, $height),
                random_int(intdiv($width, 2), $width),
                random_int(0, $height),
                $lineColor
            );
        }

        $fontPath = self::fontPath();
        $textColor = imagecolorallocate($image, 245, 230, 206);

        $charSpacing = intdiv($width - 30, strlen($code));
        $startX = 20;

        for ($i = 0; $i < strlen($code); $i++) {
            $angle = random_int(-22, 22);
            $size = random_int(22, 28);
            $x = (int) ($startX + ($i * $charSpacing) + random_int(-3, 3));
            $y = (int) (intdiv($height, 2) + random_int(6, 14));

            if ($fontPath !== null) {
                imagettftext($image, $size, $angle, $x, $y, $textColor, $fontPath, $code[$i]);
            } else {
                imagestring($image, 5, $x, $y - 14, $code[$i], $textColor);
            }
        }

        for ($i = 0; $i < 2; $i++) {
            $arcColor = imagecolorallocatealpha($image, 174, 235, 201, random_int(90, 115));
            imagearc(
                $image,
                random_int(20, $width - 20),
                random_int(10, $height - 10),
                random_int(40, 80),
                random_int(20, 40),
                random_int(0, 180),
                random_int(180, 360),
                $arcColor
            );
        }

        ob_start();
        imagepng($image);
        $bytes = (string) ob_get_clean();
        imagedestroy($image);

        return $bytes;
    }

    private static function fontPath(): ?string
    {
        $candidates = [
            resource_path('fonts/captcha.ttf'),
            '/System/Library/Fonts/Supplemental/Arial Bold.ttf',
            '/System/Library/Fonts/Helvetica.ttc',
            '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',
        ];

        foreach ($candidates as $path) {
            if ($path !== null && is_file($path)) {
                return $path;
            }
        }

        return null;
    }
}

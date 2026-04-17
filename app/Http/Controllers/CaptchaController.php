<?php

namespace App\Http\Controllers;

use App\Support\ImageCaptcha;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

class CaptchaController extends Controller
{
    public function image(Request $request): Response
    {
        $code = ImageCaptcha::issue($request);
        $bytes = ImageCaptcha::render($code);

        return response($bytes, 200, [
            'Content-Type' => 'image/png',
            'Cache-Control' => 'no-store, no-cache, must-revalidate, max-age=0',
            'Pragma' => 'no-cache',
        ]);
    }
}

<?php

use App\Support\ImageCaptcha;

test('captcha image endpoint returns PNG and stores answer in session', function () {
    $response = $this->get(route('captcha.image'));

    $response->assertOk();
    $response->assertHeader('Content-Type', 'image/png');

    expect(session(ImageCaptcha::SESSION_KEY))->not->toBeNull()->toBeString();
});

test('captcha image is no-store cached', function () {
    $response = $this->get(route('captcha.image'));

    expect($response->headers->get('Cache-Control'))->toContain('no-store');
});

test('captcha verification is case-insensitive', function () {
    $request = \Illuminate\Http\Request::create('/captcha/test');
    $request->setLaravelSession(session()->driver());

    session()->put(ImageCaptcha::SESSION_KEY, 'AB23X');

    expect(ImageCaptcha::verify($request, 'ab23x'))->toBeTrue();
    expect(ImageCaptcha::verify($request, 'AB23X'))->toBeTrue();
    expect(ImageCaptcha::verify($request, 'AB23Y'))->toBeFalse();
    expect(ImageCaptcha::verify($request, ''))->toBeFalse();
    expect(ImageCaptcha::verify($request, null))->toBeFalse();
});

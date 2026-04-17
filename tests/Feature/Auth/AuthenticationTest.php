<?php

use App\Models\User;
use Illuminate\Support\Facades\RateLimiter;
use Laravel\Fortify\Features;

test('login screen can be rendered', function () {
    $response = $this->get(route('login'));

    $response->assertOk();
});

test('users can authenticate using the login screen', function () {
    $user = User::factory()->create();
    $captcha = solveCaptcha();

    $response = $this->post(route('login.store'), [
        'email' => $user->email,
        'password' => 'password',
        'captcha' => $captcha['answer'],
    ]);

    $this->assertAuthenticated();
    $response->assertRedirect(route('dashboard', absolute: false));
});

test('login fails when captcha is wrong', function () {
    $user = User::factory()->create();
    solveCaptcha();

    $response = $this->from(route('login'))->post(route('login.store'), [
        'email' => $user->email,
        'password' => 'password',
        'captcha' => 'WRONG',
    ]);

    $this->assertGuest();
    $response->assertSessionHasErrors('captcha');
});

test('login fails when captcha is missing', function () {
    $user = User::factory()->create();
    solveCaptcha();

    $response = $this->from(route('login'))->post(route('login.store'), [
        'email' => $user->email,
        'password' => 'password',
    ]);

    $this->assertGuest();
    $response->assertSessionHasErrors('captcha');
});

test('users with two factor enabled are redirected to two factor challenge', function () {
    $this->skipUnlessFortifyHas(Features::twoFactorAuthentication());

    Features::twoFactorAuthentication([
        'confirm' => true,
        'confirmPassword' => true,
    ]);

    $user = User::factory()->withTwoFactor()->create();
    $captcha = solveCaptcha();

    $response = $this->post(route('login'), [
        'email' => $user->email,
        'password' => 'password',
        'captcha' => $captcha['answer'],
    ]);

    $response->assertRedirect(route('two-factor.login'));
    $response->assertSessionHas('login.id', $user->id);
    $this->assertGuest();
});

test('users can not authenticate with invalid password', function () {
    $user = User::factory()->create();
    $captcha = solveCaptcha();

    $this->post(route('login.store'), [
        'email' => $user->email,
        'password' => 'wrong-password',
        'captcha' => $captcha['answer'],
    ]);

    $this->assertGuest();
});

test('users can logout', function () {
    $user = User::factory()->create();

    $response = $this->actingAs($user)->post(route('logout'));

    $this->assertGuest();
    $response->assertRedirect(route('home'));
});

test('users are rate limited', function () {
    $user = User::factory()->create();

    RateLimiter::increment(md5('login'.implode('|', [$user->email, '127.0.0.1'])), amount: 5);

    $captcha = solveCaptcha();

    $response = $this->post(route('login.store'), [
        'email' => $user->email,
        'password' => 'wrong-password',
        'captcha' => $captcha['answer'],
    ]);

    $response->assertTooManyRequests();
});

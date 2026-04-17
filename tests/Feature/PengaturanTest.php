<?php

use App\Models\Setting;
use App\Models\User;

beforeEach(function () {
    $this->actingAs(User::factory()->superadmin()->create());
});

test('pengaturan edit page renders', function () {
    $this->get(route('pengaturan.edit'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->component('pengaturan/index'));
});

test('pengaturan can be updated', function () {
    $this->put(route('pengaturan.update'), [
        'company_name' => 'Travel Barokah',
        'wa_admin_number' => '6281234567890',
        'bank_name' => 'BCA',
        'bank_account_number' => '1234567890',
        'bank_account_name' => 'PT Travel Barokah',
    ])->assertRedirect(route('pengaturan.edit'));

    expect(Setting::get('company_name'))->toBe('Travel Barokah');
    expect(Setting::get('wa_admin_number'))->toBe('6281234567890');
    expect(Setting::get('bank_name'))->toBe('BCA');
});

test('setting put and get work end to end', function () {
    Setting::put('test_key', 'test_value');
    expect(Setting::get('test_key'))->toBe('test_value');

    Setting::put('test_key', 'updated_value');
    expect(Setting::get('test_key'))->toBe('updated_value');
});

test('setting cast types work', function () {
    Setting::put('flag_key', true, 'bool');
    expect(Setting::get('flag_key'))->toBeTrue();

    Setting::put('num_key', 42, 'int');
    expect(Setting::get('num_key'))->toBe(42);

    Setting::put('json_key', ['a' => 1], 'json');
    expect(Setting::get('json_key'))->toBe(['a' => 1]);
});

test('setting returns default when missing', function () {
    expect(Setting::get('missing_key', 'fallback'))->toBe('fallback');
});

<?php

use App\Models\User;
use Illuminate\Support\Facades\Hash;

beforeEach(function () {
    $this->admin = User::factory()->superadmin()->create();
    $this->actingAs($this->admin);
});

test('users index renders', function () {
    User::factory()->count(3)->create();
    $this->get(route('users.index'))->assertOk();
});

test('users index filters by role', function () {
    User::factory()->admin()->create();
    User::factory()->finance()->create();

    $this->get(route('users.index', ['role' => 'admin']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->where('users.total', 1));
});

test('users index filters by is_active', function () {
    User::factory()->create(['is_active' => false]);

    $this->get(route('users.index', ['is_active' => '0']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->where('users.total', 1));
});

test('user can be created', function () {
    $payload = [
        'name' => 'Baru User',
        'email' => 'baru@example.test',
        'password' => 'SecretPass!2025',
        'role' => 'operator',
        'is_active' => true,
    ];

    $this->post(route('users.store'), $payload)->assertRedirect();

    $user = User::where('email', 'baru@example.test')->first();
    expect($user)->not->toBeNull();
    expect($user->role)->toBe('operator');
    expect(Hash::check('SecretPass!2025', $user->password))->toBeTrue();
});

test('user validation rejects missing required fields', function () {
    $this->post(route('users.store'), [])
        ->assertSessionHasErrors(['name', 'email', 'password', 'role']);
});

test('user validation rejects invalid role', function () {
    $this->post(route('users.store'), [
        'name' => 'X',
        'email' => 'x@example.test',
        'password' => 'SecretPass!2025',
        'role' => 'hacker',
    ])->assertSessionHasErrors('role');
});

test('user can be updated without changing password', function () {
    $user = User::factory()->create(['name' => 'Lama']);
    $originalPassword = $user->password;

    $this->put(route('users.update', $user), [
        'name' => 'Baru',
        'email' => $user->email,
        'role' => $user->role,
        'is_active' => true,
    ])->assertRedirect();

    $user->refresh();
    expect($user->name)->toBe('Baru');
    expect($user->password)->toBe($originalPassword);
});

test('user password can be changed on update', function () {
    $user = User::factory()->create();

    $this->put(route('users.update', $user), [
        'name' => $user->name,
        'email' => $user->email,
        'role' => $user->role,
        'is_active' => true,
        'password' => 'NewSecret123!',
    ])->assertRedirect();

    expect(Hash::check('NewSecret123!', $user->fresh()->password))->toBeTrue();
});

test('user can be soft-deleted', function () {
    $user = User::factory()->create();

    $this->delete(route('users.destroy', $user))
        ->assertRedirect(route('users.index'));

    expect(User::find($user->id))->toBeNull();
});

test('admin cannot delete own account', function () {
    $this->delete(route('users.destroy', $this->admin))
        ->assertRedirect(route('users.index'));

    expect(User::find($this->admin->id))->not->toBeNull();
});

test('user active status can be toggled', function () {
    $user = User::factory()->create(['is_active' => true]);

    $this->post(route('users.toggle-active', $user))->assertRedirect();
    expect($user->fresh()->is_active)->toBeFalse();

    $this->post(route('users.toggle-active', $user))->assertRedirect();
    expect($user->fresh()->is_active)->toBeTrue();
});

test('admin cannot toggle own active status', function () {
    $this->post(route('users.toggle-active', $this->admin))->assertRedirect();
    expect($this->admin->fresh()->is_active)->toBeTrue();
});

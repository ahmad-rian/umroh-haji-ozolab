<?php

test('welcome page renders for guests', function () {
    $this->get(route('home'))->assertOk();
});

test('welcome page renders for authenticated users', function () {
    $user = \App\Models\User::factory()->create();

    $this->actingAs($user)
        ->get(route('home'))
        ->assertOk();
});

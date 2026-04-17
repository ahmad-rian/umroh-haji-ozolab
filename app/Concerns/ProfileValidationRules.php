<?php

namespace App\Concerns;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Validation\Rule;

trait ProfileValidationRules
{
    /**
     * Validation rules for profile updates (name, email).
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    protected function profileRules(int|string|null $ignoreUserId = null): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'email' => [
                'required',
                'string',
                'email',
                'max:255',
                Rule::unique('users')->ignore($ignoreUserId),
            ],
        ];
    }
}

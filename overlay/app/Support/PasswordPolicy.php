<?php

namespace App\Support;

/**
 * ===========================================================================
 *  PASSWORD POLICY – the ONE place where the password rule is defined
 * ===========================================================================
 *  Used by: Users screen (create / reset), My account, first-login change.
 *  The same rule is shown live in the browser by public/js/admin.js
 *  (input[data-password-policy]) – keep both in step if you change it.
 *
 *    8 to 20 characters
 *    at least 1 capital letter        A–Z
 *    at least 1 small letter          a–z
 *    at least 1 number                0–9
 *    at least 1 special character     e.g. @ # $ % & * ! ?
 *    no spaces
 * ===========================================================================
 */
final class PasswordPolicy
{
    public const MIN = 8;
    public const MAX = 20;

    /** Validation rules for a NEW password field (add 'required' / 'nullable' and 'confirmed' yourself). */
    public static function rules(): array
    {
        return [
            'string',
            'min:' . self::MIN,
            'max:' . self::MAX,
            'regex:/[A-Z]/',          // capital
            'regex:/[a-z]/',          // small
            'regex:/[0-9]/',          // number
            'regex:/[^A-Za-z0-9\s]/', // special
            'not_regex:/\s/',         // no spaces
        ];
    }

    /** Messages for the rules above (field name "password"). */
    public static function messages(string $field = 'password'): array
    {
        return [
            "{$field}.min"       => 'Password must be at least ' . self::MIN . ' characters.',
            "{$field}.max"       => 'Password can be at most ' . self::MAX . ' characters.',
            "{$field}.regex"     => 'Password needs at least 1 capital letter, 1 small letter, 1 number and 1 special character (e.g. @ # $ % & * ! ?).',
            "{$field}.not_regex" => 'Password cannot contain spaces.',
        ];
    }

    /** One-line description shown under password boxes. */
    public static function hint(): string
    {
        return self::MIN . '–' . self::MAX . ' characters, with a capital letter, a small letter, a number and a special character (e.g. @ # $ %). No spaces.';
    }
}

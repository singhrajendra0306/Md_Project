<?php

namespace App\Support;

/**
 * Mobile numbers – ONE place for the rule, used by the Users screen and the login.
 *
 * Stored in users.phone as a plain 10-digit Indian mobile number, e.g. 9876543210.
 * People may type it any way: "+91 98765 43210", "098765-43210", "9876543210" –
 * normalize() turns all of these into 9876543210.
 */
final class Phone
{
    /** Valid Indian mobile: 10 digits starting with 6, 7, 8 or 9. */
    public const PATTERN = '/^[6-9][0-9]{9}$/';

    /** Digits only, without +91 / leading 0. Returns null for an empty value. */
    public static function normalize(?string $value): ?string
    {
        $digits = preg_replace('/\D+/', '', (string) $value);
        if ($digits === '') {
            return null;
        }
        if (strlen($digits) === 12 && str_starts_with($digits, '91')) {
            $digits = substr($digits, 2);
        } elseif (strlen($digits) === 11 && str_starts_with($digits, '0')) {
            $digits = substr($digits, 1);
        }

        return $digits;
    }

    public static function isValid(?string $value): bool
    {
        return (bool) preg_match(self::PATTERN, (string) $value);
    }
}

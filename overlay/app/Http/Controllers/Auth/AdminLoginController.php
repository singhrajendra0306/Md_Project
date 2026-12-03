<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use App\Support\Phone;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

/**
 * Admin login / logout  (/login, /logout)
 *
 * The login box takes the e-mail OR the 10-digit mobile number (users.phone):
 *   contains "@"  → looked up as e-mail
 *   otherwise     → normalised with App\Support\Phone and looked up as mobile
 *
 * Security rules:
 *   - Only active (not disabled) accounts can log in.
 *   - 5 wrong passwords for the same e-mail / mobile from the same computer
 *     → that login is locked for 15 minutes on that computer.
 *   - No "Remember me": the session ends after SESSION_LIFETIME minutes of
 *     no activity (30, set in .env) and when the browser is closed
 *     (SESSION_EXPIRE_ON_CLOSE=true).
 *   - Every login, failed login, lock-out and logout is written to the
 *     activity log (/admin/activity).
 */
class AdminLoginController extends Controller
{
    /** Wrong passwords allowed before the lock. */
    private const MAX_ATTEMPTS = 5;

    /** Lock duration in seconds (15 minutes). */
    private const LOCK_SECONDS = 15 * 60;

    public function show()
    {
        return view('auth.login');
    }

    public function login(Request $request)
    {
        $data = $request->validate([
            'login'    => ['required', 'string', 'max:255'],
            'password' => ['required', 'string'],
        ]);

        // Which column to check: e-mail or mobile number
        $value = trim($data['login']);
        if (str_contains($value, '@')) {
            $field = 'email';
            $value = Str::lower($value);
        } else {
            $field = 'phone';
            $value = (string) Phone::normalize($value);
            if (! Phone::isValid($value)) {
                throw ValidationException::withMessages([
                    'login' => 'Enter your e-mail, or a 10-digit mobile number.',
                ]);
            }
        }

        $key = $this->throttleKey($request, $value);

        if (RateLimiter::tooManyAttempts($key, self::MAX_ATTEMPTS)) {
            $minutes = (int) ceil(RateLimiter::availableIn($key) / 60);
            ActivityLog::record('login_locked', 'Login', null, "Locked: too many wrong passwords for {$value}");
            throw ValidationException::withMessages([
                'login' => "Too many wrong attempts. Try again in {$minutes} minute(s).",
            ]);
        }

        if (! Auth::attempt([$field => $value, 'password' => $data['password'], 'active' => true])) {
            RateLimiter::hit($key, self::LOCK_SECONDS);
            ActivityLog::record('login_failed', 'Login', null, "Wrong password or disabled account: {$value}");
            $left = RateLimiter::remaining($key, self::MAX_ATTEMPTS);
            throw ValidationException::withMessages([
                'login' => 'Login or password is incorrect, or the account is disabled.'
                    . ($left > 0 && $left < self::MAX_ATTEMPTS ? " {$left} attempt(s) left before a 15-minute lock." : ''),
            ]);
        }

        RateLimiter::clear($key);
        $request->session()->regenerate();
        $request->user()->forceFill(['last_login_at' => now()])->save();
        ActivityLog::record('login', 'Login', $request->user()->id, $field === 'phone' ? 'Logged in (mobile number)' : 'Logged in');

        return redirect()->intended(route('admin.dashboard'));
    }

    public function logout(Request $request)
    {
        ActivityLog::record('logout', 'Login', $request->user()?->id, 'Logged out');
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('login')->with('status', 'You have been logged out.');
    }

    /** One counter per login (e-mail or mobile) + computer (IP address). */
    private function throttleKey(Request $request, string $login): string
    {
        return 'admin-login|' . $login . '|' . $request->ip();
    }
}

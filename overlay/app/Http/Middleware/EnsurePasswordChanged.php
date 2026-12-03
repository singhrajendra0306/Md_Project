<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * First-login rule: a user whose password was set by an Admin
 * (users.must_change_password = true) can open ONLY the "Set your password"
 * screen (and Log out) until he chooses his own password.
 *
 * Applied to the whole /admin group in routes/portal.php.
 * Alias "password.changed" in bootstrap/app.php.
 */
class EnsurePasswordChanged
{
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        if ($user && $user->must_change_password && ! $request->routeIs('admin.password.first', 'admin.password.first.update')) {
            return redirect()->route('admin.password.first');
        }

        return $next($request);
    }
}

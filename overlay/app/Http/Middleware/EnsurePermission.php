<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Route guard: ->middleware('permission:notice_board')
 *
 * Several keys = "any of them is enough":
 *   ->middleware('permission:online_admission,important_dates')
 *
 * Permission keys are listed in App\Support\Permissions.
 * Registered as alias "permission" in bootstrap/app.php.
 */
class EnsurePermission
{
    public function handle(Request $request, Closure $next, string ...$keys): Response
    {
        $user = $request->user();

        if (! $user || ! $user->hasAnyPermission($keys)) {
            abort(403, 'You do not have permission for this section. Ask your Admin.');
        }

        return $next($request);
    }
}

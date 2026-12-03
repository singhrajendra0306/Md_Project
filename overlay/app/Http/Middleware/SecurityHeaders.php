<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Security for every page (registered in bootstrap/app.php).
 *
 *  1. http:// → https:// (permanent redirect), except on a local PC (APP_ENV=local).
 *  2. Security headers:
 *     Strict-Transport-Security  browsers always use https for 1 year
 *     X-Frame-Options            the site cannot be shown inside another site (click-jacking)
 *     X-Content-Type-Options     browsers must not guess file types
 *     Referrer-Policy            other sites only see our domain, not full URLs
 *     Permissions-Policy         no camera / microphone / location access
 *  3. Admin pages and the login page are never cached by the browser, so the
 *     Back button after logout does not show admin data.
 *
 * A Content-Security-Policy is not set yet: the pages use inline scripts and
 * Google Fonts; add one when those are moved into files.
 */
class SecurityHeaders
{
    public function handle(Request $request, Closure $next): Response
    {
        if (! $request->secure() && ! app()->environment('local')
            && $request->header('X-Forwarded-Proto') !== 'https') {
            return redirect()->secure($request->getRequestUri(), 301);
        }

        $response = $next($request);

        $headers = $response->headers;
        if ($request->secure()) {
            $headers->set('Strict-Transport-Security', 'max-age=31536000');
        }
        $headers->set('X-Frame-Options', 'SAMEORIGIN');
        $headers->set('X-Content-Type-Options', 'nosniff');
        $headers->set('Referrer-Policy', 'strict-origin-when-cross-origin');
        $headers->set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
        $headers->remove('X-Powered-By');

        if ($request->is('admin', 'admin/*', 'login')) {
            $headers->set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
            $headers->set('Pragma', 'no-cache');
        }

        return $response;
    }
}

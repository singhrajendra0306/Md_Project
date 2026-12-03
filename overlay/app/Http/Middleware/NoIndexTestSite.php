<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

/** Adds "X-Robots-Tag: noindex" on the test site (SITE_NOINDEX=true in .env). */
class NoIndexTestSite
{
    public function handle(Request $request, Closure $next)
    {
        $response = $next($request);

        if (config('mdproject.noindex')) {
            $response->headers->set('X-Robots-Tag', 'noindex, nofollow');
        }

        return $response;
    }
}

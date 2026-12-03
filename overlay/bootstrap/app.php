<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {
        // Test site: ask search engines not to index (SITE_NOINDEX=true in .env)
        $middleware->append(\App\Http\Middleware\NoIndexTestSite::class);

        // https redirect + security headers on every page
        $middleware->append(\App\Http\Middleware\SecurityHeaders::class);

        // Admin area: ->middleware('permission:<key>')  (keys: App\Support\Permissions)
        $middleware->alias([
            'permission'       => \App\Http\Middleware\EnsurePermission::class,
            'password.changed' => \App\Http\Middleware\EnsurePasswordChanged::class,   // first-login password rule
        ]);

        // Not logged in → go to the admin login page
        $middleware->redirectGuestsTo(fn () => route('login'));
        // Already logged in and opens /login → go to the admin dashboard
        $middleware->redirectUsersTo(fn () => route('admin.dashboard'));
    })
    ->withExceptions(function (Exceptions $exceptions) {
        //
    })->create();

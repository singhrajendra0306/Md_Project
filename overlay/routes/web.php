<?php

use App\Http\Controllers\Auth\AdminLoginController;
use Illuminate\Support\Facades\Route;

// Admin login (used by the 'auth' middleware on /admin/*)
Route::middleware('guest')->group(function () {
    Route::get('login', [AdminLoginController::class, 'show'])->name('login');
    Route::post('login', [AdminLoginController::class, 'login'])
        ->middleware('throttle:20,1')   // per-IP flood guard; the 5-attempt lock is in AdminLoginController
        ->name('login.attempt');
});
Route::post('logout', [AdminLoginController::class, 'logout'])
    ->middleware('auth')
    ->name('logout');

// Admission portal (home page, notice archive, /admin/events, /admin/notices)
require __DIR__ . '/portal.php';

<?php

/*
|--------------------------------------------------------------------------
| Admission portal routes
|--------------------------------------------------------------------------
| Loaded from routes/web.php.
|
| Public
|   GET  /                         home page
|   GET  /notices/archive?date=    Notice Board archive (JSON)
|
| Admin  (/admin/…, login required)
|   Every screen is protected with ->middleware('permission:<key>').
|   The keys and their meaning are listed in app/Support/Permissions.php.
|
|   Screen                          URL                              Permission
|   ------------------------------  -------------------------------  ------------------
|   Set own password (first login)  /admin/set-password              (any logged-in user)
|   Dashboard                       /admin                           (any logged-in user)
|   How it works (help)             /admin/help                      (any logged-in user)
|   My account / password           /admin/account                   (any logged-in user)
|   Online Admission                /admin/events?type=admission     online_admission
|   Important Dates                 /admin/events?type=event         important_dates
|   Notice Board                    /admin/notices                   notice_board
|   Help Desk                       /admin/help-desk                 help_desk
|   Fee Structure                   /admin/fees                      fee_structure
|   Admission Process               /admin/content/process           admission_process
|   Important Instructions          /admin/content/instruction       instructions
|   Documents Required              /admin/content/document          documents
|   FAQ                             /admin/content/faq               faq
|   Users                           /admin/users                     manage_users (Admin / Super Admin)
|   Activity log                    /admin/activity                  manage_users (Admin / Super Admin)
*/

use App\Http\Controllers\Admin\AcademicEventController;
use App\Http\Controllers\Admin\AccountController;
use App\Http\Controllers\Admin\ActivityLogController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\FeeStructureController;
use App\Http\Controllers\Admin\FirstPasswordController;
use App\Http\Controllers\Admin\HelpDeskController;
use App\Http\Controllers\Admin\NoticeController;
use App\Http\Controllers\Admin\PortalContentController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Api\NoticeArchiveController;
use App\Http\Controllers\PortalController;
use App\Support\Permissions;
use Illuminate\Support\Facades\Route;

// ---- Public ---------------------------------------------------------------
Route::get('/', [PortalController::class, 'index'])->name('portal.home');

Route::get('/notices/archive', NoticeArchiveController::class)
    ->middleware('throttle:60,1')
    ->name('portal.notices.archive');

// ---- Admin ----------------------------------------------------------------
Route::middleware(['web', 'auth', 'password.changed'])
    ->prefix('admin')
    ->name('admin.')
    ->group(function () {

        // First login / password reset by Admin: user must set his own password
        // (all other admin pages redirect here until done – EnsurePasswordChanged)
        Route::get('set-password', [FirstPasswordController::class, 'show'])->name('password.first');
        Route::put('set-password', [FirstPasswordController::class, 'update'])->name('password.first.update');

        // Open to every logged-in user
        Route::get('/', DashboardController::class)->name('dashboard');
        Route::view('help', 'admin.help')->name('help');
        Route::get('account', [AccountController::class, 'edit'])->name('account');
        Route::put('account', [AccountController::class, 'update'])->name('account.update');

        // Online Admission + Important Dates (same table, split by type)
        Route::middleware('permission:online_admission,important_dates')->group(function () {
            Route::get('events', [AcademicEventController::class, 'index'])->name('events.index');
            Route::post('events', [AcademicEventController::class, 'store'])->name('events.store');
            Route::put('events/{event}', [AcademicEventController::class, 'update'])->name('events.update');
            Route::patch('events/{event}/toggle', [AcademicEventController::class, 'toggle'])->name('events.toggle');
            Route::delete('events/{event}', [AcademicEventController::class, 'destroy'])->name('events.destroy');
        });

        // Notice Board
        Route::middleware('permission:notice_board')->group(function () {
            Route::get('notices', [NoticeController::class, 'index'])->name('notices.index');
            Route::post('notices', [NoticeController::class, 'store'])->name('notices.store');
            Route::put('notices/{notice}', [NoticeController::class, 'update'])->name('notices.update');
            Route::patch('notices/{notice}/toggle', [NoticeController::class, 'toggle'])->name('notices.toggle');
            Route::delete('notices/{notice}', [NoticeController::class, 'destroy'])->name('notices.destroy');
        });

        // Help Desk
        Route::middleware('permission:help_desk')->group(function () {
            Route::get('help-desk', [HelpDeskController::class, 'index'])->name('help-desk.index');
            Route::post('help-desk', [HelpDeskController::class, 'store'])->name('help-desk.store');
            Route::put('help-desk/timing', [HelpDeskController::class, 'timing'])->name('help-desk.timing');
            Route::put('help-desk/{entry}', [HelpDeskController::class, 'update'])->name('help-desk.update');
            Route::patch('help-desk/{entry}/toggle', [HelpDeskController::class, 'toggle'])->name('help-desk.toggle');
            Route::delete('help-desk/{entry}', [HelpDeskController::class, 'destroy'])->name('help-desk.destroy');
        });

        // Fee Structure
        Route::middleware('permission:fee_structure')->group(function () {
            Route::get('fees', [FeeStructureController::class, 'index'])->name('fees.index');
            Route::post('fees', [FeeStructureController::class, 'store'])->name('fees.store');
            Route::put('fees/{fee}', [FeeStructureController::class, 'update'])->name('fees.update');
            Route::delete('fees/{fee}', [FeeStructureController::class, 'destroy'])->name('fees.destroy');
        });

        // Admission Process, Instructions, Documents, FAQ
        // (one controller; the permission is checked inside, per type)
        Route::middleware('permission:admission_process,instructions,documents,faq')->group(function () {
            Route::get('content/{type}', [PortalContentController::class, 'index'])->name('content.index');
            Route::post('content/{type}', [PortalContentController::class, 'store'])->name('content.store');
            Route::put('content/{type}/{content}', [PortalContentController::class, 'update'])->name('content.update');
            Route::patch('content/{type}/{content}/toggle', [PortalContentController::class, 'toggle'])->name('content.toggle');
            Route::delete('content/{type}/{content}', [PortalContentController::class, 'destroy'])->name('content.destroy');
        });

        // Users (Admin / Super Admin)
        Route::middleware('permission:' . Permissions::MANAGE_USERS)->group(function () {
            Route::get('users', [UserController::class, 'index'])->name('users.index');
            Route::post('users', [UserController::class, 'store'])->name('users.store');
            Route::put('users/{user}', [UserController::class, 'update'])->name('users.update');
            Route::patch('users/{user}/toggle', [UserController::class, 'toggle'])->name('users.toggle');
            Route::get('activity', ActivityLogController::class)->name('activity');
        });
    });

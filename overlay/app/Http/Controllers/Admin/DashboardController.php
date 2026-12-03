<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Support\AdminMenu;
use Illuminate\Http\Request;
use Illuminate\View\View;

/**
 * GET /admin – start page after login.
 * Shows one card per section the logged-in person is allowed to manage.
 */
class DashboardController extends Controller
{
    public function __invoke(Request $request): View
    {
        return view('admin.dashboard', [
            'items' => AdminMenu::for($request->user()),
        ]);
    }
}

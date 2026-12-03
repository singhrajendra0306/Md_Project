<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use Illuminate\Http\Request;
use Illuminate\View\View;

/**
 * Admin: Activity log  (/admin/activity, permission manage_users = Admin / Super Admin)
 * Read-only list of who added / changed / deleted what, logins and failed logins.
 */
class ActivityLogController extends Controller
{
    public function __invoke(Request $request): View
    {
        $logs = ActivityLog::query()
            ->when($request->filled('section'), fn ($q) => $q->where('section', $request->query('section')))
            ->when($request->filled('user'), fn ($q) => $q->where('user_id', $request->integer('user')))
            ->when($request->filled('action'), fn ($q) => $q->where('action', $request->query('action')))
            ->orderByDesc('id')
            ->paginate(50)
            ->withQueryString();

        return view('admin.activity.index', [
            'logs'     => $logs,
            'sections' => ActivityLog::distinct()->orderBy('section')->pluck('section'),
            'users'    => ActivityLog::whereNotNull('user_id')->distinct()->orderBy('user_name')->pluck('user_name', 'user_id'),
        ]);
    }
}

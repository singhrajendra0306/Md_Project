<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Notice;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * Notice Board archive: every active notice published on one date,
 * including ones whose "hide after" date has passed.
 *
 * GET /notices/archive?date=YYYY-MM-DD   (used by the date picker on the board)
 */
class NoticeArchiveController extends Controller
{
    public function __invoke(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'date' => ['required', 'date_format:Y-m-d', 'before_or_equal:today'],
        ]);

        $notices = Notice::query()
            ->where('active', true)
            ->whereDate('notice_date', $validated['date'])
            ->orderByDesc('pinned')
            ->orderByDesc('id')
            ->get()
            ->map(fn (Notice $notice) => $notice->toPortalArray())
            ->values();

        return response()->json($notices)->header('Cache-Control', 'no-store');
    }
}

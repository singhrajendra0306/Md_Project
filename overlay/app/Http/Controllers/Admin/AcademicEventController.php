<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\AcademicEventRequest;
use App\Models\AcademicEvent;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\View\View;

/**
 * Admin: Online Admission  (/admin/events?type=admission, permission online_admission)
 *        Important Dates   (/admin/events?type=event,     permission important_dates)
 *
 * Both live in the table academic_events:
 *   category "admission" → the user ticks WHERE it appears on the home page:
 *                          Online Admission box / Notice Board / Important Dates.
 *                          Only a user with "online_admission" can create or edit these.
 *   category "event"     → scholarship, scrutiny, exam form …: Important Dates only.
 *                          Only a user with "important_dates" can create or edit these.
 */
class AcademicEventController extends Controller
{
    /** category → permission needed to manage it */
    private const PERMISSION_FOR = [
        AcademicEvent::CATEGORY_ADMISSION => 'online_admission',
        AcademicEvent::CATEGORY_EVENT     => 'important_dates',
    ];

    public function index(Request $request): View
    {
        $allowed = $this->allowedCategories($request);
        $type = in_array($request->query('type'), $allowed, true) ? $request->query('type') : $allowed[0];

        $editing = $request->filled('edit') ? AcademicEvent::find($request->integer('edit')) : null;
        if ($editing && ! in_array($editing->category, $allowed, true)) {
            $editing = null;
        }

        return view('admin.events.index', [
            'type'    => $editing?->category ?? $type,
            'allowed' => $allowed,
            'events'  => AcademicEvent::where('category', $type)
                ->orderByDesc('from_date')->orderByDesc('id')
                ->paginate(30)->withQueryString(),
            'editing' => $editing,
        ]);
    }

    public function store(AcademicEventRequest $request): RedirectResponse
    {
        $this->authorizeCategory($request, $request->input('category'));
        $event = AcademicEvent::create($this->payload($request));

        return redirect()->route('admin.events.index', ['type' => $event->category])->with('status', 'Saved and published.');
    }

    public function update(AcademicEventRequest $request, AcademicEvent $event): RedirectResponse
    {
        $this->authorizeCategory($request, $event->category);
        $this->authorizeCategory($request, $request->input('category'));
        $event->update($this->payload($request, $event));

        return redirect()->route('admin.events.index', ['type' => $event->category])->with('status', 'Updated.');
    }

    /** Show / hide without deleting. */
    public function toggle(Request $request, AcademicEvent $event): RedirectResponse
    {
        $this->authorizeCategory($request, $event->category);
        $event->update(['active' => ! $event->active]);

        return back()->with('status', $event->active ? 'Shown on the website.' : 'Hidden from the website.');
    }

    public function destroy(Request $request, AcademicEvent $event): RedirectResponse
    {
        $this->authorizeCategory($request, $event->category);
        $this->deleteStoredFile($event->link);
        $event->delete();

        return back()->with('status', 'Deleted.');
    }

    /** Categories this user may manage, e.g. ['admission'] or ['admission', 'event']. */
    private function allowedCategories(Request $request): array
    {
        return array_keys(array_filter(
            self::PERMISSION_FOR,
            fn (string $permission) => $request->user()->hasPermission($permission)
        ));
    }

    private function authorizeCategory(Request $request, ?string $category): void
    {
        $permission = self::PERMISSION_FOR[$category] ?? null;
        abort_unless($permission && $request->user()->hasPermission($permission), 403,
            'You do not have permission for this type of entry.');
    }

    /** Validated data ready for the model. */
    private function payload(AcademicEventRequest $request, ?AcademicEvent $existing = null): array
    {
        $data = $request->safe()->except('pdf');

        if ($data['category'] === AcademicEvent::CATEGORY_ADMISSION) {
            $data['show_online'] = $request->boolean('show_online');
            $data['show_notice'] = $request->boolean('show_notice');
            $data['show_dates']  = $request->boolean('show_dates');
            $data['pinned']      = $request->boolean('pinned');
        } else {
            // Other events always go to Important Dates only.
            $data['show_online']   = false;
            $data['show_notice']   = false;
            $data['show_dates']    = true;
            $data['pinned']        = false;
            $data['notice_date']   = null;
            $data['process_group'] = null;
        }

        $data['process_group'] = ($data['process_group'] ?? '') ?: null;

        if ($request->hasFile('pdf')) {
            $this->deleteStoredFile($existing?->link);
            $data['link'] = $request->file('pdf')->store('events', 'public');
        } elseif (! $request->filled('link') && $existing) {
            $data['link'] = $existing->link;
        }

        return $data;
    }

    /** Removes an uploaded PDF (external links are left alone). */
    private function deleteStoredFile(?string $path): void
    {
        if ($path && ! preg_match('#^(https?:|/|\#)#', $path)) {
            Storage::disk('public')->delete($path);
        }
    }
}

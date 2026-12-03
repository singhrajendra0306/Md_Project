<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\HelpDeskEntry;
use App\Models\PortalSetting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\View\View;

/**
 * Admin: Help Desk  (/admin/help-desk, permission help_desk)
 *
 * On the home page the visitor picks a section (Aided / Unaided / Other services),
 * then a course / service, and sees the contact person of that row.
 * Empty phone and e-mail → the page shows the college phone numbers instead.
 */
class HelpDeskController extends Controller
{
    public function index(Request $request): View
    {
        return view('admin.help-desk.index', [
            'entries' => HelpDeskEntry::orderBy('section')->orderBy('sort_order')->orderBy('id')->get()->groupBy('section'),
            'editing' => $request->filled('edit') ? HelpDeskEntry::find($request->integer('edit')) : null,
            'timing'  => PortalSetting::read('help_desk_timing', config('portal.help_desk.timing')),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        HelpDeskEntry::create($this->validated($request));

        return redirect()->route('admin.help-desk.index')->with('status', 'Added.');
    }

    public function update(Request $request, HelpDeskEntry $entry): RedirectResponse
    {
        $entry->update($this->validated($request));

        return redirect()->route('admin.help-desk.index')->with('status', 'Updated.');
    }

    /** Office timing shown under every contact. */
    public function timing(Request $request): RedirectResponse
    {
        $data = $request->validate(['timing' => ['nullable', 'string', 'max:255']]);
        PortalSetting::write('help_desk_timing', $data['timing'] ?? '');

        return back()->with('status', 'Timing saved.');
    }

    public function toggle(HelpDeskEntry $entry): RedirectResponse
    {
        $entry->update(['active' => ! $entry->active]);

        return back()->with('status', $entry->active ? 'Shown on the website.' : 'Hidden from the website.');
    }

    public function destroy(HelpDeskEntry $entry): RedirectResponse
    {
        $entry->delete();

        return back()->with('status', 'Deleted.');
    }

    private function validated(Request $request): array
    {
        $data = $request->validate([
            'section'     => ['required', Rule::in(array_keys(HelpDeskEntry::SECTIONS))],
            'label'       => ['required', 'string', 'max:255'],
            'person_name' => ['nullable', 'string', 'max:255'],
            'counter'     => ['nullable', 'string', 'max:255'],
            'phone'       => ['nullable', 'string', 'max:60'],
            'email'       => ['nullable', 'email', 'max:255'],
            'sort_order'  => ['nullable', 'integer', 'min:0', 'max:9999'],
        ]);
        $data['sort_order'] = $data['sort_order'] ?? 0;

        return $data;
    }
}

<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\NoticeRequest;
use App\Models\Notice;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\View\View;

/**
 * Admin: general notices for the home-page Notice Board.
 * (Admission announcements are managed separately in AcademicEventController.)
 */
class NoticeController extends Controller
{
    /** List of notices plus the add / edit form. */
    public function index(Request $request): View
    {
        return view('admin.notices.index', [
            'notices' => Notice::orderByDesc('notice_date')->orderByDesc('id')->paginate(25),
            'editing' => $request->filled('edit') ? Notice::find($request->integer('edit')) : null,
        ]);
    }

    public function store(NoticeRequest $request): RedirectResponse
    {
        Notice::create($this->payload($request));

        return redirect()->route('admin.notices.index')->with('status', 'Notice published.');
    }

    public function update(NoticeRequest $request, Notice $notice): RedirectResponse
    {
        $notice->update($this->payload($request, $notice));

        return redirect()->route('admin.notices.index')->with('status', 'Notice updated.');
    }

    /** Show / hide without deleting. */
    public function toggle(Notice $notice): RedirectResponse
    {
        $notice->update(['active' => ! $notice->active]);

        return back()->with('status', $notice->active ? 'Notice shown on the website.' : 'Notice hidden from the website.');
    }

    public function destroy(Notice $notice): RedirectResponse
    {
        $this->deleteStoredFile($notice->link);
        $notice->delete();

        return back()->with('status', 'Notice deleted.');
    }

    /** Validated data ready for the model, including an optional PDF upload. */
    private function payload(NoticeRequest $request, ?Notice $existing = null): array
    {
        $data = $request->safe()->except('pdf');
        $data['pinned'] = $request->boolean('pinned');

        if ($request->hasFile('pdf')) {
            $this->deleteStoredFile($existing?->link);
            $data['link'] = $request->file('pdf')->store('notices', 'public');
        } elseif (! $request->filled('link') && $existing) {
            $data['link'] = $existing->link;   // keep the current link / PDF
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

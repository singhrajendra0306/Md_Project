<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\PortalContent;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\View\View;

/**
 * Admin: list content of the home page, in English / मराठी / हिंदी
 *
 *   /admin/content/process       Admission Process steps   (permission admission_process)
 *   /admin/content/instruction   Important Instructions    (permission instructions)
 *   /admin/content/document      Documents Required        (permission documents)
 *   /admin/content/faq           FAQ                       (permission faq)
 *
 * Types and their permission: PortalContent::TYPES.
 */
class PortalContentController extends Controller
{
    public function index(Request $request, string $type): View
    {
        $this->authorizeType($request, $type);
        $group = $type === 'process' ? $request->query('group', 'fyjc') : null;

        return view('admin.content.index', [
            'type'    => $type,
            'config'  => PortalContent::TYPES[$type],
            'group'   => $group,
            'items'   => PortalContent::where('type', $type)
                ->when($group, fn ($q) => $q->where('process_group', $group))
                ->orderBy('sort_order')->orderBy('id')->get(),
            'editing' => $request->filled('edit') ? PortalContent::where('type', $type)->find($request->integer('edit')) : null,
        ]);
    }

    public function store(Request $request, string $type): RedirectResponse
    {
        $this->authorizeType($request, $type);
        $item = PortalContent::create($this->validated($request, $type) + ['type' => $type]);

        return redirect()->route('admin.content.index', ['type' => $type, 'group' => $item->process_group])->with('status', 'Added.');
    }

    public function update(Request $request, string $type, PortalContent $content): RedirectResponse
    {
        $this->authorizeType($request, $type, $content);
        $content->update($this->validated($request, $type));

        return redirect()->route('admin.content.index', ['type' => $type, 'group' => $content->process_group])->with('status', 'Updated.');
    }

    public function toggle(Request $request, string $type, PortalContent $content): RedirectResponse
    {
        $this->authorizeType($request, $type, $content);
        $content->update(['active' => ! $content->active]);

        return back()->with('status', $content->active ? 'Shown on the website.' : 'Hidden from the website.');
    }

    public function destroy(Request $request, string $type, PortalContent $content): RedirectResponse
    {
        $this->authorizeType($request, $type, $content);
        $content->delete();

        return back()->with('status', 'Deleted.');
    }

    /** 404 for an unknown type, 403 without the type's permission. */
    private function authorizeType(Request $request, string $type, ?PortalContent $content = null): void
    {
        abort_unless(isset(PortalContent::TYPES[$type]), 404);
        abort_if($content && $content->type !== $type, 404);
        abort_unless($request->user()->hasPermission(PortalContent::TYPES[$type][1]), 403,
            'You do not have permission for this section. Ask your Admin.');
    }

    private function validated(Request $request, string $type): array
    {
        $hasBody = PortalContent::TYPES[$type][2];

        $data = $request->validate([
            'process_group' => [$type === 'process' ? 'required' : 'nullable', Rule::in(array_keys(PortalContent::PROCESS_GROUPS))],
            'title_en'      => ['required', 'string', 'max:2000'],
            'title_mr'      => ['nullable', 'string', 'max:2000'],
            'title_hi'      => ['nullable', 'string', 'max:2000'],
            'body_en'       => [$hasBody ? 'required' : 'nullable', 'string', 'max:5000'],
            'body_mr'       => ['nullable', 'string', 'max:5000'],
            'body_hi'       => ['nullable', 'string', 'max:5000'],
            'sort_order'    => ['nullable', 'integer', 'min:0', 'max:9999'],
        ]);

        if ($type !== 'process') {
            $data['process_group'] = null;
        }
        $data['sort_order'] = $data['sort_order'] ?? 0;

        return $data;
    }
}

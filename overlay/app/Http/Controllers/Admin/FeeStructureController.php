<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\FeeStructure;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\View\View;

/**
 * Admin: Fee Structure  (/admin/fees, permission fee_structure)
 *
 * Home page layout:  Tab (category)  →  Course group (click to open)  →  Class row
 *                    e.g. "Senior College (Aided)" → "B.Com." → "F.Y.B.Com." 12,345 …
 * Only the academic year set in .env (PORTAL_ACADEMIC_YEAR) is shown on the home page.
 */
class FeeStructureController extends Controller
{
    public function index(Request $request): View
    {
        $year = $request->query('year', config('portal.academic_year'));

        return view('admin.fees.index', [
            'year'       => $year,
            'years'      => FeeStructure::distinct()->orderByDesc('academic_year')->pluck('academic_year')->push(config('portal.academic_year'))->unique()->values(),
            'rows'       => FeeStructure::where('academic_year', $year)->orderBy('sort_order')->orderBy('id')->get()->groupBy(['category', 'group_name']),
            'categories' => FeeStructure::distinct()->orderBy('category')->pluck('category'),
            'groups'     => FeeStructure::distinct()->orderBy('group_name')->pluck('group_name'),
            'editing'    => $request->filled('edit') ? FeeStructure::find($request->integer('edit')) : null,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $fee = FeeStructure::create($this->validated($request));

        return redirect()->route('admin.fees.index', ['year' => $fee->academic_year])->with('status', 'Fee row added.');
    }

    public function update(Request $request, FeeStructure $fee): RedirectResponse
    {
        $fee->update($this->validated($request));

        return redirect()->route('admin.fees.index', ['year' => $fee->academic_year])->with('status', 'Fee row updated.');
    }

    public function destroy(FeeStructure $fee): RedirectResponse
    {
        $fee->delete();

        return back()->with('status', 'Fee row deleted.');
    }

    private function validated(Request $request): array
    {
        $data = $request->validate([
            'academic_year'   => ['required', 'regex:/^\d{4}-\d{2}$/'],
            'category'        => ['required', 'string', 'max:255'],
            'group_name'      => ['required', 'string', 'max:255'],
            'class_name'      => ['required', 'string', 'max:255'],
            'open_amount'     => ['required', 'integer', 'min:0'],
            'reserved_amount' => ['required', 'integer', 'min:0'],
            'freeship_amount' => ['required', 'integer', 'min:0'],
            'sort_order'      => ['nullable', 'integer', 'min:0', 'max:65000'],
        ], [
            'academic_year.regex' => 'Academic year must look like 2026-27.',
        ]);
        $data['sort_order'] = $data['sort_order'] ?? 0;

        return $data;
    }
}

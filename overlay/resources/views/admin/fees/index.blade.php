{{--
|--------------------------------------------------------------------------
| Admin: Fee Structure (/admin/fees) – permission fee_structure
|--------------------------------------------------------------------------
| Controller: App\Http\Controllers\Admin\FeeStructureController
| Home page: Tab (category) → Course group (click to open) → Class rows.
| Only PORTAL_ACADEMIC_YEAR from .env is shown on the website.
--}}
@extends('layouts.admin')

@section('title', 'Fee Structure')

@section('content')
    <section class="card">
        <h1 class="card-title">{{ $editing ? 'Edit fee row' : 'Add a fee row' }}</h1>
        <p class="hint">
            <b>Tab</b> = the buttons above the fee table (e.g. "Senior College (Aided)").
            <b>Course group</b> = the heading the visitor clicks to open (e.g. "B.Com.").
            <b>Class</b> = one row inside it (e.g. "F.Y.B.Com."). Type amounts without commas or ₹.
            The website shows academic year <b>{{ config('portal.academic_year') }}</b>.
        </p>

        <form method="POST" action="{{ $editing ? route('admin.fees.update', $editing) : route('admin.fees.store') }}">
            @csrf
            @if ($editing) @method('PUT') @endif
            <div class="form-grid">
                <div>
                    <label class="label" for="academic_year">Academic year *</label>
                    <input id="academic_year" name="academic_year" required placeholder="2026-27" value="{{ old('academic_year', $editing?->academic_year ?? $year) }}">
                </div>
                <div>
                    <label class="label" for="category">Tab *</label>
                    <input id="category" name="category" list="feeCategories" required value="{{ old('category', $editing?->category) }}">
                    <datalist id="feeCategories">@foreach ($categories as $c)<option value="{{ $c }}">@endforeach</datalist>
                </div>
                <div>
                    <label class="label" for="group_name">Course group *</label>
                    <input id="group_name" name="group_name" list="feeGroups" required value="{{ old('group_name', $editing?->group_name) }}">
                    <datalist id="feeGroups">@foreach ($groups as $g)<option value="{{ $g }}">@endforeach</datalist>
                </div>
                <div>
                    <label class="label" for="class_name">Class *</label>
                    <input id="class_name" name="class_name" required placeholder="e.g. F.Y.B.Com." value="{{ old('class_name', $editing?->class_name) }}">
                </div>
                <div>
                    <label class="label" for="open_amount">Open (₹) *</label>
                    <input type="number" min="0" id="open_amount" name="open_amount" required value="{{ old('open_amount', $editing?->open_amount) }}">
                </div>
                <div>
                    <label class="label" for="reserved_amount">Reserved (₹) *</label>
                    <input type="number" min="0" id="reserved_amount" name="reserved_amount" required value="{{ old('reserved_amount', $editing?->reserved_amount) }}">
                </div>
                <div>
                    <label class="label" for="freeship_amount">Freeship (₹) *</label>
                    <input type="number" min="0" id="freeship_amount" name="freeship_amount" required value="{{ old('freeship_amount', $editing?->freeship_amount ?? 0) }}">
                </div>
                <div>
                    <label class="label" for="sort_order">Order</label>
                    <input type="number" min="0" id="sort_order" name="sort_order" value="{{ old('sort_order', $editing?->sort_order ?? 0) }}">
                </div>
                <div class="col-full actions">
                    @if ($editing)<a class="btn btn-muted" href="{{ route('admin.fees.index', ['year' => $year]) }}">Cancel</a>@endif
                    <button type="submit" class="btn">{{ $editing ? 'Save changes' : 'Add row' }}</button>
                </div>
            </div>
        </form>
    </section>

    <section class="card">
        <h2 class="card-title">Fees for {{ $year }}</h2>
        <form method="GET" class="inline-form">
            <label class="label" for="yearPick">Show year</label>
            <select id="yearPick" name="year" onchange="this.form.submit()">
                @foreach ($years as $y)<option value="{{ $y }}" @selected($y === $year)>{{ $y }}</option>@endforeach
            </select>
        </form>

        @forelse ($rows as $category => $groups)
            <h3 class="sub-title">{{ $category }}</h3>
            <table class="table">
                <thead><tr><th>Order</th><th>Course group</th><th>Class</th><th class="num">Open</th><th class="num">Reserved</th><th class="num">Freeship</th><th></th></tr></thead>
                <tbody>
                    @foreach ($groups as $group => $classRows)
                        @foreach ($classRows as $fee)
                            <tr>
                                <td>{{ $fee->sort_order }}</td>
                                <td>{{ $group }}</td>
                                <td>{{ $fee->class_name }}</td>
                                <td class="num">{{ number_format($fee->open_amount) }}</td>
                                <td class="num">{{ number_format($fee->reserved_amount) }}</td>
                                <td class="num">{{ number_format($fee->freeship_amount) }}</td>
                                <td class="nowrap">
                                    <a class="btn btn-sm" href="{{ route('admin.fees.index', ['year' => $year, 'edit' => $fee->id]) }}">Edit</a>
                                    <form method="POST" action="{{ route('admin.fees.destroy', $fee) }}" class="inline" data-confirm="Delete this fee row?">
                                        @csrf @method('DELETE')
                                        <button type="submit" class="btn btn-sm btn-danger">Delete</button>
                                    </form>
                                </td>
                            </tr>
                        @endforeach
                    @endforeach
                </tbody>
            </table>
        @empty
            <p class="muted">No fees entered for {{ $year }} yet.</p>
        @endforelse
    </section>
@endsection

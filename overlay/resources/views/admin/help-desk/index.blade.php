{{--
|--------------------------------------------------------------------------
| Admin: Help Desk (/admin/help-desk) – permission help_desk
|--------------------------------------------------------------------------
| Controller: App\Http\Controllers\Admin\HelpDeskController
| Home page: visitor clicks Aided / Unaided / Other services → picks a
| course / service → sees the contact of that row + office timing.
--}}
@extends('layouts.admin')

@section('title', 'Help Desk')

@php use App\Models\HelpDeskEntry; @endphp

@section('content')
    <section class="card">
        <h1 class="card-title">{{ $editing ? 'Edit' : 'Add' }} – Help Desk course / service</h1>
        <p class="hint">Each row = one choice in the "Course / Service" drop-down. If phone and e-mail are both empty, the website shows the college phone numbers instead.</p>

        <form method="POST" action="{{ $editing ? route('admin.help-desk.update', $editing) : route('admin.help-desk.store') }}">
            @csrf
            @if ($editing) @method('PUT') @endif
            <div class="form-grid">
                <div>
                    <label class="label" for="section">Section (button) *</label>
                    <select id="section" name="section" required>
                        @foreach (HelpDeskEntry::SECTIONS as $value => $label)
                            <option value="{{ $value }}" @selected(old('section', $editing?->section) === $value)>{{ $label }}</option>
                        @endforeach
                    </select>
                </div>
                <div class="col-half">
                    <label class="label" for="label">Course / service *</label>
                    <input id="label" name="label" required placeholder="e.g. B.Com. (Banking & Insurance)" value="{{ old('label', $editing?->label) }}">
                </div>
                <div>
                    <label class="label" for="sort_order">Order</label>
                    <input type="number" id="sort_order" name="sort_order" min="0" value="{{ old('sort_order', $editing?->sort_order ?? 0) }}">
                    <p class="hint">Smaller number = higher in the list</p>
                </div>
                <div>
                    <label class="label" for="person_name">Contact person</label>
                    <input id="person_name" name="person_name" value="{{ old('person_name', $editing?->person_name) }}">
                </div>
                <div>
                    <label class="label" for="counter">Counter / office</label>
                    <input id="counter" name="counter" placeholder="e.g. Ground floor office" value="{{ old('counter', $editing?->counter) }}">
                </div>
                <div>
                    <label class="label" for="phone">Phone</label>
                    <input id="phone" name="phone" value="{{ old('phone', $editing?->phone) }}">
                </div>
                <div>
                    <label class="label" for="email">E-mail</label>
                    <input type="email" id="email" name="email" value="{{ old('email', $editing?->email) }}">
                </div>
                <div class="col-full actions">
                    @if ($editing)<a class="btn btn-muted" href="{{ route('admin.help-desk.index') }}">Cancel</a>@endif
                    <button type="submit" class="btn">{{ $editing ? 'Save changes' : 'Add' }}</button>
                </div>
            </div>
        </form>
    </section>

    <section class="card">
        <h2 class="card-title">Office timing (shown under every contact)</h2>
        <form method="POST" action="{{ route('admin.help-desk.timing') }}" class="inline-form">
            @csrf @method('PUT')
            <input name="timing" value="{{ old('timing', $timing) }}" placeholder="10:00 am – 5:00 pm, all working days">
            <button type="submit" class="btn">Save timing</button>
        </form>
    </section>

    @foreach (HelpDeskEntry::SECTIONS as $section => $sectionLabel)
        <section class="card">
            <h2 class="card-title">{{ $sectionLabel }}</h2>
            <table class="table">
                <thead><tr><th>Order</th><th>Course / service</th><th>Contact</th><th>Counter</th><th>Phone / e-mail</th><th></th></tr></thead>
                <tbody>
                    @forelse ($entries[$section] ?? [] as $entry)
                        <tr @class(['is-hidden' => ! $entry->active])>
                            <td>{{ $entry->sort_order }}</td>
                            <td>{{ $entry->label }} @unless ($entry->active)<br><small class="muted">Hidden</small>@endunless</td>
                            <td>{{ $entry->person_name ?: '—' }}</td>
                            <td>{{ $entry->counter ?: '—' }}</td>
                            <td>{{ $entry->phone }} @if ($entry->email)<br>{{ $entry->email }}@endif @if (! $entry->phone && ! $entry->email)<span class="muted">college numbers</span>@endif</td>
                            <td class="nowrap">
                                <a class="btn btn-sm" href="{{ route('admin.help-desk.index', ['edit' => $entry->id]) }}">Edit</a>
                                <form method="POST" action="{{ route('admin.help-desk.toggle', $entry) }}" class="inline">
                                    @csrf @method('PATCH')
                                    <button type="submit" class="btn btn-sm btn-muted">{{ $entry->active ? 'Hide' : 'Show' }}</button>
                                </form>
                                <form method="POST" action="{{ route('admin.help-desk.destroy', $entry) }}" class="inline" data-confirm="Delete this row?">
                                    @csrf @method('DELETE')
                                    <button type="submit" class="btn btn-sm btn-danger">Delete</button>
                                </form>
                            </td>
                        </tr>
                    @empty
                        <tr><td colspan="6" class="muted">Nothing added yet.</td></tr>
                    @endforelse
                </tbody>
            </table>
        </section>
    @endforeach
@endsection

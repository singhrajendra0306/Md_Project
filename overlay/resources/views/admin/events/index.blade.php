{{--
|--------------------------------------------------------------------------
| Admin: Online Admission (?type=admission)  /  Important Dates (?type=event)
|--------------------------------------------------------------------------
| Controller: App\Http\Controllers\Admin\AcademicEventController
| $type    = category shown in the list and preselected in the form
| $allowed = categories this user may manage (by permission)
|
| Admission announcement → tick where it appears on the home page:
|   Online Admission box / Notice Board / Important Dates.
| Other event → Important Dates only (the ticks are hidden).
--}}
@extends('layouts.admin')

@section('title', $type === 'admission' ? 'Online Admission' : 'Important Dates')

@php
    use App\Models\AcademicEvent;
    $category = old('category', $editing?->category ?? $type);
    $screenTitle = $type === 'admission' ? 'Online Admission' : 'Important Dates';
    $isEditableLink = fn ($link) => $link && preg_match('#^(https?:|/|\#)#', $link);
@endphp

@section('content')
    <section class="card">
        <h1 class="card-title">{{ $editing ? 'Edit' : 'Add' }} – {{ $screenTitle }}</h1>
        @if ($type === 'admission')
            <p class="hint">An admission announcement appears only where you tick: <b>Online Admission box</b>, <b>Notice Board</b>, <b>Important Dates</b> (any combination).</p>
        @else
            <p class="hint">Events here (scholarship, scrutiny, exam form …) appear in <b>Important Dates</b> only. Status (Upcoming / Ongoing / Completed) is worked out from the dates.<br>
            Admission announcements ticked for "Important Dates" also appear there – they are added and edited under <b>Online Admission</b>.</p>
        @endif

        <form method="POST" enctype="multipart/form-data"
              action="{{ $editing ? route('admin.events.update', $editing) : route('admin.events.store') }}">
            @csrf
            @if ($editing) @method('PUT') @endif

            <div class="form-grid">
                {{-- Type --}}
                <div class="col-full">
                    <span class="label">Type</span>
                    <div class="segmented" id="eventCategory">
                        @if (in_array('admission', $allowed, true))
                            <label><input type="radio" name="category" value="admission" @checked($category === 'admission')> Admission announcement</label>
                        @endif
                        @if (in_array('event', $allowed, true))
                            <label><input type="radio" name="category" value="event" @checked($category === 'event')> Other event (scholarship, scrutiny, project, exam …)</label>
                        @endif
                    </div>
                </div>

                {{-- Where an admission announcement appears --}}
                <div class="col-full panel" data-admission-only>
                    <span class="label">Show this admission announcement in:</span>
                    <label class="check"><input type="checkbox" name="show_online" value="1" @checked(old('show_online', $editing?->show_online))> Online Admission box</label>
                    <label class="check"><input type="checkbox" name="show_notice" value="1" id="showOnNotice" @checked(old('show_notice', $editing?->show_notice))> Notice Board</label>
                    <label class="check"><input type="checkbox" name="show_dates" value="1" @checked(old('show_dates', $editing?->show_dates ?? true))> Important Dates</label>
                    <p class="hint">It appears only where ticked. The Online Admission box shows it only between the From and To dates.</p>
                </div>

                {{-- Text in three languages --}}
                <div class="col-full">
                    <label class="label" for="text_en">Text (English) *</label>
                    <input id="text_en" name="text_en" required placeholder="e.g. Admission for 12th (SYJC) started" value="{{ old('text_en', $editing?->text_en) }}">
                </div>
                <div class="col-half">
                    <label class="label" for="text_mr">Text (मराठी)</label>
                    <input id="text_mr" name="text_mr" value="{{ old('text_mr', $editing?->text_mr) }}">
                </div>
                <div class="col-half">
                    <label class="label" for="text_hi">Text (हिंदी)</label>
                    <input id="text_hi" name="text_hi" value="{{ old('text_hi', $editing?->text_hi) }}">
                </div>

                {{-- Level and dates --}}
                <div>
                    <label class="label" for="level">Class level</label>
                    <select id="level" name="level">
                        @foreach (AcademicEvent::LEVELS as $value => $label)
                            <option value="{{ $value }}" @selected(old('level', $editing?->level) === $value)>{{ $label }}</option>
                        @endforeach
                    </select>
                </div>
                <div>
                    <label class="label" for="from_date">From (start) *</label>
                    <input type="date" id="from_date" name="from_date" required value="{{ old('from_date', $editing?->from_date?->toDateString()) }}">
                </div>
                <div>
                    <label class="label" for="to_date">To (end)</label>
                    <input type="date" id="to_date" name="to_date" value="{{ old('to_date', $editing?->to_date?->toDateString()) }}">
                </div>
                <div>
                    <span class="label">Status</span>
                    <input disabled value="{{ $editing ? $editing->status() : 'Calculated from the dates' }}">
                </div>

                {{-- Admission-only extras --}}
                <div data-admission-only data-notice-only>
                    <label class="label" for="notice_date">Notice date (optional)</label>
                    <input type="date" id="notice_date" name="notice_date" value="{{ old('notice_date', $editing?->notice_date?->toDateString()) }}">
                    <p class="hint">Default = From date</p>
                </div>
                <div data-admission-only data-notice-only>
                    <label class="check"><input type="checkbox" name="pinned" value="1" @checked(old('pinned', $editing?->pinned))> Pin on Notice Board</label>
                </div>
                <div data-admission-only>
                    <label class="label" for="process_group">Process-guide "Apply" button</label>
                    <select id="process_group" name="process_group">
                        @foreach (AcademicEvent::PROCESS_GROUPS as $value => $label)
                            <option value="{{ $value }}" @selected(old('process_group', $editing?->process_group ?? '') === $value)>{{ $label }}</option>
                        @endforeach
                    </select>
                </div>
                <div></div>

                {{-- Link or PDF --}}
                <div class="col-half">
                    <label class="label" for="link">Link (apply page / web page) – optional</label>
                    <p class="hint">Empty = the "Apply" button opens the common apply address ({{ config('portal.links.apply') === '#login' ? 'the Student Login box' : config('portal.links.apply') }}).</p>
                    <input id="link" name="link" placeholder="https://..." value="{{ old('link', $isEditableLink($editing?->link) ? $editing->link : '') }}">
                </div>
                <div class="col-half">
                    <label class="label" for="pdf">or upload PDF – optional</label>
                    <input type="file" id="pdf" name="pdf" accept="application/pdf">
                </div>

                <div class="col-full actions">
                    @if ($editing)
                        <a class="btn btn-muted" href="{{ route('admin.events.index', ['type' => $type]) }}">Cancel</a>
                    @endif
                    <button type="submit" class="btn">{{ $editing ? 'Save changes' : 'Publish' }}</button>
                </div>
            </div>
        </form>
    </section>

    <section class="card">
        <h2 class="card-title">All – {{ $screenTitle }}</h2>
        <table class="table">
            <thead>
                <tr>
                    <th>Type</th><th>Text</th><th>Level</th><th>Dates</th><th>Status</th><th>Shown in</th><th></th>
                </tr>
            </thead>
            <tbody>
                @forelse ($events as $event)
                    <tr @class(['is-hidden' => ! $event->active])>
                        <td><span @class(['badge', 'badge-red' => $event->isAdmission()])>{{ $event->isAdmission() ? 'ADMISSION' : 'EVENT' }}</span></td>
                        <td>
                            {{ $event->text_en }}
                            @if ($event->link)<br><small class="muted">🔗 {{ $event->link }}</small>@endif
                        </td>
                        <td>{{ AcademicEvent::LEVELS[$event->level] ?? $event->level }}</td>
                        <td class="nowrap">
                            {{ $event->from_date->format('d M Y') }}
                            @if ($event->to_date) – {{ $event->to_date->format('d M Y') }} @endif
                        </td>
                        <td><span class="badge status-{{ strtolower($event->status()) }}">{{ $event->status() }}</span></td>
                        <td>
                            @if ($event->show_online)<span class="badge">Online Admission</span>@endif
                            @if ($event->show_notice)<span class="badge">Notice Board</span>@endif
                            @if ($event->show_dates)<span class="badge">Important Dates</span>@endif
                            @unless ($event->active)<br><small class="muted">Hidden</small>@endunless
                        </td>
                        <td class="nowrap">
                            <a class="btn btn-sm" href="{{ route('admin.events.index', ['type' => $event->category, 'edit' => $event->id]) }}">Edit</a>
                            <form method="POST" action="{{ route('admin.events.toggle', $event) }}" class="inline">
                                @csrf @method('PATCH')
                                <button type="submit" class="btn btn-sm btn-muted">{{ $event->active ? 'Hide' : 'Show' }}</button>
                            </form>
                            <form method="POST" action="{{ route('admin.events.destroy', $event) }}" class="inline" data-confirm="Delete this item?">
                                @csrf @method('DELETE')
                                <button type="submit" class="btn btn-sm btn-danger">Delete</button>
                            </form>
                        </td>
                    </tr>
                @empty
                    <tr><td colspan="7" class="muted">Nothing added yet.</td></tr>
                @endforelse
            </tbody>
        </table>
        <div class="pagination">{{ $events->links() }}</div>
    </section>
@endsection


{{--
|--------------------------------------------------------------------------
| Admin: Notices (general, non-admission)
|--------------------------------------------------------------------------
| Controller: App\Http\Controllers\Admin\NoticeController
| Notices appear on the home-page Notice Board from their notice date and
| disappear after "Hide after" (still reachable through the archive picker).
--}}
@extends('layouts.admin')

@section('title', 'Notice Board')

@php
    $isWebLink = fn ($link) => $link && preg_match('#^https?:#', $link);
@endphp

@section('content')
    <section class="card">
        <h1 class="card-title">{{ $editing ? 'Edit notice' : 'Add a notice' }}</h1>
        <p class="hint">General notices appear on the <b>Notice Board</b> and in the <b>Latest</b> ticker.
            Admission announcements ticked for "Notice Board" also appear there – they are added and edited under <b>Online Admission</b>.</p>

        <form method="POST" enctype="multipart/form-data"
              action="{{ $editing ? route('admin.notices.update', $editing) : route('admin.notices.store') }}">
            @csrf
            @if ($editing) @method('PUT') @endif

            <div class="form-grid">
                <div class="col-half">
                    <label class="label" for="notice_date">Notice date *</label>
                    <input type="date" id="notice_date" name="notice_date" required
                           value="{{ old('notice_date', $editing?->notice_date?->toDateString() ?? now()->toDateString()) }}">
                </div>
                <div class="col-half">
                    <label class="label" for="expires_on">Hide after (optional)</label>
                    <input type="date" id="expires_on" name="expires_on" value="{{ old('expires_on', $editing?->expires_on?->toDateString()) }}">
                </div>

                <div class="col-full">
                    <label class="label" for="text_en">Notice text (English) *</label>
                    <textarea id="text_en" name="text_en" required>{{ old('text_en', $editing?->text_en) }}</textarea>
                </div>
                <div class="col-half">
                    <label class="label" for="text_mr">Notice text (मराठी)</label>
                    <textarea id="text_mr" name="text_mr">{{ old('text_mr', $editing?->text_mr) }}</textarea>
                </div>
                <div class="col-half">
                    <label class="label" for="text_hi">Notice text (हिंदी)</label>
                    <textarea id="text_hi" name="text_hi">{{ old('text_hi', $editing?->text_hi) }}</textarea>
                </div>

                <div class="col-half">
                    <label class="label" for="link">Link (optional)</label>
                    <input id="link" name="link" placeholder="https://..." value="{{ old('link', $isWebLink($editing?->link) ? $editing->link : '') }}">
                </div>
                <div class="col-half">
                    <label class="label" for="pdf">or upload PDF (optional)</label>
                    <input type="file" id="pdf" name="pdf" accept="application/pdf">
                </div>

                <div class="col-half">
                    <label class="check"><input type="checkbox" name="pinned" value="1" @checked(old('pinned', $editing?->pinned))> Pin on top</label>
                </div>
                <div class="col-half actions">
                    @if ($editing)
                        <a class="btn btn-muted" href="{{ route('admin.notices.index') }}">Cancel</a>
                    @endif
                    <button type="submit" class="btn">{{ $editing ? 'Save changes' : 'Publish notice' }}</button>
                </div>
            </div>
        </form>
    </section>

    <section class="card">
        <h2 class="card-title">All notices</h2>
        <table class="table">
            <thead>
                <tr><th>Date</th><th>Notice</th><th>Status</th><th></th></tr>
            </thead>
            <tbody>
                @forelse ($notices as $notice)
                    <tr @class(['is-hidden' => ! $notice->active])>
                        <td class="nowrap">
                            {{ $notice->notice_date->format('d M Y') }}
                            @if ($notice->pinned)<br><span class="badge">PINNED</span>@endif
                        </td>
                        <td>
                            {{ $notice->text_en }}
                            @if ($notice->link)<br><small class="muted">🔗 {{ $notice->link }}</small>@endif
                        </td>
                        <td>
                            {{ $notice->active ? 'Shown' : 'Hidden' }}
                            @if ($notice->notice_date->isFuture())<br><small class="muted">Appears on {{ $notice->notice_date->format('d M') }}</small>@endif
                            @if ($notice->expires_on)<br><small class="muted">Hides after {{ $notice->expires_on->format('d M') }}</small>@endif
                        </td>
                        <td class="nowrap">
                            <a class="btn btn-sm" href="{{ route('admin.notices.index', ['edit' => $notice->id]) }}">Edit</a>
                            <form method="POST" action="{{ route('admin.notices.toggle', $notice) }}" class="inline">
                                @csrf @method('PATCH')
                                <button type="submit" class="btn btn-sm btn-muted">{{ $notice->active ? 'Hide' : 'Show' }}</button>
                            </form>
                            <form method="POST" action="{{ route('admin.notices.destroy', $notice) }}" class="inline" data-confirm="Delete this notice?">
                                @csrf @method('DELETE')
                                <button type="submit" class="btn btn-sm btn-danger">Delete</button>
                            </form>
                        </td>
                    </tr>
                @empty
                    <tr><td colspan="4" class="muted">No notices yet.</td></tr>
                @endforelse
            </tbody>
        </table>
        <div class="pagination">{{ $notices->links() }}</div>
    </section>
@endsection


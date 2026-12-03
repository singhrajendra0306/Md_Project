{{--
| Admin: Activity log (/admin/activity) – Admin / Super Admin only.
| Controller: App\Http\Controllers\Admin\ActivityLogController
| Written by App\Models\ActivityLog::record() and App\Models\Concerns\LogsActivity.
--}}
@extends('layouts.admin')

@section('title', 'Activity log')

@section('content')
    <section class="card">
        <h1 class="card-title">Activity log</h1>
        <p class="hint">Every add, change and delete in the admin area, plus logins, failed logins and lock-outs. Newest first. Entries cannot be edited or removed here.</p>

        <form method="GET" class="inline-form">
            <select name="section" onchange="this.form.submit()">
                <option value="">All sections</option>
                @foreach ($sections as $s)<option value="{{ $s }}" @selected(request('section') === $s)>{{ $s }}</option>@endforeach
            </select>
            <select name="user" onchange="this.form.submit()">
                <option value="">All users</option>
                @foreach ($users as $id => $name)<option value="{{ $id }}" @selected((string) request('user') === (string) $id)>{{ $name }}</option>@endforeach
            </select>
            <select name="action" onchange="this.form.submit()">
                <option value="">All actions</option>
                @foreach (\App\Models\ActivityLog::ACTIONS as $value => $label)<option value="{{ $value }}" @selected(request('action') === $value)>{{ $label }}</option>@endforeach
            </select>
            @if (request()->hasAny(['section', 'user', 'action']))<a class="btn btn-sm btn-muted" href="{{ route('admin.activity') }}">Clear</a>@endif
        </form>

        <table class="table">
            <thead><tr><th>When</th><th>Who</th><th>Action</th><th>Section</th><th>What</th><th>IP</th></tr></thead>
            <tbody>
                @forelse ($logs as $log)
                    <tr>
                        <td class="nowrap">{{ $log->created_at?->timezone(config('app.timezone'))->format('d M Y, H:i') }}</td>
                        <td>{{ $log->user_name ?? '—' }}</td>
                        <td><span @class(['badge', 'badge-red' => in_array($log->action, ['deleted', 'login_failed', 'login_locked'], true)])>{{ $log->actionLabel() }}</span></td>
                        <td>{{ $log->section }}</td>
                        <td>{{ $log->summary }}</td>
                        <td class="nowrap"><small class="muted">{{ $log->ip }}</small></td>
                    </tr>
                @empty
                    <tr><td colspan="6" class="muted">Nothing recorded yet.</td></tr>
                @endforelse
            </tbody>
        </table>
        <div class="pagination">{{ $logs->links() }}</div>
    </section>
@endsection

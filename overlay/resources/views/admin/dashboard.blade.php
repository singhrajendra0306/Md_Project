{{--
| Admin: Dashboard (/admin) – one card per section the user may manage.
| Controller: App\Http\Controllers\Admin\DashboardController
--}}
@extends('layouts.admin')

@section('title', 'Dashboard')

@section('content')
    <section class="card">
        <h1 class="card-title">Welcome, {{ auth()->user()->name }}</h1>
        <p class="hint">
            You are logged in as <b>{{ auth()->user()->roleLabel() }}</b>.
            @if (auth()->user()->isAdminOrAbove())
                You can manage every section and add users.
            @else
                You can manage only the sections below. Ask your Admin if you need more.
            @endif
            Not sure where something appears on the website? See <a href="{{ route('admin.help') }}">How it works</a>.
        </p>
    </section>

    <div class="tiles">
        @forelse ($items as $item)
            <a class="tile" href="{{ $item['url'] }}">
                <b>{{ $item['label'] }}</b>
                <span>{{ $item['description'] }}</span>
            </a>
        @empty
            <p class="muted">No section has been given to you yet. Ask your Admin.</p>
        @endforelse
    </div>
@endsection

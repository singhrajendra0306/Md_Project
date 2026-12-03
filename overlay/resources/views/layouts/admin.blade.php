{{--
|--------------------------------------------------------------------------
| Layout: admin area (/admin/…)
|--------------------------------------------------------------------------
| Menu: built from App\Support\AdminMenu – a person sees only the screens
| he has permission for (permissions: App\Support\Permissions).
| Pages put their content in @section('content').
--}}
@php
    $me = auth()->user();
    // Until a new user sets his own password, no menu is shown (EnsurePasswordChanged)
    $menu = $me->must_change_password ? [] : \App\Support\AdminMenu::for($me);
@endphp
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <meta name="robots" content="noindex, nofollow">
    <title>@yield('title', 'Admin') – {{ config('portal.college.name') }}</title>
    <link rel="stylesheet" href="{{ asset('css/admin.css') }}?v={{ config('portal.asset_version') }}">
</head>
<body>
    <header class="admin-header">
        <div class="admin-wrap">
            <a href="{{ route('admin.dashboard') }}" class="admin-brand">{{ config('portal.college.name') }} – Admin</a>
            <div class="admin-user">
                <span>{{ $me->name }} <span class="badge">{{ $me->roleLabel() }}</span></span>
                <a href="{{ route('portal.home') }}" target="_blank" rel="noopener">View website ↗</a>
                @unless ($me->must_change_password)<a href="{{ route('admin.account') }}">My account</a>@endunless
                <form method="POST" action="{{ route('logout') }}" class="inline">
                    @csrf
                    <button type="submit" class="link-button">Log out</button>
                </form>
            </div>
        </div>
    </header>

    <div class="admin-wrap admin-body">
        @unless ($me->must_change_password)
        <nav class="admin-side" aria-label="Admin menu">
            <a href="{{ route('admin.dashboard') }}" @class(['active' => request()->routeIs('admin.dashboard')])>Dashboard</a>
            @foreach ($menu as $item)
                <a href="{{ $item['url'] }}" @class(['active' => request()->fullUrlIs($item['url']) || request()->fullUrlIs($item['url'] . '&*') || request()->fullUrlIs($item['url'] . '?*')])>{{ $item['label'] }}</a>
            @endforeach
            <a href="{{ route('admin.help') }}" @class(['active' => request()->routeIs('admin.help')])>How it works</a>
        </nav>
        @endunless

        <main class="admin-main">
            @if (session('status'))
                <div class="alert alert-success">{{ session('status') }}</div>
            @endif

            @if ($errors->any())
                <div class="alert alert-error">
                    <ul>
                        @foreach ($errors->all() as $error)
                            <li>{{ $error }}</li>
                        @endforeach
                    </ul>
                </div>
            @endif

            @yield('content')
        </main>
    </div>

    <script src="{{ asset('js/admin.js') }}?v={{ config('portal.asset_version') }}"></script>
    @stack('scripts')
</body>
</html>

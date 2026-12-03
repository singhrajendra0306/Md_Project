{{--
|--------------------------------------------------------------------------
| Layout: public admission portal
|--------------------------------------------------------------------------
| Shared <head>, stylesheets and scripts for the public pages.
| Page content is placed in @section('content').
|
| Assets (all under /public):
|   css/portal.css        – every style used by the public pages
|   js/portal-lang.js     – UI text in English / मराठी / हिंदी
|   js/portal-icons.js    – inline SVG icons
|   js/portal.js          – page behaviour (reads window.PORTAL)
|   js/cookie-notice.js   – cookie notice at the bottom (partials/cookie-notice)
--}}
<!DOCTYPE html>
<html lang="{{ config('portal.default_language', 'en') }}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <title>@yield('title', config('portal.college.portal_title'))</title>
    <meta name="description" content="@yield('description', config('portal.college.meta_description'))">
    <meta name="theme-color" content="#0b2e59">
    <link rel="icon" href="{{ config('portal.images.logo') }}">

    {{-- Fonts: Latin + Devanagari (Marathi / Hindi) --}}
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Merriweather:wght@700;900&family=Source+Sans+3:wght@400;600;700&family=Noto+Sans+Devanagari:wght@400;600;700&family=Noto+Serif+Devanagari:wght@700&display=swap" rel="stylesheet">

    <link rel="stylesheet" href="{{ asset('css/portal.css') }}?v={{ config('portal.asset_version') }}">
    @stack('styles')
</head>
<body>

    @yield('content')

    @include('portal.partials.cookie-notice')

    @stack('before-scripts')
    <script src="{{ asset('js/portal-lang.js') }}?v={{ config('portal.asset_version') }}"></script>
    <script src="{{ asset('js/portal-icons.js') }}?v={{ config('portal.asset_version') }}"></script>
    <script src="{{ asset('js/portal.js') }}?v={{ config('portal.asset_version') }}"></script>
    <script src="{{ asset('js/cookie-notice.js') }}?v={{ config('portal.asset_version') }}"></script>
    @stack('scripts')
</body>
</html>

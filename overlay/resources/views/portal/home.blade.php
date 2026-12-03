{{--
|--------------------------------------------------------------------------
| Page: Admission portal home
|--------------------------------------------------------------------------
| Controller : App\Http\Controllers\PortalController@index
| Data       : $portal (array) – built by App\Services\PortalDataService
|              and handed to the browser as window.PORTAL.
|
| The page is assembled from small partials in resources/views/portal/partials.
| Most labels carry a data-t="key" attribute; public/js/portal.js fills them
| in the visitor's chosen language.
--}}
@extends('layouts.portal')

@section('content')
    @include('portal.partials.top-bar')
    @include('portal.partials.masthead')
    @include('portal.partials.navigation')
    @include('portal.partials.ticker')

    <main class="w" id="top">
        {{-- Top grid: 5 boxes arranged in two even rows (see .cols in portal.css) --}}
        <div class="cols">
            @include('portal.partials.admission-box')
            @include('portal.partials.help-desk')
            @include('portal.partials.notice-board')
            @include('portal.partials.important-dates')
            @include('portal.partials.student-login')
        </div>

        @include('portal.partials.admission-process')
        @include('portal.partials.fee-structure')
        @include('portal.partials.instructions')
        @include('portal.partials.faq')
    </main>

    @include('portal.partials.footer')
    @include('portal.partials.dialogs')
@endsection

@push('before-scripts')
    {{-- Page data for public/js/portal.js (escaped safely by @json) --}}
    <script>
        window.PORTAL = @json($portal);
    </script>
@endpush

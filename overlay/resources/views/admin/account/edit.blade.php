{{--
| Admin: My account (/admin/account) – change own name / mobile number / password.
| Controller: App\Http\Controllers\Admin\AccountController
--}}
@extends('layouts.admin')

@section('title', 'My account')

@section('content')
    <section class="card">
        <h1 class="card-title">My account</h1>
        <form method="POST" action="{{ route('admin.account.update') }}" autocomplete="off">
            @csrf @method('PUT')
            <div class="form-grid">
                <div class="col-half">
                    <label class="label" for="name">Name *</label>
                    <input id="name" name="name" required value="{{ old('name', auth()->user()->name) }}">
                </div>
                <div class="col-half">
                    <span class="label">E-mail (login)</span>
                    <input disabled value="{{ auth()->user()->email }}">
                </div>
                <div class="col-half">
                    <label class="label" for="phone">Mobile number (optional – can be used to log in)</label>
                    <input type="tel" id="phone" name="phone" inputmode="numeric" maxlength="16" placeholder="10 digits, e.g. 9876543210" value="{{ old('phone', auth()->user()->phone) }}">
                </div>
                <div class="col-half"></div>
                <div class="col-half">
                    <label class="label" for="password">New password (leave empty to keep)</label>
                    <input type="password" id="password" name="password" maxlength="{{ \App\Support\PasswordPolicy::MAX }}" autocomplete="new-password" data-password-policy>
                </div>
                <div class="col-half">
                    <label class="label" for="password_confirmation">New password again</label>
                    <input type="password" id="password_confirmation" name="password_confirmation" maxlength="{{ \App\Support\PasswordPolicy::MAX }}" autocomplete="new-password" data-password-confirm>
                </div>
                <div class="col-half">
                    <label class="label" for="current_password">Current password * (to confirm it is you)</label>
                    <input type="password" id="current_password" name="current_password" required autocomplete="current-password">
                </div>
                <div class="col-full actions">
                    <button type="submit" class="btn">Save</button>
                </div>
            </div>
        </form>
    </section>
@endsection

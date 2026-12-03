{{--
| Admin: Set your own password (/admin/set-password)
| Shown after the first login, or after an Admin reset the password.
| Controller: App\Http\Controllers\Admin\FirstPasswordController
| Rule: App\Support\PasswordPolicy (checked live by public/js/admin.js)
--}}
@extends('layouts.admin')

@section('title', 'Set your password')

@section('content')
    <section class="card narrow-card">
        <h1 class="card-title">Set your own password</h1>
        <p class="hint">Welcome, {{ auth()->user()->name }}. The password you used was set by your Admin. For your security, choose your own password now – nobody else will know it. You can change it later under "My account".</p>

        <form method="POST" action="{{ route('admin.password.first.update') }}" autocomplete="off">
            @csrf @method('PUT')
            <label class="label" for="password">New password *</label>
            <input type="password" id="password" name="password" required maxlength="{{ \App\Support\PasswordPolicy::MAX }}" autocomplete="new-password" data-password-policy>
            <label class="label" for="password_confirmation">New password again *</label>
            <input type="password" id="password_confirmation" name="password_confirmation" required maxlength="{{ \App\Support\PasswordPolicy::MAX }}" autocomplete="new-password" data-password-confirm>
            <div class="actions">
                <button type="submit" class="btn">Save my password</button>
            </div>
        </form>
    </section>
@endsection

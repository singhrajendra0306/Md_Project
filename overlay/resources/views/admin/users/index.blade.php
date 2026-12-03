{{--
|--------------------------------------------------------------------------
| Admin: Users (/admin/users) – Admin / Super Admin only
|--------------------------------------------------------------------------
| Controller : App\Http\Controllers\Admin\UserController
| Tick boxes : App\Support\Permissions::MODULES (add a module there and its
|              boxes appear here automatically)
| Rules      : App\Models\User::canManageUser() / assignableRoles()
--}}
@extends('layouts.admin')

@section('title', 'Users')

@php
    use App\Models\User;
    $me = auth()->user();
    $role = old('role', $editing?->role ?? User::ROLE_USER);
    $ticked = old('permissions', $editing?->permissions ?? []);
@endphp

@section('content')
    <section class="card">
        <h1 class="card-title">{{ $editing ? 'Edit user – ' . $editing->email : 'Add a user' }}</h1>
        <p class="hint">
            @if ($me->isSuperAdmin())
                <b>Super Admin</b> = developer working under the owner: everything + can add Super Admins, Admins and Users.
            @endif
            <b>Admin</b> = every section + can add users. <b>User</b> = only the sections you tick.
            @unless ($me->isSuperAdmin()) Only a Super Admin can create Admins. @endunless
        </p>

        <form method="POST" action="{{ $editing ? route('admin.users.update', $editing) : route('admin.users.store') }}" autocomplete="off">
            @csrf
            @if ($editing) @method('PUT') @endif

            <div class="form-grid">
                <div class="col-half">
                    <label class="label" for="name">Full name *</label>
                    <input id="name" name="name" required value="{{ old('name', $editing?->name) }}">
                </div>
                <div class="col-half">
                    <label class="label" for="email">E-mail (used to log in) *</label>
                    <input type="email" id="email" name="email" required value="{{ old('email', $editing?->email) }}">
                </div>
                <div class="col-half">
                    <label class="label" for="phone">Mobile number (optional – can also be used to log in)</label>
                    <input type="tel" id="phone" name="phone" inputmode="numeric" maxlength="16" placeholder="10 digits, e.g. 9876543210" value="{{ old('phone', $editing?->phone) }}">
                </div>
                <div class="col-half"></div>
                <div class="col-half">
                    <label class="label" for="password">{{ $editing ? 'New password (leave empty to keep)' : 'Password *' }}</label>
                    <input type="password" id="password" name="password" @required(! $editing) maxlength="{{ \App\Support\PasswordPolicy::MAX }}" autocomplete="new-password" data-password-policy>
                    <p class="hint">This is a <b>temporary</b> password: the user must set his own password at his first login.</p>
                </div>
                <div class="col-half">
                    <label class="label" for="password_confirmation">Password again</label>
                    <input type="password" id="password_confirmation" name="password_confirmation" @required(! $editing) maxlength="{{ \App\Support\PasswordPolicy::MAX }}" autocomplete="new-password" data-password-confirm>
                </div>

                <div class="col-full">
                    <span class="label">Role *</span>
                    <div class="segmented" id="userRole">
                        @foreach ($roles as $value => $label)
                            <label><input type="radio" name="role" value="{{ $value }}" @checked($role === $value)> {{ $label }}</label>
                        @endforeach
                    </div>
                </div>

                <div class="col-full panel" id="permissionBoxes">
                    <span class="label">What may this user change? (tick one or more)</span>
                    @foreach ($modules as $module)
                        <fieldset class="perm-module">
                            <legend>{{ $module['label'] }}</legend>
                            @foreach ($module['permissions'] as $key => [$label, $description])
                                <label class="check perm">
                                    <input type="checkbox" name="permissions[]" value="{{ $key }}" @checked(in_array($key, $ticked, true))>
                                    <span><b>{{ $label }}</b><small>{{ $description }}</small></span>
                                </label>
                            @endforeach
                        </fieldset>
                    @endforeach
                </div>
                <p class="col-full hint" id="adminNote" hidden>An Admin automatically has every section and can add users – no ticks needed.</p>
                <p class="col-full hint" id="superAdminNote" hidden><b>Super Admin</b> gets full control, including adding other Super Admins. Give it only to developers you trust. He cannot edit or disable the owner.</p>

                <div class="col-full actions">
                    @if ($editing)
                        <a class="btn btn-muted" href="{{ route('admin.users.index') }}">Cancel</a>
                    @endif
                    <button type="submit" class="btn">{{ $editing ? 'Save changes' : 'Create user' }}</button>
                </div>
            </div>
        </form>
    </section>

    <section class="card">
        <h2 class="card-title">All users</h2>
        <table class="table">
            <thead>
                <tr><th>Name</th><th>E-mail / Mobile</th><th>Role</th><th>May change</th><th>Last login</th><th></th></tr>
            </thead>
            <tbody>
                @foreach ($users as $user)
                    <tr @class(['is-hidden' => ! $user->active])>
                        <td>{{ $user->name }} @if ($user->id === $me->id)<small class="muted">(you)</small>@endif</td>
                        <td>{{ $user->email }}@if ($user->phone)<br><small class="muted">{{ $user->phone }}</small>@endif</td>
                        <td><span @class(['badge', 'badge-red' => $user->isSuperAdmin()])>{{ $user->roleLabel() }}</span>@if ($user->isOwner()) <span class="badge badge-red">Owner</span>@endif</td>
                        <td>
                            @forelse ($user->permissionLabels() as $label)
                                <span class="badge">{{ $label }}</span>
                            @empty
                                <span class="muted">Nothing yet</span>
                            @endforelse
                            @unless ($user->active)<br><small class="muted">Disabled – cannot log in</small>@endunless
                        </td>
                        <td class="nowrap">{{ $user->last_login_at?->format('d M Y, H:i') ?? '—' }}@if ($user->must_change_password)<br><small class="muted">Must set own password at next login</small>@endif</td>
                        <td class="nowrap">
                            @if ($me->canManageUser($user))
                                <a class="btn btn-sm" href="{{ route('admin.users.index', ['edit' => $user->id]) }}">Edit</a>
                                <form method="POST" action="{{ route('admin.users.toggle', $user) }}" class="inline"
                                      data-confirm="{{ $user->active ? 'Disable this user? They will not be able to log in.' : 'Enable this user again?' }}">
                                    @csrf @method('PATCH')
                                    <button type="submit" class="btn btn-sm {{ $user->active ? 'btn-danger' : 'btn-muted' }}">{{ $user->active ? 'Disable' : 'Enable' }}</button>
                                </form>
                            @endif
                        </td>
                    </tr>
                @endforeach
            </tbody>
        </table>
    </section>
@endsection

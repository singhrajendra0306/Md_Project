<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Support\PasswordPolicy;
use App\Support\Phone;
use App\Support\Permissions;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\View\View;

/**
 * Admin: Users  (/admin/users, permission manage_users = Admin / Super Admin)
 *
 * Rules (enforced here AND in App\Models\User::canManageUser):
 *   Super Admin → creates Super Admins (developers), Admins and Users;
 *                 edits / disables anybody except himself and the owner.
 *   Admin       → creates Users only, edits / disables Users only.
 *                 The Super Admin / Admin options are never shown to him.
 *   Nobody can edit or disable the owner (main Super Admin, users.is_owner).
 *   Users get exactly the permissions ticked; Admins and Super Admins have all.
 *
 * Nobody is deleted – "Disable" stops the login and keeps the history.
 * A password typed here is TEMPORARY: the user must set his own at the next
 * login (users.must_change_password, see EnsurePasswordChanged).
 * Password rule: App\Support\PasswordPolicy.
 * Mobile number (optional, unique, can be used to log in): App\Support\Phone.
 */
class UserController extends Controller
{
    public function index(Request $request): View
    {
        $me = $request->user();
        $editing = $request->filled('edit') ? User::find($request->integer('edit')) : null;
        if ($editing && ! $me->canManageUser($editing)) {
            $editing = null;
        }

        return view('admin.users.index', [
            'users'   => User::orderByRaw("FIELD(role, 'super_admin', 'admin', 'user')")->orderBy('name')->get(),
            'editing' => $editing,
            'roles'   => $me->assignableRoles(),
            'modules' => Permissions::MODULES,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $this->validated($request);
        $data['must_change_password'] = true;   // user must set his own password at first login
        User::create($data);

        return redirect()->route('admin.users.index')->with('status', "User {$data['email']} created. Give them the e-mail and this temporary password – they must set their own password at first login.");
    }

    public function update(Request $request, User $user): RedirectResponse
    {
        abort_unless($request->user()->canManageUser($user), 403, 'You cannot edit this user.');

        $data = $this->validated($request, $user);
        if (empty($data['password'])) {
            unset($data['password']);   // keep the current password
        } else {
            $data['must_change_password'] = true;   // password reset by Admin → user sets his own at next login
        }
        $user->update($data);

        return redirect()->route('admin.users.index')->with('status', "User {$user->email} updated.");
    }

    /** Enable / disable login (nothing is deleted). */
    public function toggle(Request $request, User $user): RedirectResponse
    {
        abort_unless($request->user()->canManageUser($user), 403, 'You cannot change this user.');
        $user->update(['active' => ! $user->active]);

        return back()->with('status', $user->active ? "{$user->email} can log in again." : "{$user->email} is disabled and cannot log in.");
    }

    private function validated(Request $request, ?User $user = null): array
    {
        $roles = array_keys($request->user()->assignableRoles());

        // "+91 98765 43210" → "9876543210" before checking it
        $request->merge(['phone' => Phone::normalize($request->input('phone'))]);

        $data = $request->validate([
            'name'          => ['required', 'string', 'max:100'],
            'email'         => ['required', 'email', 'max:255', Rule::unique('users', 'email')->ignore($user?->id)],
            'phone'         => ['nullable', 'regex:' . Phone::PATTERN, Rule::unique('users', 'phone')->ignore($user?->id)],
            'role'          => ['required', Rule::in($roles)],
            'password'      => array_merge([$user ? 'nullable' : 'required', 'confirmed'], PasswordPolicy::rules()),
            'permissions'   => ['array'],
            'permissions.*' => [Rule::in(Permissions::keys())],
        ], [
            'role.in'      => 'You are not allowed to give this role.',
            'phone.regex'  => 'Enter a 10-digit mobile number (starting with 6, 7, 8 or 9).',
            'phone.unique' => 'This mobile number is already used by another user.',
        ] + PasswordPolicy::messages());

        // Admins / Super Admins have every permission automatically – store only for role "user".
        $data['permissions'] = $data['role'] === User::ROLE_USER
            ? array_values(array_unique($data['permissions'] ?? []))
            : [];

        return $data;
    }
}

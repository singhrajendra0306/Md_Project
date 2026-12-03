<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use App\Support\PasswordPolicy;
use App\Support\Phone;
use Illuminate\Validation\Rule;
use Illuminate\View\View;

/**
 * /admin/account – every user can change his own name, mobile number and password.
 * The current password is always required, so nobody can change these on an
 * unattended PC. Mobile rule: App\Support\Phone (also used to log in).
 */
class AccountController extends Controller
{
    public function edit(): View
    {
        return view('admin.account.edit');
    }

    public function update(Request $request): RedirectResponse
    {
        $user = $request->user();

        // "+91 98765 43210" → "9876543210" before checking it
        $request->merge(['phone' => Phone::normalize($request->input('phone'))]);

        $data = $request->validate([
            'name'             => ['required', 'string', 'max:100'],
            'phone'            => ['nullable', 'regex:' . Phone::PATTERN, Rule::unique('users', 'phone')->ignore($user->id)],
            'current_password' => ['required', 'current_password'],
            'password'         => array_merge(['nullable', 'confirmed'], PasswordPolicy::rules()),
        ], [
            'current_password.current_password' => 'Your current password is not correct.',
            'phone.regex'  => 'Enter a 10-digit mobile number (starting with 6, 7, 8 or 9).',
            'phone.unique' => 'This mobile number is already used by another user.',
        ] + PasswordPolicy::messages());

        $user->name  = $data['name'];
        $user->phone = $data['phone'] ?? null;
        if (! empty($data['password'])) {
            $user->password = Hash::make($data['password']);
        }
        $user->save();

        return back()->with('status', 'Your account has been updated.');
    }
}

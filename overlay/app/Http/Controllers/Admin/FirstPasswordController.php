<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Support\PasswordPolicy;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\View\View;

/**
 * /admin/set-password – "Set your own password" after the first login
 * (or after an Admin has reset the password). See EnsurePasswordChanged.
 */
class FirstPasswordController extends Controller
{
    public function show(Request $request): View|RedirectResponse
    {
        if (! $request->user()->must_change_password) {
            return redirect()->route('admin.dashboard');
        }

        return view('admin.account.first-password');
    }

    public function update(Request $request): RedirectResponse
    {
        $user = $request->user();

        $request->validate(
            ['password' => array_merge(['required', 'confirmed'], PasswordPolicy::rules())],
            PasswordPolicy::messages()
        );

        if (Hash::check($request->input('password'), $user->password)) {
            return back()->withErrors(['password' => 'Choose a new password – not the one your Admin gave you.']);
        }

        $user->password = $request->input('password');   // hashed by the model cast
        $user->must_change_password = false;
        $user->save();

        return redirect()->route('admin.dashboard')->with('status', 'Your new password is saved. You can change it any time under "My account".');
    }
}

<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

/**
 * Creates (or resets) the OWNER (main Super Admin) login from .env:
 *   ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD
 * Run: php artisan db:seed --class=AdminUserSeeder --force
 */
class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        $email    = config('mdproject.admin.email');
        $password = config('mdproject.admin.password');

        if (! $email || ! $password) {
            $this->command?->error('Set ADMIN_EMAIL and ADMIN_PASSWORD in .env first.');
            return;
        }

        $user = User::updateOrCreate(
            ['email' => $email],
            [
                'name'     => config('mdproject.admin.name'),
                'password' => Hash::make($password),
                'role'     => User::ROLE_SUPER_ADMIN,
                'active'   => true,
            ]
        );
        // The owner: full rights, nobody (not even other Super Admins) can edit him.
        // is_owner is not mass-assignable, so it is set separately.
        $user->forceFill(['is_owner' => true, 'must_change_password' => false])->save();

        $this->command?->info("Admin login ready: {$email}");
    }
}

<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

/**
 * must_change_password = true → after login the user must set a new password
 * before using anything else. Set when an Admin creates a user or resets his
 * password (App\Http\Controllers\Admin\UserController); cleared by
 * App\Http\Controllers\Admin\FirstPasswordController.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->boolean('must_change_password')->default(false)->after('active');
        });

        // Users that Admins already created (passwords chosen by the Admin)
        // must set their own at the next login. The Super Admin is not affected.
        DB::table('users')->where('role', '!=', 'super_admin')->update(['must_change_password' => true]);
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn('must_change_password');
        });
    }
};

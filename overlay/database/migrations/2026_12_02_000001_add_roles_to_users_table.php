<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

/**
 * Roles and permissions for the admin area.
 * Meaning of each column: App\Models\User and App\Support\Permissions.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('role', 20)->default('user')->after('password');   // super_admin | admin | user
            $table->json('permissions')->nullable()->after('role');            // list of permission keys (role = user)
            $table->boolean('active')->default(true)->after('permissions');    // false = cannot log in
            $table->timestamp('last_login_at')->nullable()->after('active');
        });

        // Accounts that existed before roles were added = the owner's login
        // (created by AdminUserSeeder) → make them Super Admin.
        DB::table('users')->update(['role' => 'super_admin']);
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['role', 'permissions', 'active', 'last_login_at']);
        });
    }
};

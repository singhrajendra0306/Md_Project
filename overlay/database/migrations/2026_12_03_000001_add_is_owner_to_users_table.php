<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

/**
 * is_owner = true marks the MAIN Super Admin (Raj / Saturninfo).
 *
 * Super Admins can now create more Super Admins (the developers working under
 * the owner). The owner account is protected: no other Super Admin can edit,
 * downgrade or disable it. Rules: App\Models\User::canManageUser().
 *
 * The oldest existing Super Admin becomes the owner. AdminUserSeeder also
 * marks the .env ADMIN_EMAIL account as owner.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->boolean('is_owner')->default(false)->after('role');
        });

        $ownerId = DB::table('users')->where('role', 'super_admin')->min('id');
        if ($ownerId) {
            DB::table('users')->where('id', $ownerId)->update(['is_owner' => true]);
        }
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn('is_owner');
        });
    }
};

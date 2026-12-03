<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Activity log: who did what in the admin area, and when.
 * Written by App\Models\ActivityLog::record() and the LogsActivity trait.
 * Shown at /admin/activity (Admin / Super Admin).
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('activity_logs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable();        // who (null = not logged in, e.g. failed login)
            $table->string('user_name')->nullable();         // name at that moment (kept even if the user is renamed)
            $table->string('action', 30);                    // created | updated | deleted | login | login_failed | login_locked | logout
            $table->string('section', 60);                   // e.g. "Notice Board", "Users"
            $table->unsignedBigInteger('record_id')->nullable();
            $table->string('summary', 500);                  // short human text, e.g. "Notice: Library open till 7 pm"
            $table->string('ip', 45)->nullable();
            $table->timestamp('created_at')->useCurrent();

            $table->index('created_at');
            $table->index(['section', 'record_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('activity_logs');
    }
};

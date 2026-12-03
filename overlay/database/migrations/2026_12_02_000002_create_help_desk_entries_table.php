<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Help Desk box: one row = one course / service the visitor can pick,
 * with the person to contact for it.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('help_desk_entries', function (Blueprint $table) {
            $table->id();
            $table->string('section', 10);                  // aided | unaided | other  (the 3 buttons)
            $table->string('label');                        // course / service shown in the drop-down
            $table->string('person_name')->nullable();
            $table->string('counter')->nullable();          // e.g. "Ground floor office"
            $table->string('phone')->nullable();
            $table->string('email')->nullable();
            $table->unsignedSmallInteger('sort_order')->default(0);
            $table->boolean('active')->default(true);
            $table->timestamps();

            $table->index(['section', 'sort_order']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('help_desk_entries');
    }
};

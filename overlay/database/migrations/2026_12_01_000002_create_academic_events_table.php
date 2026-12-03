<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Admission announcements and academic events.
 * Managed at /admin/events.
 *
 * category = admission → admin ticks where it appears:
 *            show_online (Online Admission box), show_notice (Notice Board),
 *            show_dates (Important Dates)
 * category = event     → always Important Dates only
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('academic_events', function (Blueprint $table) {
            $table->id();
            $table->string('category', 20);                    // admission | event
            $table->string('text_en');
            $table->string('text_mr')->nullable();
            $table->string('text_hi')->nullable();
            $table->string('level', 10)->default('all');       // all | jr | sr | pg
            $table->string('process_group', 20)->nullable();   // fyjc | fy | pg | existing
            $table->boolean('show_online')->default(false);
            $table->boolean('show_notice')->default(false);
            $table->boolean('show_dates')->default(true);
            $table->date('from_date');
            $table->date('to_date')->nullable();
            $table->date('notice_date')->nullable();           // Notice Board date (default = from_date)
            $table->boolean('pinned')->default(false);
            $table->string('link')->nullable();                // apply link, page or stored PDF path
            $table->boolean('active')->default(true);
            $table->timestamps();

            $table->index(['active', 'category', 'from_date']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('academic_events');
    }
};

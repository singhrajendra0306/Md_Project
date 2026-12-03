<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Fee structure shown on the home page.
 *
 * category   : tab on the page, e.g. "Junior College (Aided)"
 * group_name : collapsible row, e.g. "Commerce"
 * class_name : class / section, e.g. "XI-FYJC-COM"
 * Amounts are whole rupees; 0 is shown as "—".
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('fee_structures', function (Blueprint $table) {
            $table->id();
            $table->string('academic_year', 9);            // e.g. 2026-27
            $table->string('category');
            $table->string('group_name');
            $table->string('class_name');
            $table->unsignedInteger('open_amount')->default(0);
            $table->unsignedInteger('reserved_amount')->default(0);
            $table->unsignedInteger('freeship_amount')->default(0);
            $table->unsignedSmallInteger('sort_order')->default(0);
            $table->timestamps();

            $table->index(['academic_year', 'sort_order']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('fee_structures');
    }
};

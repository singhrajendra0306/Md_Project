<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * General notices shown on the home-page Notice Board.
 * Managed at /admin/notices.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('notices', function (Blueprint $table) {
            $table->id();
            $table->date('notice_date');                 // date printed on the board
            $table->text('text_en');
            $table->text('text_mr')->nullable();
            $table->text('text_hi')->nullable();
            $table->string('link')->nullable();          // web link or stored PDF path
            $table->boolean('pinned')->default(false);   // keep at the top of the board
            $table->boolean('active')->default(true);    // hide without deleting
            $table->date('expires_on')->nullable();      // auto-hide after this date
            $table->timestamps();

            $table->index(['active', 'notice_date']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('notices');
    }
};

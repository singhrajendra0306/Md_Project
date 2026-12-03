<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Simple list content of the home page, in 3 languages.
 *
 *   type          what title / body mean
 *   ------------  --------------------------------------------------------
 *   instruction   title = instruction line           body = (not used)
 *   document      title = document name              body = (not used)
 *   faq           title = question                   body = answer
 *   process       title = step title                 body = step detail
 *                 (process_group = fyjc | fy | pg | existing)
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('portal_contents', function (Blueprint $table) {
            $table->id();
            $table->string('type', 20);
            $table->string('process_group', 20)->nullable();
            $table->text('title_en');
            $table->text('title_mr')->nullable();
            $table->text('title_hi')->nullable();
            $table->text('body_en')->nullable();
            $table->text('body_mr')->nullable();
            $table->text('body_hi')->nullable();
            $table->unsignedSmallInteger('sort_order')->default(0);
            $table->boolean('active')->default(true);
            $table->timestamps();

            $table->index(['type', 'process_group', 'sort_order']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('portal_contents');
    }
};

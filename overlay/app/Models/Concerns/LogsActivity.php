<?php

namespace App\Models\Concerns;

use App\Models\ActivityLog;
use Illuminate\Database\Eloquent\Model;

/**
 * Add to a model to log every add / change / delete made in the admin area.
 *
 *   use LogsActivity;
 *   protected static string $activitySection = 'Notice Board';     // shown in the log
 *   (or a method activitySectionName() when it depends on the record)
 *   protected static array  $activityTitle   = ['text_en'];        // field(s) that describe the record
 *
 * Changed field names are listed for "Changed"; passwords are never written.
 */
trait LogsActivity
{
    /** Fields never mentioned in the log. */
    private static array $activityHidden = ['password', 'remember_token', 'updated_at', 'created_at', 'last_login_at'];

    public static function bootLogsActivity(): void
    {
        static::created(fn (Model $m) => $m->writeActivity('created'));
        static::updated(function (Model $m) {
            $changed = array_diff(array_keys($m->getChanges()), self::$activityHidden);
            if ($changed) {
                $m->writeActivity('updated', ' (changed: ' . implode(', ', $changed) . ')');
            }
        });
        static::deleted(fn (Model $m) => $m->writeActivity('deleted'));
    }

    private function writeActivity(string $action, string $extra = ''): void
    {
        // Only log what people do in the admin area (not seeders / install scripts).
        if (! auth()->check()) {
            return;
        }

        $title = collect(static::$activityTitle ?? [])
            ->map(fn ($field) => $this->{$field})
            ->filter()
            ->implode(' – ');

        $section = method_exists($this, 'activitySectionName')
            ? $this->activitySectionName()
            : (static::$activitySection ?? class_basename($this));

        ActivityLog::record($action, $section, $this->getKey(), ($title ?: '#' . $this->getKey()) . $extra);
    }
}

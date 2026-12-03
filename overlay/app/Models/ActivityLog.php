<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

/**
 * One line of the activity log (/admin/activity).
 *
 *   ActivityLog::record('login', 'Login', $userId, 'Logged in');
 *
 * Content changes are recorded automatically by App\Models\Concerns\LogsActivity.
 * Writing the log never stops the real action: errors here are ignored.
 */
class ActivityLog extends Model
{
    public const UPDATED_AT = null;   // rows are never edited

    protected $fillable = ['user_id', 'user_name', 'action', 'section', 'record_id', 'summary', 'ip'];

    protected $casts = ['created_at' => 'datetime'];

    /** Readable label for each action. */
    public const ACTIONS = [
        'created'      => 'Added',
        'updated'      => 'Changed',
        'deleted'      => 'Deleted',
        'login'        => 'Logged in',
        'login_failed' => 'Failed login',
        'login_locked' => 'Login locked',
        'logout'       => 'Logged out',
    ];

    public static function record(string $action, string $section, ?int $recordId, string $summary): void
    {
        try {
            $user = auth()->user();
            static::create([
                'user_id'   => $user?->id,
                'user_name' => $user?->name,
                'action'    => $action,
                'section'   => $section,
                'record_id' => $recordId,
                'summary'   => Str::limit($summary, 495),
                'ip'        => request()?->ip(),
            ]);
        } catch (\Throwable $e) {
            report($e);   // never block the user because of the log
        }
    }

    public function actionLabel(): string
    {
        return self::ACTIONS[$this->action] ?? $this->action;
    }
}

<?php

namespace App\Models;

use App\Models\Concerns\LogsActivity;
use Illuminate\Database\Eloquent\Model;

/**
 * Key / value settings edited from the admin area.
 *   PortalSetting::read('help_desk_timing', 'default text')
 *   PortalSetting::write('help_desk_timing', '10 am – 5 pm')
 */
class PortalSetting extends Model
{
    use LogsActivity;

    /** Activity log (see Concerns\LogsActivity) */
    protected static string $activitySection = 'Settings';
    protected static array $activityTitle = ['key', 'value'];

    protected $primaryKey = 'key';
    public $incrementing = false;
    protected $keyType = 'string';
    protected $fillable = ['key', 'value'];

    public static function read(string $key, ?string $default = null): ?string
    {
        return static::find($key)?->value ?? $default;
    }

    public static function write(string $key, ?string $value): void
    {
        static::updateOrCreate(['key' => $key], ['value' => $value]);
    }
}

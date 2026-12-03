<?php

namespace App\Models;

use App\Models\Concerns\LogsActivity;
use Illuminate\Database\Eloquent\Model;

/**
 * One course / service in the Help Desk box and whom to contact.
 * Managed at /admin/help-desk (permission: help_desk).
 */
class HelpDeskEntry extends Model
{
    use LogsActivity;

    /** Activity log (see Concerns\LogsActivity) */
    protected static string $activitySection = 'Help Desk';
    protected static array $activityTitle = ['section', 'label'];

    /** The three buttons in the Help Desk box. */
    public const SECTIONS = [
        'aided'   => 'Aided',
        'unaided' => 'Unaided',
        'other'   => 'Other services',
    ];

    protected $fillable = [
        'section', 'label', 'person_name', 'counter', 'phone', 'email', 'sort_order', 'active',
    ];

    protected $casts = [
        'sort_order' => 'integer',
        'active'     => 'boolean',
    ];
}

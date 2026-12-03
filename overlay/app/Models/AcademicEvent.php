<?php

namespace App\Models;

use App\Models\Concerns\LogsActivity;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

/**
 * An admission announcement or academic event.
 *
 * category "admission": admin decides where it appears (show_online,
 *                       show_notice, show_dates).
 * category "event":     always shown in Important Dates only.
 *
 * Status (Upcoming / Ongoing / Completed) is never stored – it is worked
 * out from the dates, see status().
 */
class AcademicEvent extends Model
{
    use LogsActivity;

    /** Activity log (see Concerns\LogsActivity) */
    protected static array $activityTitle = ['text_en'];

    public const CATEGORY_ADMISSION = 'admission';
    public const CATEGORY_EVENT     = 'event';

    /** Class levels used for the Important Dates filter. */
    public const LEVELS = [
        'all' => 'All',
        'jr'  => 'Junior College',
        'sr'  => 'Senior College',
        'pg'  => 'Post Graduate',
    ];

    /** Which step-by-step guide's "Apply" button this admission feeds. */
    public const PROCESS_GROUPS = [
        ''         => '— none —',
        'fyjc'     => 'New 11th (FYJC)',
        'fy'       => 'New First Year Degree',
        'pg'       => 'New PG / Ph.D.',
        'existing' => 'Existing students',
    ];

    protected $fillable = [
        'category', 'text_en', 'text_mr', 'text_hi', 'level', 'process_group',
        'show_online', 'show_notice', 'show_dates',
        'from_date', 'to_date', 'notice_date', 'pinned', 'link', 'active',
    ];

    protected $casts = [
        'from_date'   => 'date',
        'to_date'     => 'date',
        'notice_date' => 'date',
        'show_online' => 'boolean',
        'show_notice' => 'boolean',
        'show_dates'  => 'boolean',
        'pinned'      => 'boolean',
        'active'      => 'boolean',
    ];

    public function isAdmission(): bool
    {
        return $this->category === self::CATEGORY_ADMISSION;
    }

    /** "Upcoming", "Ongoing" or "Completed" based on today's date. */
    public function status(): string
    {
        $today = now()->startOfDay();
        $end   = ($this->to_date ?? $this->from_date)->copy()->endOfDay();

        if ($today->lt($this->from_date)) {
            return 'Upcoming';
        }

        return $today->gt($end) ? 'Completed' : 'Ongoing';
    }

    /** Public URL for the link (uploaded PDFs are stored on the "public" disk). */
    public function publicLink(): string
    {
        if (! $this->link) {
            return '';
        }

        return preg_match('#^(https?:|/|\#)#', $this->link) ? $this->link : Storage::disk('public')->url($this->link);
    }

    /** Shape used by public/js/portal.js. */
    public function toPortalArray(): array
    {
        return [
            'category'   => $this->category,
            'level'      => $this->level,
            'group'      => $this->process_group,
            'show'       => [
                'online' => $this->show_online,
                'notice' => $this->show_notice,
                'dates'  => $this->show_dates,
            ],
            'from'       => $this->from_date->toDateString(),
            'to'         => $this->to_date?->toDateString(),
            'noticeDate' => $this->notice_date?->toDateString(),
            'pinned'     => $this->pinned,
            'link'       => $this->publicLink(),
            'text'       => array_filter([
                'en' => $this->text_en,
                'mr' => $this->text_mr,
                'hi' => $this->text_hi,
            ]),
        ];
    }

    /** Activity log section: depends on the type of entry. */
    public function activitySectionName(): string
    {
        return $this->category === self::CATEGORY_ADMISSION ? 'Online Admission' : 'Important Dates';
    }
}

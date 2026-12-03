<?php

namespace App\Models;

use App\Models\Concerns\LogsActivity;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

/**
 * A general notice on the home-page Notice Board.
 *
 * @property \Illuminate\Support\Carbon      $notice_date
 * @property string                          $text_en
 * @property string|null                     $text_mr
 * @property string|null                     $text_hi
 * @property string|null                     $link
 * @property bool                            $pinned
 * @property bool                            $active
 * @property \Illuminate\Support\Carbon|null $expires_on
 */
class Notice extends Model
{
    use LogsActivity;

    /** Activity log (see Concerns\LogsActivity) */
    protected static string $activitySection = 'Notice Board';
    protected static array $activityTitle = ['text_en'];

    protected $fillable = [
        'notice_date', 'text_en', 'text_mr', 'text_hi',
        'link', 'pinned', 'active', 'expires_on',
    ];

    protected $casts = [
        'notice_date' => 'date',
        'expires_on'  => 'date',
        'pinned'      => 'boolean',
        'active'      => 'boolean',
    ];

    /**
     * Notices that should be on the board today:
     * active, already dated (future-dated ones appear on their date)
     * and not past their "hide after" date. Pinned first, newest next.
     */
    public function scopeVisible(Builder $query): Builder
    {
        $today = now()->toDateString();

        return $query->where('active', true)
            ->whereDate('notice_date', '<=', $today)
            ->where(fn (Builder $q) => $q->whereNull('expires_on')->orWhereDate('expires_on', '>=', $today))
            ->orderByDesc('pinned')
            ->orderByDesc('notice_date')
            ->orderByDesc('id');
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
            'date'   => $this->notice_date->toDateString(),
            'pinned' => $this->pinned,
            'link'   => $this->publicLink(),
            'text'   => array_filter([
                'en' => $this->text_en,
                'mr' => $this->text_mr,
                'hi' => $this->text_hi,
            ]),
        ];
    }
}

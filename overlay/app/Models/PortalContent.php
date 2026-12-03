<?php

namespace App\Models;

use App\Models\Concerns\LogsActivity;
use Illuminate\Database\Eloquent\Model;

/**
 * List content of the home page in 3 languages:
 * Important Instructions, Documents Required, FAQ and Admission Process steps.
 * Table layout: database/migrations/2026_12_02_000003_create_portal_contents_table.php
 */
class PortalContent extends Model
{
    use LogsActivity;

    /** Activity log (see Concerns\LogsActivity) */
    protected static array $activityTitle = ['process_group', 'title_en'];

    /**
     * type => [screen title, permission key, has body?, title label, body label]
     * Used by Admin\PortalContentController and its view.
     */
    public const TYPES = [
        'process'     => ['Admission Process',        'admission_process', true,  'Step title',  'Step detail'],
        'instruction' => ['Important Instructions',   'instructions',      false, 'Instruction', null],
        'document'    => ['Documents Required',       'documents',         false, 'Document',    null],
        'faq'         => ['Frequently Asked Questions', 'faq',             true,  'Question',    'Answer'],
    ];

    /** The four process-guide cards on the home page. */
    public const PROCESS_GROUPS = [
        'fyjc'     => 'New 11th (FYJC)',
        'fy'       => 'New First Year Degree',
        'pg'       => 'New PG / Ph.D.',
        'existing' => 'Existing students',
    ];

    protected $fillable = [
        'type', 'process_group',
        'title_en', 'title_mr', 'title_hi',
        'body_en', 'body_mr', 'body_hi',
        'sort_order', 'active',
    ];

    protected $casts = [
        'sort_order' => 'integer',
        'active'     => 'boolean',
    ];

    /** Title in a language, falling back to English. */
    public function title(string $lang): string
    {
        return (string) ($this->{'title_' . $lang} ?: $this->title_en);
    }

    /** Body in a language, falling back to English. */
    public function body(string $lang): string
    {
        return (string) ($this->{'body_' . $lang} ?: $this->body_en);
    }

    /** Activity log section, e.g. "FAQ" or "Admission Process". */
    public function activitySectionName(): string
    {
        return self::TYPES[$this->type][0] ?? 'Home page content';
    }
}

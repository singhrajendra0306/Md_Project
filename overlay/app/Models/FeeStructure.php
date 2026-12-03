<?php

namespace App\Models;

use App\Models\Concerns\LogsActivity;
use Illuminate\Database\Eloquent\Model;

/**
 * One class row of the fee structure.
 * Rows are grouped on the page by category → group_name.
 */
class FeeStructure extends Model
{
    use LogsActivity;

    /** Activity log (see Concerns\LogsActivity) */
    protected static string $activitySection = 'Fee Structure';
    protected static array $activityTitle = ['academic_year', 'category', 'class_name'];

    protected $fillable = [
        'academic_year', 'category', 'group_name', 'class_name',
        'open_amount', 'reserved_amount', 'freeship_amount', 'sort_order',
    ];

    protected $casts = [
        'open_amount'     => 'integer',
        'reserved_amount' => 'integer',
        'freeship_amount' => 'integer',
        'sort_order'      => 'integer',
    ];
}

<?php

namespace App\Support;

use App\Models\User;

/**
 * Admin menu and dashboard cards.
 *
 * Each entry: permission key → screen. A person sees only the entries whose
 * permission he has (Admin / Super Admin see all).
 * When a new module is added (see App\Support\Permissions), add its screens here.
 */
final class AdminMenu
{
    /**
     * [permission key, menu label, route name, route parameters, one-line description]
     */
    private const ITEMS = [
        ['online_admission',  'Online Admission',       'admin.events.index',    ['type' => 'admission'],   'Admission announcements – you choose: Online Admission box / Notice Board / Important Dates.'],
        ['notice_board',      'Notice Board',           'admin.notices.index',   [],                        'General notices with optional PDF.'],
        ['help_desk',         'Help Desk',              'admin.help-desk.index', [],                        'Courses / services and whom to contact; office timing.'],
        ['important_dates',   'Important Dates',        'admin.events.index',    ['type' => 'event'],       'Scholarship, scrutiny, exam form and other dates.'],
        ['admission_process', 'Admission Process',      'admin.content.index',   ['type' => 'process'],     'Steps of the four process guides.'],
        ['fee_structure',     'Fee Structure',          'admin.fees.index',      [],                        'Fee table by tab, course group and class.'],
        ['instructions',      'Important Instructions', 'admin.content.index',   ['type' => 'instruction'], 'Numbered instruction list.'],
        ['documents',         'Documents Required',     'admin.content.index',   ['type' => 'document'],    'Documents-required list.'],
        ['faq',               'FAQ',                    'admin.content.index',   ['type' => 'faq'],         'Questions and answers.'],
        [Permissions::MANAGE_USERS, 'Users',            'admin.users.index',     [],                        'Add users and choose what each one may change.'],
        [Permissions::MANAGE_USERS, 'Activity log',     'admin.activity',        [],                        'Who added, changed or deleted what, and every login.'],
    ];

    /** Menu entries the given user may open: [['label','url','description','active_pattern'], …] */
    public static function for(User $user): array
    {
        $items = [];
        foreach (self::ITEMS as [$key, $label, $route, $params, $description]) {
            if ($user->hasPermission($key)) {
                $items[] = [
                    'key'         => $key,
                    'label'       => $label,
                    'url'         => route($route, $params),
                    'description' => $description,
                ];
            }
        }

        return $items;
    }
}

<?php

namespace App\Support;

/**
 * ===========================================================================
 *  PERMISSIONS REGISTER  –  the ONE place where every right is listed
 * ===========================================================================
 *
 *  Every tick box on the "Users" screen comes from this list, and every admin
 *  route is protected with one of these keys (see routes/portal.php,
 *  middleware "permission:<key>").
 *
 *  Roles (stored in users.role):
 *    super_admin  – Everything, incl. creating Super Admins, Admins and Users.
 *                   The FIRST one is the owner (users.is_owner = Raj) and
 *                   cannot be edited or disabled by anybody. The others are
 *                   developers working under him.
 *    admin        – college staff in charge of the backend. Every permission
 *                   below + can add users and give them permissions.
 *                   Cannot create Admins / Super Admins or touch them.
 *    user         – gets ONLY the permissions ticked for him/her.
 *
 *  ADDING A NEW MODULE LATER (e.g. Admissions, Fees collection, Students):
 *    1. Add a new block to MODULES below with its permission keys.
 *    2. Protect its routes with ->middleware('permission:<key>').
 *    3. Add its menu link in resources/views/layouts/admin.blade.php,
 *       wrapped in  @if (auth()->user()->hasPermission('<key>'))
 *    Nothing else is needed: the Users screen shows the new tick boxes
 *    automatically, and Admins / Super Admin get the new rights automatically.
 *
 *  Keys are stored in the database (users.permissions). NEVER rename a key
 *  once it is in use – add a new one instead.
 * ===========================================================================
 */
final class Permissions
{
    /** Permission to add users and give them permissions (Admin / Super Admin only). */
    public const MANAGE_USERS = 'manage_users';

    /**
     * module key => [
     *     'label'       => shown as a heading on the Users screen,
     *     'permissions' => [ key => [label, where it shows / what it allows] ],
     * ]
     */
    public const MODULES = [

        'home_page' => [
            'label' => 'Admission portal – home page',
            'permissions' => [
                'online_admission'  => ['Online Admission',        'Admission announcements. One entry can be shown in the Online Admission box, the Notice Board and Important Dates – the user ticks where.'],
                'notice_board'      => ['Notice Board',            'General notices (with optional PDF) on the Notice Board and the Latest ticker.'],
                'help_desk'         => ['Help Desk',               'Help-desk courses / services and whom to contact, plus office timing.'],
                'important_dates'   => ['Important Dates',         'Other events (scholarship, scrutiny, exam form …). They appear in Important Dates only.'],
                'admission_process' => ['Admission Process',       'Steps of the four process guides (11th, First Year, PG, existing students).'],
                'fee_structure'     => ['Fee Structure',           'Fee table: tabs, course groups, classes and amounts.'],
                'instructions'      => ['Important Instructions',  'The numbered instruction list.'],
                'documents'         => ['Documents Required',      'The documents-required list.'],
                'faq'               => ['Frequently Asked Questions', 'Questions and answers in the FAQ section.'],
            ],
        ],

        // Future modules go here, for example:
        // 'admissions' => [
        //     'label' => 'Admissions',
        //     'permissions' => [
        //         'admission_scrutiny' => ['Form scrutiny', 'Check and approve submitted forms.'],
        //     ],
        // ],
    ];

    /** Every permission key, e.g. ['online_admission', 'notice_board', …]. */
    public static function keys(): array
    {
        $keys = [];
        foreach (self::MODULES as $module) {
            $keys = array_merge($keys, array_keys($module['permissions']));
        }

        return $keys;
    }

    /** Label of one permission, e.g. "Notice Board". */
    public static function label(string $key): string
    {
        if ($key === self::MANAGE_USERS) {
            return 'Manage users';
        }
        foreach (self::MODULES as $module) {
            if (isset($module['permissions'][$key])) {
                return $module['permissions'][$key][0];
            }
        }

        return $key;
    }
}

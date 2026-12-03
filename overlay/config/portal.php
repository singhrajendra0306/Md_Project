<?php

/*
|--------------------------------------------------------------------------
| Admission Portal – settings
|--------------------------------------------------------------------------
| Everything that changes per college / per year but does not need an admin
| screen lives here. Values that differ between servers (URLs) are read from
| .env so the same code can run on local, staging and live.
|
| After editing this file on the server run:  php artisan config:clear
*/

return [

    /*
    |----------------------------------------------------------------------
    | Academic year and language
    |----------------------------------------------------------------------
    */
    'academic_year'    => env('PORTAL_ACADEMIC_YEAR', '2026-27'),
    'default_language' => env('PORTAL_DEFAULT_LANGUAGE', 'en'),   // en | mr | hi

    // Bump this after changing CSS/JS so browsers fetch the new files.
    'asset_version'    => env('PORTAL_ASSET_VERSION', '1'),

    /*
    |----------------------------------------------------------------------
    | College identity (masthead, footer, <title>)
    |----------------------------------------------------------------------
    */
    'college' => [
        'name'             => 'Maharshi Dayanand College',
        'subtitle'         => 'of Arts, Science & Commerce, Parel, Mumbai',
        'full_name'        => 'Maharshi Dayanand College of Arts, Science & Commerce, Parel, Mumbai',
        'portal_title'     => 'Online Admission Portal | Maharshi Dayanand College, Parel',
        'meta_description' => 'Online Admission Portal of Maharshi Dayanand College of Arts, Science & Commerce, Parel, Mumbai.',
    ],

    'images' => [
        'logo'            => env('PORTAL_LOGO_URL', 'https://www.mdcollegeonline.in/resources/img/College_Logo.png'),
        'help_desk_chart' => env('PORTAL_HELPDESK_CHART_URL', 'https://www.mdcollegeonline.in/resources/img/helpdesk-2024-25.jpeg'),
    ],

    /*
    |----------------------------------------------------------------------
    | Contact details (top bar, footer, help-desk fallback)
    |----------------------------------------------------------------------
    */
    'contact' => [
        'address' => 'Dr. S. S. Rao Road, Mangaldas Verma Chowk, Parel, Mumbai – 400 012',
        'phones'  => ['022-24130012', '022-24134541'],
        'email'   => env('PORTAL_CONTACT_EMAIL', ''),
        'hours'   => 'Mon–Sat, 10:00 am – 5:00 pm',
    ],

    /*
    |----------------------------------------------------------------------
    | Links used in the menu, footer and buttons
    |----------------------------------------------------------------------
    */
    'links' => [
        'home'           => env('APP_URL', '/'),
        'college_site'   => 'https://mdcollege.in',
        'staff_login'    => env('PORTAL_STAFF_LOGIN_URL', '/staff/login'),
        // Common "Apply" address for open admissions that have no link of their own.
        // "#login" = scroll to the Student Login box on the home page.
        'apply'          => env('PORTAL_APPLY_URL', '#login'),
        'alumni'         => env('PORTAL_ALUMNI_URL', 'https://mdcollege.in'),
        'human_resource' => env('PORTAL_HR_URL', 'https://mdcollege.in'),
        'faculty_awards' => env('PORTAL_FACULTY_AWARDS_URL', 'https://mdcollege.in'),
        'holiday_list'   => env('PORTAL_HOLIDAY_LIST_URL', 'https://mdcollege.in'),
        'faculty_forum'  => env('PORTAL_FACULTY_FORUM_URL', 'https://mdcollege.in'),
    ],

    /*
    |----------------------------------------------------------------------
    | Student login form (home page, right-hand box)
    |----------------------------------------------------------------------
    | The form posts to `action`. Field names must match what the student
    | authentication controller expects. CSRF token is added automatically.
    */
    'login' => [
        'action'         => env('PORTAL_STUDENT_LOGIN_ACTION', '/student/login'),
        'username_field' => 'username',
        'password_field' => 'password',
        'forgot_url'     => env('PORTAL_STUDENT_FORGOT_URL', '/student/password/forgot'),
    ],

    /*
    |----------------------------------------------------------------------
    | Notice board behaviour
    |----------------------------------------------------------------------
    */
    'notice_board' => [
        'show'                      => 3,   // notices visible at a time
        'max_dates'                 => 4,   // board shows notices from the latest N dates that have notices
        'new_days'                  => 3,   // "NEW" badge for notices up to N days old
        'scroll_seconds_per_notice' => 3,   // scrolling speed; 0 = no scrolling
        'preload_days'              => 365, // notices older than this are reached via the archive picker
    ],

    /*
    |----------------------------------------------------------------------
    | Fee note shown under the fee table (per language)
    |----------------------------------------------------------------------
    */
    'fee_note' => [
        'en' => 'Fees shown are for the academic year as notified by the college. In case of any difference, the amount shown at the time of online payment will be final.',
        'mr' => 'दर्शविलेले शुल्क महाविद्यालयाने जाहीर केल्याप्रमाणे शैक्षणिक वर्षासाठी आहे. कोणताही फरक असल्यास ऑनलाइन भरणा करताना दिसणारी रक्कम अंतिम राहील.',
        'hi' => 'दर्शाया गया शुल्क कॉलेज द्वारा घोषित शैक्षणिक वर्ष के लिए है। किसी भी अंतर की स्थिति में ऑनलाइन भुगतान के समय दिखाई गई राशि अंतिम होगी।',
    ],

    /*
    |----------------------------------------------------------------------
    | Help desk – whom to contact
    |----------------------------------------------------------------------
    | contacts : one entry per desk. Empty fields are hidden on the page;
    |            if a desk has no phone/e-mail the college numbers are shown.
    | sections : what the visitor picks (Aided / Unaided / Other) and which
    |            contact each option points to.
    */
    'help_desk' => [
        'timing' => '10:00 am – 5:00 pm, all working days (except holidays)',

        'contacts' => [
            'aided_arts'      => ['name' => '', 'counter' => 'Ground floor office', 'phone' => '', 'email' => ''],
            'aided_commerce'  => ['name' => '', 'counter' => 'Ground floor office', 'phone' => '', 'email' => ''],
            'aided_science'   => ['name' => '', 'counter' => 'Ground floor office', 'phone' => '', 'email' => ''],
            'aided_hsvc'      => ['name' => '', 'counter' => 'Ground floor office', 'phone' => '', 'email' => ''],
            'aided_pg'        => ['name' => '', 'counter' => 'Ground floor office', 'phone' => '', 'email' => ''],
            'unaided_jr_com'  => ['name' => '', 'counter' => 'Ground floor office', 'phone' => '', 'email' => ''],
            'unaided_jr_sci'  => ['name' => '', 'counter' => 'Ground floor office', 'phone' => '', 'email' => ''],
            'unaided_sr_1'    => ['name' => '', 'counter' => '3rd floor office',    'phone' => '', 'email' => ''],
            'unaided_sr_2'    => ['name' => '', 'counter' => '3rd floor office',    'phone' => '', 'email' => ''],
            'unaided_sr_3'    => ['name' => '', 'counter' => '3rd floor office',    'phone' => '', 'email' => ''],
            'unaided_ds'      => ['name' => '', 'counter' => '3rd floor office',    'phone' => '', 'email' => ''],
            'scholarship'     => ['name' => '', 'counter' => 'Ground floor office', 'phone' => '', 'email' => ''],
            'cash_counter'    => ['name' => '', 'counter' => 'Ground floor office', 'phone' => '', 'email' => ''],
            'portal_support'  => ['name' => '', 'counter' => 'Ground floor office', 'phone' => '', 'email' => ''],
        ],

        'sections' => [
            'aided' => [
                ['label' => 'Junior / Senior College – Arts',      'contact' => 'aided_arts'],
                ['label' => 'Junior / Senior College – Commerce',  'contact' => 'aided_commerce'],
                ['label' => 'Junior / Senior College – Science',   'contact' => 'aided_science'],
                ['label' => 'Junior College – HSVC (Vocational)',  'contact' => 'aided_hsvc'],
                ['label' => 'PG – M.Sc. Chemistry',                'contact' => 'aided_pg'],
                ['label' => 'PG – M.Sc. Zoology',                  'contact' => 'aided_pg'],
            ],
            'unaided' => [
                ['label' => 'Junior College – Commerce (Unaided)',      'contact' => 'unaided_jr_com'],
                ['label' => 'Junior College – Science (Unaided)',       'contact' => 'unaided_jr_sci'],
                ['label' => 'B.Com. (Banking & Insurance)',             'contact' => 'unaided_sr_1'],
                ['label' => 'B.Com. (Financial Markets)',               'contact' => 'unaided_sr_1'],
                ['label' => 'BAMMC (Multimedia & Mass Communication)',  'contact' => 'unaided_sr_1'],
                ['label' => 'B.Com. (Accounting & Finance)',            'contact' => 'unaided_sr_2'],
                ['label' => 'BMS – Environmental Management Economics', 'contact' => 'unaided_sr_2'],
                ['label' => 'Senior College – Commerce (Unaided)',      'contact' => 'unaided_sr_3'],
                ['label' => 'Senior College – Science (Unaided)',       'contact' => 'unaided_sr_3'],
                ['label' => 'M.Com. (Accountancy)',                     'contact' => 'unaided_sr_3'],
                ['label' => 'M.Com. (Banking & Finance)',               'contact' => 'unaided_sr_3'],
                ['label' => 'M.Sc. (Data Science)',                     'contact' => 'unaided_ds'],
            ],
            'other' => [
                ['label' => 'Scholarship / Freeship',                       'contact' => 'scholarship'],
                ['label' => 'Cash counter (Aided section)',                 'contact' => 'cash_counter'],
                ['label' => 'Online admission portal – technical support',  'contact' => 'portal_support'],
            ],
        ],
    ],

    /*
    |----------------------------------------------------------------------
    | Footer
    |----------------------------------------------------------------------
    */
    'footer' => [
        'left'  => 'BlackBoard – Online Education Management System | Designed, Developed & Managed by Saturninfo',
        'right' => 'All Rights Reserved © ' . date('Y'),
    ],

    /*
    |----------------------------------------------------------------------
    | Admin area
    |----------------------------------------------------------------------
    | Middleware applied to /admin/... routes of this module.
    | If spatie/laravel-permission is installed, add 'role:admin'.
    */
    'admin_middleware' => ['web', 'auth'],

];

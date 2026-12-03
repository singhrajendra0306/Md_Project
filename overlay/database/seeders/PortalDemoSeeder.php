<?php

namespace Database\Seeders;

use App\Models\AcademicEvent;
use App\Models\Notice;
use Illuminate\Database\Seeder;

/**
 * Demo notices and events so the home page can be checked on a test server.
 * Dates are relative to today, so the board always shows a realistic mix of
 * new, ongoing, upcoming and completed items.
 *
 * DO NOT run on the live server:
 *     php artisan db:seed --class=PortalDemoSeeder      (staging / local only)
 *
 * Remove the demo rows later with:
 *     php artisan tinker --execute="App\Models\Notice::where('text_en','like','[Demo]%')->delete(); App\Models\AcademicEvent::where('text_en','like','[Demo]%')->delete();"
 */
class PortalDemoSeeder extends Seeder
{
    public function run(): void
    {
        $day = fn (int $offset) => now()->addDays($offset)->toDateString();

        // ---- Notices -------------------------------------------------------
        $notices = [
            [-2,  'Last date for scholarship / freeship form submission extended.', 'शिष्यवृत्ती / फ्रीशिप अर्ज सादर करण्याची शेवटची तारीख वाढवली.', 'छात्रवृत्ति / फ्रीशिप फॉर्म जमा करने की अंतिम तिथि बढ़ाई गई।'],
            [-2,  'Unit test timetable for F.Y.B.Com. published.', 'F.Y.B.Com. घटक चाचणी वेळापत्रक प्रसिद्ध.', 'F.Y.B.Com. यूनिट टेस्ट समय-सारणी प्रकाशित।'],
            [-3,  'College office will remain closed on Saturday for maintenance work.', 'देखभाल कामासाठी शनिवारी महाविद्यालय कार्यालय बंद राहील.', 'रखरखाव कार्य के कारण शनिवार को कॉलेज कार्यालय बंद रहेगा।'],
            [-4,  'NSS camp registration open for interested students.', 'इच्छुक विद्यार्थ्यांसाठी NSS शिबिर नोंदणी सुरू.', 'इच्छुक छात्रों के लिए NSS शिविर पंजीकरण शुरू।'],
            [-6,  'Library will remain open till 7:00 pm during the examination period.', 'परीक्षा कालावधीत ग्रंथालय सायं. 7:00 पर्यंत सुरू राहील.', 'परीक्षा अवधि में पुस्तकालय शाम 7:00 बजे तक खुला रहेगा।'],
            [-10, 'First term examination results declared – check your student login.', 'प्रथम सत्र परीक्षेचा निकाल जाहीर – विद्यार्थी लॉगिनमध्ये पहा.', 'प्रथम सत्र परीक्षा परिणाम घोषित – छात्र लॉगिन में देखें।'],
        ];

        foreach ($notices as [$offset, $en, $mr, $hi]) {
            Notice::create([
                'notice_date' => $day($offset),
                'text_en'     => '[Demo] ' . $en,
                'text_mr'     => '[Demo] ' . $mr,
                'text_hi'     => '[Demo] ' . $hi,
            ]);
        }

        // ---- Admission announcements (admin ticks where they appear) ------
        AcademicEvent::create([
            'category' => 'admission', 'level' => 'jr', 'process_group' => 'existing',
            'show_online' => true, 'show_notice' => true, 'show_dates' => true,
            'from_date' => $day(-5), 'to_date' => $day(15), 'link' => '#login',
            'text_en' => '[Demo] Admission for 12th (SYJC) started for existing students',
            'text_mr' => '[Demo] सध्याच्या विद्यार्थ्यांसाठी 12वी (SYJC) प्रवेश सुरू',
            'text_hi' => '[Demo] मौजूदा छात्रों के लिए 12वीं (SYJC) प्रवेश शुरू',
        ]);
        AcademicEvent::create([
            'category' => 'admission', 'level' => 'jr',
            'show_online' => true, 'show_notice' => false, 'show_dates' => true,
            'from_date' => $day(-2), 'to_date' => $day(20),
            'text_en' => '[Demo] MCVC admission started',
            'text_mr' => '[Demo] MCVC प्रवेश सुरू',
            'text_hi' => '[Demo] MCVC प्रवेश शुरू',
        ]);
        AcademicEvent::create([
            'category' => 'admission', 'level' => 'pg', 'process_group' => 'pg',
            'show_online' => true, 'show_notice' => true, 'show_dates' => true,
            'from_date' => $day(5), 'to_date' => $day(40),
            'text_en' => '[Demo] PG admission (M.Com. / M.Sc.) started',
            'text_mr' => '[Demo] पदव्युत्तर प्रवेश (M.Com. / M.Sc.) सुरू',
            'text_hi' => '[Demo] पीजी प्रवेश (M.Com. / M.Sc.) शुरू',
        ]);

        // ---- Other academic events (Important Dates only) -----------------
        $events = [
            ['all', -30, -5,   'Fee instalment payment', 'शुल्क हप्ता भरणा', 'शुल्क किस्त भुगतान'],
            ['all', -10, 5,    'Scholarship / Freeship form', 'शिष्यवृत्ती / फ्रीशिप अर्ज', 'छात्रवृत्ति / फ्रीशिप फॉर्म'],
            ['jr',  1,   6,    'Scrutiny of admission forms', 'प्रवेश अर्जांची छाननी', 'प्रवेश फॉर्म की जाँच'],
            ['sr',  1,   10,   'Semester I examination form (S.Y. / T.Y.)', 'सत्र I परीक्षा अर्ज (S.Y. / T.Y.)', 'सेमेस्टर I परीक्षा फॉर्म (S.Y. / T.Y.)'],
            ['sr',  10,  18,   'Project submission – T.Y.B.Sc.', 'प्रकल्प सादरीकरण – T.Y.B.Sc.', 'प्रोजेक्ट जमा करना – T.Y.B.Sc.'],
            ['pg',  40,  null, 'Ph.D. entrance test (PET)', 'पीएच.डी. प्रवेश परीक्षा (PET)', 'पीएच.डी. प्रवेश परीक्षा (PET)'],
        ];

        foreach ($events as [$level, $from, $to, $en, $mr, $hi]) {
            AcademicEvent::create([
                'category'  => 'event',
                'level'     => $level,
                'show_dates'=> true,
                'from_date' => $day($from),
                'to_date'   => $to === null ? null : $day($to),
                'text_en'   => '[Demo] ' . $en,
                'text_mr'   => '[Demo] ' . $mr,
                'text_hi'   => '[Demo] ' . $hi,
            ]);
        }
    }
}

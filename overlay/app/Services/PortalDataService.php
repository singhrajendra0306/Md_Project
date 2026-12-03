<?php

namespace App\Services;

use App\Models\AcademicEvent;
use App\Models\FeeStructure;
use App\Models\HelpDeskEntry;
use App\Models\Notice;
use App\Models\PortalContent;
use App\Models\PortalSetting;

/**
 * Builds the data object for the admission portal home page.
 *
 * The array returned by build() is printed into the page as window.PORTAL
 * and read by public/js/portal.js. Keep the keys in step with that file.
 */
class PortalDataService
{
    public function build(): array
    {
        $year = config('portal.academic_year');

        return [
            'academicYear'    => $year,
            'defaultLanguage' => config('portal.default_language', 'en'),
            'images'          => [
                'logo'          => config('portal.images.logo'),
                'helpDeskChart' => config('portal.images.help_desk_chart'),
            ],
            'contact'         => config('portal.contact'),
            'links'           => [
                'staffLogin'    => config('portal.links.staff_login'),
                'apply'         => config('portal.links.apply', '#login'),   // Apply for admissions without their own link
                'humanResource' => config('portal.links.human_resource'),
                'facultyAwards' => config('portal.links.faculty_awards'),
                'holidayList'   => config('portal.links.holiday_list'),
                'facultyForum'  => config('portal.links.faculty_forum'),
            ],
            'helpDesk'        => $this->helpDesk(),
            'feeNote'         => config('portal.fee_note'),
            'noticeBoard'     => $this->noticeBoardSettings(),
            'notices'         => $this->notices(),
            'events'          => $this->events(),
            'fees'            => $this->fees($year),
            'content'         => $this->content(),
        ];
    }

    /**
     * Help Desk in the format portal.js expects:
     *   { timing, sections: { aided: [ { label, contact } ] }, contacts: { key: { name, counter, phone, email } } }
     * Comes from the admin screen /admin/help-desk. If nothing has been entered
     * there yet, the defaults in config/portal.php are used.
     */
    private function helpDesk(): array
    {
        $entries = HelpDeskEntry::where('active', true)->orderBy('sort_order')->orderBy('id')->get();
        $timing  = PortalSetting::read('help_desk_timing', config('portal.help_desk.timing'));

        if ($entries->isEmpty()) {
            return array_merge(config('portal.help_desk'), ['timing' => $timing]);
        }

        $sections = ['aided' => [], 'unaided' => [], 'other' => []];
        $contacts = [];
        foreach ($entries as $entry) {
            $key = 'desk' . $entry->id;
            $sections[$entry->section][] = ['label' => $entry->label, 'contact' => $key];
            $contacts[$key] = [
                'name'    => (string) $entry->person_name,
                'counter' => (string) $entry->counter,
                'phone'   => (string) $entry->phone,
                'email'   => (string) $entry->email,
            ];
        }

        return ['timing' => $timing, 'sections' => $sections, 'contacts' => $contacts];
    }

    /**
     * Instructions, documents, FAQ and process steps from /admin/content/…,
     * per language. A list that is empty in the database is left out, and
     * portal.js then keeps its built-in text (public/js/portal-lang.js).
     *
     *   instructions: { en: [..], mr: [..], hi: [..] }
     *   documents:    { en: [..], … }
     *   faq:          { en: [[question, answer], …], … }
     *   process:      { en: { fyjc: [[title, detail], …], fy: …, pg: …, existing: … }, … }
     */
    private function content(): array
    {
        $langs = ['en', 'mr', 'hi'];
        $items = PortalContent::where('active', true)->orderBy('sort_order')->orderBy('id')->get()->groupBy('type');
        $out = [];

        foreach (['instruction' => 'instructions', 'document' => 'documents'] as $type => $key) {
            if (isset($items[$type])) {
                foreach ($langs as $lang) {
                    $out[$key][$lang] = $items[$type]->map(fn (PortalContent $i) => $i->title($lang))->values()->all();
                }
            }
        }

        if (isset($items['faq'])) {
            foreach ($langs as $lang) {
                $out['faq'][$lang] = $items['faq']->map(fn (PortalContent $i) => [$i->title($lang), $i->body($lang)])->values()->all();
            }
        }

        if (isset($items['process'])) {
            foreach ($items['process']->groupBy('process_group') as $group => $steps) {
                foreach ($langs as $lang) {
                    $out['process'][$lang][$group] = $steps->map(fn (PortalContent $i) => [$i->title($lang), $i->body($lang)])->values()->all();
                }
            }
        }

        return $out;
    }

    /** Notice board settings in the format portal.js expects. */
    private function noticeBoardSettings(): array
    {
        $cfg = config('portal.notice_board');

        return [
            'show'                   => (int) $cfg['show'],
            'maxDates'               => (int) $cfg['max_dates'],
            'newDays'                => (int) $cfg['new_days'],
            'scrollSecondsPerNotice' => (int) $cfg['scroll_seconds_per_notice'],
            'archiveUrl'             => route('portal.notices.archive'),
        ];
    }

    /** Notices from the last `preload_days`; older ones are fetched through the archive picker. */
    private function notices(): array
    {
        $from = now()->subDays((int) config('portal.notice_board.preload_days', 365))->toDateString();

        return Notice::visible()
            ->whereDate('notice_date', '>=', $from)
            ->limit(200)
            ->get()
            ->map(fn (Notice $notice) => $notice->toPortalArray())
            ->all();
    }

    /**
     * Admission announcements and academic events.
     * Completed items older than one year are left out to keep the page light.
     */
    private function events(): array
    {
        $cutOff = now()->subYear()->toDateString();

        return AcademicEvent::query()
            ->where('active', true)
            ->where(fn ($q) => $q->whereNull('to_date')->orWhereDate('to_date', '>=', $cutOff))
            ->orderBy('from_date')
            ->get()
            ->map(fn (AcademicEvent $event) => $event->toPortalArray())
            ->all();
    }

    /**
     * Fee structure grouped as category → groups → rows:
     * [ { category, groups: [ { name, rows: [ { name, open, reserved, freeship } ] } ] } ]
     */
    private function fees(string $year): array
    {
        $rows = FeeStructure::where('academic_year', $year)
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get();

        $categories = [];
        foreach ($rows as $row) {
            $categories[$row->category][$row->group_name][] = [
                'name'     => $row->class_name,
                'open'     => $row->open_amount,
                'reserved' => $row->reserved_amount,
                'freeship' => $row->freeship_amount,
            ];
        }

        $result = [];
        foreach ($categories as $category => $groups) {
            $result[] = [
                'category' => $category,
                'groups'   => collect($groups)
                    ->map(fn ($classRows, $groupName) => ['name' => $groupName, 'rows' => $classRows])
                    ->values()
                    ->all(),
            ];
        }

        return $result;
    }
}

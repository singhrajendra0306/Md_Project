<?php

namespace Database\Seeders;

use App\Models\HelpDeskEntry;
use App\Models\PortalContent;
use App\Models\PortalSetting;
use Illuminate\Database\Seeder;

/**
 * One-time copy of the built-in home-page text into the database, so the
 * admin screens start with what the website shows today:
 *   - Instructions, Documents, FAQ, Admission Process steps
 *     (from database/seeders/data/portal-content.json, exported from public/js/portal-lang.js)
 *   - Help Desk courses and contacts + timing (from config/portal.php → help_desk)
 *
 * Safe to run again: a list that already has rows in the database is skipped,
 * so nothing the staff entered is ever overwritten.
 *
 *   php artisan db:seed --class=PortalContentSeeder --force
 */
class PortalContentSeeder extends Seeder
{
    public function run(): void
    {
        $data = json_decode(file_get_contents(database_path('seeders/data/portal-content.json')), true);

        foreach ($data as $type => $rows) {
            if (PortalContent::where('type', $type)->exists()) {
                $this->command?->line("Skipped {$type}: already in the database.");
                continue;
            }
            foreach (array_values($rows) as $i => $row) {
                PortalContent::create($row + ['type' => $type, 'sort_order' => ($i + 1) * 10]);
            }
            $this->command?->info('Imported ' . count($rows) . " {$type} item(s).");
        }

        $this->helpDesk();
    }

    private function helpDesk(): void
    {
        if (HelpDeskEntry::exists()) {
            $this->command?->line('Skipped help desk: already in the database.');
            return;
        }

        $config = config('portal.help_desk');
        $order = 0;
        foreach ($config['sections'] as $section => $options) {
            foreach ($options as $option) {
                $person = $config['contacts'][$option['contact']] ?? [];
                HelpDeskEntry::create([
                    'section'     => $section,
                    'label'       => $option['label'],
                    'person_name' => $person['name'] ?? null,
                    'counter'     => $person['counter'] ?? null,
                    'phone'       => $person['phone'] ?? null,
                    'email'       => $person['email'] ?? null,
                    'sort_order'  => $order += 10,
                ]);
            }
        }

        if (PortalSetting::read('help_desk_timing') === null) {
            PortalSetting::write('help_desk_timing', $config['timing'] ?? '');
        }

        $this->command?->info('Imported help desk entries.');
    }
}

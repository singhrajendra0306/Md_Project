<?php

namespace Database\Seeders;

use App\Models\FeeStructure;
use Illuminate\Database\Seeder;

/**
 * Fee structure for the academic year in config('portal.academic_year').
 *
 * Layout of the data below:
 *   category (page tab) → group (collapsible row) → [class, open, reserved, freeship]
 *
 * Re-running the seeder replaces the rows of that academic year only.
 *
 * WARNING: fees are now maintained in the admin screen /admin/fees.
 * Running this seeder again DELETES every fee row of that year that the
 * staff entered or edited. Use it only on a brand-new installation.
 *
 *     php artisan db:seed --class=FeeStructureSeeder
 */
class FeeStructureSeeder extends Seeder
{
    public function run(): void
    {
        $year = config('portal.academic_year');

        FeeStructure::where('academic_year', $year)->delete();

        $sort = 0;
        foreach ($this->fees() as $category => $groups) {
            foreach ($groups as $group => $classes) {
                foreach ($classes as [$class, $open, $reserved, $freeship]) {
                    FeeStructure::create([
                        'academic_year'   => $year,
                        'category'        => $category,
                        'group_name'      => $group,
                        'class_name'      => $class,
                        'open_amount'     => $open,
                        'reserved_amount' => $reserved,
                        'freeship_amount' => $freeship,
                        'sort_order'      => ++$sort,
                    ]);
                }
            }
        }
    }

    /** Amounts in rupees as notified by the college. 0 = not applicable (shown as "—"). */
    private function fees(): array
    {
        return [
            'Junior College (Aided)' => [
                'Arts' => [
                    ['XI-FYJC-ARTS', 1620, 1310, 1320],
                    ['XII-SYJC-ARTS', 2368, 2060, 2060],
                    ['XI-FYJC-ATKT-ARTS', 1620, 1310, 1320],
                ],
                'Commerce' => [
                    ['XI-FYJC-COM', 1620, 1310, 1320],
                    ['XII-SYJC-COM-SP', 2368, 2060, 2060],
                    ['XII-SYJC-COM-MATHS', 2383, 2075, 2075],
                    ['XI-FYJC-ATKT-COM', 1620, 1310, 1320],
                ],
                'Science' => [
                    ['XI-FYJC-SCI', 1705, 1310, 1335],
                    ['XII-SYJC-SCI-PCMB', 2498, 2120, 2120],
                    ['XII-SYJC-SCI-PCMS', 2483, 2105, 2105],
                    ['XII-SYJC-SCI-PCBS', 2483, 2105, 2105],
                    ['XI-FYJC-ATKT-SCI', 1705, 1310, 1335],
                ],
                'HSVC – Accounting & Office Mgmt.' => [
                    ['XI-FYJC-HSVC-ACC', 2290, 0, 1910],
                    ['XII-SYJC-HSVC-ACC', 3160, 0, 2810],
                    ['XI-FYJC-ATKT-HSVC-ACC', 2090, 0, 1710],
                ],
                'HSVC – Fisheries Technology' => [
                    ['XI-FYJC-HSVC-FT', 2290, 0, 1910],
                    ['XII-SYJC-HSVC-FT', 3160, 0, 2810],
                    ['XI-FYJC-ATKT-HSVC-FT', 2090, 0, 1710],
                ],
                'HSVC – Electronics Technology' => [
                    ['XI-FYJC-HSVC-ELT', 2290, 0, 1910],
                    ['XII-SYJC-HSVC-ELT', 3160, 0, 2810],
                    ['XI-FYJC-ATKT-HSVC-ELT', 2090, 0, 1710],
                ],
                'HSVC – Medical Laboratory Technician' => [
                    ['XI-FYJC-HSVC-MLT', 2290, 0, 1910],
                    ['XII-SYJC-HSVC-MLT', 3160, 0, 2810],
                    ['XI-FYJC-ATKT-HSVC-MLT', 2090, 0, 1710],
                ],
            ],
            'Junior College (Unaided)' => [
                'Commerce – Unaided' => [
                    ['XI-FYJC-COM-UA', 6700, 6700, 6700],
                    ['XII-SYJC-COM-SP-UA', 15150, 15150, 15150],
                    ['XII-SYJC-COM-MATHS-UA', 15165, 15165, 15165],
                    ['XI-FYJC-ATKT-COM-UA', 6700, 6700, 6700],
                ],
                'Computer Science – Unaided' => [
                    ['XI-FYJC-COMPSC-UA', 17200, 17200, 17200],
                    ['XII-SYJC-COMPSC-UA', 27325, 27325, 27325],
                    ['XI-FYJC-ATKT-COMPSC-UA', 17200, 17200, 17200],
                ],
                'Science – Unaided' => [
                    ['XI-FYJC-SCI-UA', 8000, 8000, 8000],
                    ['XI-FYJC-ATKT-SCI-UA', 6900, 6900, 6900],
                    ['XII-SYJC-SCI-PCMB-UA', 15810, 15810, 15810],
                    ['XII-SYJC-SCI-PCMS-UA', 15795, 15795, 15795],
                    ['XII-SYJC-SCI-PCBS-UA', 15795, 15795, 15795],
                ],
            ],
            'Senior College (Aided)' => [
                'Arts' => [
                    ['F.Y.B.A.', 7554, 4683, 0],
                    ['S.Y.B.A.', 8634, 5983, 0],
                    ['T.Y.B.A.', 8884, 6233, 0],
                    ['T.Y.B.A. – Psychology', 13884, 11233, 0],
                ],
                'Commerce – Aided' => [
                    ['F.Y.B.COM.', 7554, 4683, 0],
                    ['S.Y.B.COM.', 8634, 5983, 0],
                    ['T.Y.B.COM. – EXP', 8884, 6233, 0],
                    ['T.Y.B.COM. – COMP', 8886, 5880, 0],
                ],
                'Science' => [
                    ['F.Y.B.SC.', 8754, 4683, 0],
                    ['S.Y.B.SC.', 8234, 5183, 0],
                    ['T.Y.B.SC.', 8484, 5433, 0],
                ],
            ],
            'Senior College (Unaided)' => [
                'B.Com. (Banking & Insurance)' => [
                    ['F.Y.B.COM. (B&I)', 25487, 25487, 0],
                    ['S.Y.B.COM. (B&I)', 24867, 24867, 0],
                    ['T.Y.B.COM. (B&I)', 25117, 25117, 0],
                ],
                'B.Com. (Financial Markets)' => [
                    ['F.Y.B.COM. (F.M.)', 24387, 24387, 0],
                    ['S.Y.B.COM. (F.M.)', 23867, 23867, 0],
                    ['T.Y.B.COM. (F.M.)', 24117, 24117, 0],
                ],
                'B.Com. (Accounting & Finance)' => [
                    ['F.Y.B.COM. (A.F.)', 23987, 23987, 0],
                    ['S.Y.B.COM. (A.F.)', 23867, 23867, 0],
                    ['T.Y.B.COM. (A.F.)', 24117, 24117, 0],
                ],
                'BMS – Environmental Management Economics' => [
                    ['F.Y.B.M.S. – EME', 24087, 24087, 0],
                    ['S.Y.B.M.S. – EME', 23567, 23567, 0],
                    ['T.Y.B.M.S. – EME', 23817, 23817, 0],
                ],
                'BAMMC (Multimedia & Mass Communication)' => [
                    ['F.Y. BAMMC', 24087, 24087, 0],
                    ['S.Y. BAMMC', 23567, 23567, 0],
                    ['T.Y. BAMMC – Advertising', 23817, 23817, 0],
                    ['T.Y. BAMMC – Journalism', 23817, 23817, 0],
                ],
                'B.Sc. (Computer Science)' => [
                    ['F.Y.B.SC. – CS', 33129, 33129, 0],
                    ['S.Y.B.SC. – CS', 33834, 33834, 0],
                    ['T.Y.B.SC. – CS', 38384, 38384, 0],
                ],
                'Commerce – Unaided' => [
                    ['F.Y.B.COM. – UA', 19349, 19349, 0],
                    ['S.Y.B.COM. – UA', 20224, 20224, 0],
                    ['T.Y.B.COM. – EXP – UA', 19944, 19944, 0],
                    ['T.Y.B.COM. – COMP – UA', 21994, 21994, 0],
                ],
            ],
            'PG & Ph.D. (Aided)' => [
                'M.Sc. – Aided' => [
                    ['M.Sc. Organic Chemistry – Part I', 18257, 6006, 0],
                    ['M.Sc. Organic Chemistry – Part II', 18682, 8231, 0],
                    ['M.Sc. Zoology – Part I', 18257, 6006, 0],
                    ['M.Sc. Zoology – Part II', 18682, 8231, 0],
                    ['M.Sc. Inorganic Chemistry – Part I', 18257, 6006, 0],
                    ['M.Sc. Inorganic Chemistry – Part II', 18682, 8231, 0],
                ],
                'Ph.D.' => [
                    ['Ph.D. Arts – Marathi', 26126, 26126, 0],
                    ['Ph.D. Arts – Hindi', 26126, 26126, 0],
                    ['Ph.D. Arts – English', 26126, 26126, 0],
                    ['Ph.D. Commerce – Commerce', 31103, 31103, 0],
                    ['Ph.D. Commerce – Management', 31103, 31103, 0],
                    ['Ph.D. Science – Chemistry', 32626, 32626, 0],
                    ['Ph.D. Science – Zoology', 32626, 32626, 0],
                    ['Ph.D. Science – Mathematics', 32626, 32626, 0],
                ],
            ],
            'PG (Unaided)' => [
                'M.Com. – Unaided' => [
                    ['M.Com. Accountancy – Part I', 20080, 20080, 0],
                    ['M.Com. Accountancy – Part II', 20405, 20405, 0],
                    ['M.Com. Banking – Part I', 20080, 20080, 0],
                    ['M.Com. Banking – Part II', 20405, 20405, 0],
                ],
                'M.Sc. – Unaided' => [
                    ['M.Sc. Data Science – Part I', 46052, 46052, 0],
                    ['M.Sc. Data Science – Part II', 46377, 46377, 0],
                ],
            ],
        ];
    }
}

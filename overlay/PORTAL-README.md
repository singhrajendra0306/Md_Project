# Admission Portal Module (Laravel 11)

Public home page and admin screens for the college **Online Admission Portal**:
Online Admission box, Notice Board (with archive), Important Dates, Help Desk,
Student Login, Admission Process guide, Fee Structure, Instructions and FAQ —
in English, मराठी and हिंदी.

This folder is a **module to be copied into a Laravel 11 application**
(the main College Management System, or a fresh `laravel/laravel` install).
It does not contain `vendor/`, `.env` or framework files.

---

## 1. Folder structure

```
app/
  Http/
    Controllers/
      PortalController.php                 Home page (GET /)
      Api/NoticeArchiveController.php      Notice Board archive (GET /notices/archive?date=)
      Admin/AcademicEventController.php    /admin/events  – Events & Announcements
      Admin/NoticeController.php           /admin/notices – general notices
    Requests/Admin/
      AcademicEventRequest.php             Validation for events / announcements
      NoticeRequest.php                    Validation for notices
  Models/
    AcademicEvent.php                      Admission announcements + academic events
    Notice.php                             General notices
    FeeStructure.php                       Fee rows
  Services/
    PortalDataService.php                  Builds the data for the home page (window.PORTAL)

config/
  portal.php                               College details, links, login form, help desk, notice-board settings

database/
  migrations/                              notices, academic_events, fee_structures
  seeders/
    FeeStructureSeeder.php                 Fee structure for the academic year
    PortalDemoSeeder.php                   Demo notices/events – staging only

resources/views/
  layouts/portal.blade.php                 Public layout (head, CSS, JS)
  layouts/admin.blade.php                  Admin layout
  portal/home.blade.php                    Home page – assembles the partials
  portal/partials/*.blade.php              One file per section of the page
  admin/events/index.blade.php             Events & Announcements screen
  admin/notices/index.blade.php            Notices screen

routes/
  portal.php                               All routes of this module

public/
  css/portal.css                           Public page styles
  css/admin.css                            Admin styles
  js/portal-lang.js                        UI text in 3 languages + admission process steps
  js/portal-icons.js                       Inline SVG icons
  js/portal.js                             Home page behaviour
  js/admin.js                              Admin form behaviour
  images/science-wallpaper.svg             Side wallpaper (wide screens)

docs/
  DEPLOYMENT.md                            Step-by-step upload to the customer's hosting
```

---

## 2. How the home page works

```
Browser ── GET / ──► PortalController@index
                         │
                         ▼
                 PortalDataService::build()
                   ├─ config/portal.php      (college, links, contacts, help desk)
                   ├─ notices table          (Notice Board)
                   ├─ academic_events table  (Online Admission, Notice Board, Important Dates)
                   └─ fee_structures table   (Fee Structure)
                         │
                         ▼
          portal/home.blade.php  →  window.PORTAL = { ... }   (JSON)
                         │
                         ▼
          public/js/portal.js fills every box in the chosen language
          (text from public/js/portal-lang.js)
```

* **Labels**: any element with `data-t="key"` gets the text of that key from
  `portal-lang.js` in the selected language.
* **Language**: the visitor's choice is remembered in `localStorage`
  (`portal_lang`). Default comes from `PORTAL_DEFAULT_LANGUAGE`.
* **Dates / status**: Upcoming / Ongoing / Completed is always calculated from
  the From–To dates; it is never stored.

---

## 3. What admin controls (no code changes)

| Screen | What it does |
|---|---|
| `/admin/events` → **Admission announcement** | Text (3 languages), class level, From–To, optional link/PDF. Admin ticks where it appears: **Online Admission box**, **Notice Board**, **Important Dates**. |
| `/admin/events` → **Other event** | Scholarship, scrutiny, project submission, exam form … Goes to **Important Dates** only. |
| `/admin/notices` | General notices with date, text, link/PDF, pin, "hide after". |

Behaviour on the home page:

* **Online Admission box** shows admission announcements ticked for it, only
  between From and To. When none are live it shows *"Online admission is
  currently closed…"* and the menu badge shows **CLOSED** (otherwise **OPEN**).
* **Notice Board** shows notices from the latest 4 dates that have notices,
  3 visible at a time and scrolling when there are more. *"No new notice today"*
  appears when nothing is dated today. The **Archive** picker loads any past date.
* **Important Dates** shows 4 rows (ongoing first), with level filter
  (All / Junior / Senior / Post Graduate), *View all dates* and a date picker.

---

## 4. What is changed in code / config

| Change | Where |
|---|---|
| College name, address, phones, links, staff login URL | `config/portal.php` / `.env` |
| Student login form URL and field names | `config/portal.php → login` |
| Help-desk contact persons | `config/portal.php → help_desk` |
| Notice-board behaviour (3 visible, 4 dates, NEW for 3 days) | `config/portal.php → notice_board` |
| Wording of labels, instructions, FAQ, process steps | `public/js/portal-lang.js` |
| Fee structure | `database/seeders/FeeStructureSeeder.php`, then re-run the seeder |
| Colours / layout | `public/css/portal.css` (colours are CSS variables in `:root`) |

After changing CSS or JS, increase `PORTAL_ASSET_VERSION` in `.env` so
browsers load the new files. After changing `config/portal.php` on the server,
run `php artisan config:clear` (or `config:cache`).

---

## 5. Installing into the Laravel project

1. Copy `app/`, `config/`, `database/`, `resources/`, `routes/portal.php` and
   `public/` into the Laravel project (same paths; nothing existing is replaced
   except files with the same name).
2. In `routes/web.php` **remove** the default welcome route and add:

   ```php
   require __DIR__ . '/portal.php';
   ```
3. Add the `.env` keys from section 6.
4. Run:

   ```bash
   php artisan migrate
   php artisan db:seed --class=FeeStructureSeeder
   php artisan storage:link
   php artisan optimize:clear
   ```
5. Optional on a **test** server only:

   ```bash
   php artisan db:seed --class=PortalDemoSeeder
   ```

### Admin access

`config/portal.php → admin_middleware` defaults to `['web', 'auth']`.
If the project uses **spatie/laravel-permission**, change it to
`['web', 'auth', 'role:admin']` (use the role name the project already has).

---

## 6. Environment keys

```dotenv
PORTAL_ACADEMIC_YEAR=2026-27
PORTAL_DEFAULT_LANGUAGE=en
PORTAL_ASSET_VERSION=1

PORTAL_STUDENT_LOGIN_ACTION=/student/login
PORTAL_STUDENT_FORGOT_URL=/student/password/forgot
PORTAL_STAFF_LOGIN_URL=/staff/login

PORTAL_LOGO_URL=https://www.mdcollegeonline.in/resources/img/College_Logo.png
PORTAL_HELPDESK_CHART_URL=https://www.mdcollegeonline.in/resources/img/helpdesk-2024-25.jpeg
PORTAL_CONTACT_EMAIL=

PORTAL_ALUMNI_URL=https://mdcollege.in
PORTAL_HR_URL=https://mdcollege.in
PORTAL_FACULTY_AWARDS_URL=https://mdcollege.in
PORTAL_HOLIDAY_LIST_URL=https://mdcollege.in
PORTAL_FACULTY_FORUM_URL=https://mdcollege.in
```

---

## 7. Open items before go-live

* Student login: set `PORTAL_STUDENT_LOGIN_ACTION` and the field names to the
  real student authentication route.
* Staff login: set `PORTAL_STAFF_LOGIN_URL`.
* Help desk: fill name / phone / e-mail for each desk in `config/portal.php`.
* Faculty & Staff and Alumni links.
* Verify the fee amounts in `FeeStructureSeeder.php` against the college notice.
* Have the Marathi and Hindi text in `portal-lang.js` proof-read.
* Do not run `PortalDemoSeeder` on the live database.

---

## 8. Planned next modules

* Admin screen for the fee structure (currently maintained through the seeder).
* Admin screen for help-desk contacts (currently `config/portal.php`).
* Student registration, form-fee payment, scrutiny and admission-fee payment.

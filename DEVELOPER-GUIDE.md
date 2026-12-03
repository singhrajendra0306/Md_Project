# Developer guide – MD College admission portal (Laravel 12)

Read this before changing code. For the staff-facing view, see `ADMIN-GUIDE.md`.

---

## 1. Where things are

| Part | Files |
|---|---|
| Public home page | `routes/portal.php` → `PortalController@index` → `App\Services\PortalDataService::build()` → `resources/views/portal/home.blade.php` (+ `partials/`) → data printed as `window.PORTAL` → `public/js/portal.js` renders it |
| Built-in UI text (3 languages) | `public/js/portal-lang.js` (`window.PORTAL_TEXT`, `window.PORTAL_PROCESS`) |
| Site settings | `config/portal.php` (values from `.env`, keys `PORTAL_…`) |
| **Permissions register** | `app/Support/Permissions.php` – the only list of rights |
| Admin menu / dashboard | `app/Support/AdminMenu.php` |
| Roles & checks | `app/Models/User.php` (`hasPermission`, `canManageUser`, `assignableRoles`) |
| Route guard | `app/Http/Middleware/EnsurePermission.php`, alias `permission` in `bootstrap/app.php` |
| Admin screens | `app/Http/Controllers/Admin/*`, `resources/views/admin/*`, layout `resources/views/layouts/admin.blade.php`, `public/css/admin.css`, `public/js/admin.js` |
| Login | `app/Http/Controllers/Auth/AdminLoginController.php`, `resources/views/auth/login.blade.php` |

## 2. Data: table → screen → home page

| Table | Admin screen (permission) | Home page |
|---|---|---|
| `academic_events` (category `admission`) | Online Admission (`online_admission`) | Online Admission box / Notice Board / Important Dates, per `show_online` / `show_notice` / `show_dates` |
| `academic_events` (category `event`) | Important Dates (`important_dates`) | Important Dates only |
| `notices` | Notice Board (`notice_board`) | Notice Board, ticker, archive (`/notices/archive`) |
| `help_desk_entries` + `portal_settings.help_desk_timing` | Help Desk (`help_desk`) | Help Desk box. **Empty table → falls back to `config/portal.php`** |
| `fee_structures` | Fee Structure (`fee_structure`) | Fee table, year = `PORTAL_ACADEMIC_YEAR` |
| `portal_contents` type `process` / `instruction` / `document` / `faq` | `/admin/content/{type}` (`admission_process` / `instructions` / `documents` / `faq`) | Process guides / Instructions / Documents / FAQ. **A type with no rows → built-in text from `portal-lang.js`** |
| `users` (`role`, `permissions`, `active`, `last_login_at`) | Users (`manage_users`) | – |

The "combination" logic (where an admission entry shows) lives in two places, which must stay in step:
- **Server:** `AcademicEventController::payload()` decides which ticks are saved.
- **Browser:** `portal.js` → `appearsIn()`, `liveAdmissions()`, `admissionNotices()` decide where it's shown.

## 3. Roles and permissions

- `super_admin`: everything, including creating more Super Admins (developers working under the owner). Only a Super Admin sees the Super Admin / Admin role options (`User::assignableRoles()`); the server also rejects them for anyone else (`role.in` validation).
- **Owner** (`users.is_owner = true`): the main Super Admin, set by `AdminUserSeeder` from `.env` (`ADMIN_EMAIL`) and by migration `2026_12_03_000001` (oldest Super Admin). Nobody can edit, downgrade or disable the owner through the UI (`User::canManageUser()`). `is_owner` is deliberately not in `$fillable`, so a form can never set it.
- `admin`: `hasPermission()` returns true for every key, including `manage_users`. Can create and edit role `user` only.
- `user`: only the keys in `users.permissions` (a JSON array). Never `manage_users`.
- Disabled users (`active = false`) can't log in, because `AdminLoginController` adds `active => true` to `Auth::attempt`. `hasPermission()` also returns false for them.

**Every protected action is checked on the server**, not just hidden in the menu:
- by route middleware: `->middleware('permission:key')`, where several keys means any one of them is enough;
- plus per-record checks where one screen serves several permissions:
  - `AcademicEventController::authorizeCategory()`
  - `PortalContentController::authorizeType()`
  - `UserController` via `canManageUser()`

## 4. Adding a new module (for example Admissions or Fee collection)

1. **Permissions:** add a block to `Permissions::MODULES` with new keys. The Users screen shows the tick boxes automatically, and Admins get them automatically.
2. **Routes:** add them in `routes/portal.php` (or a new routes file required from `web.php`) inside the admin group, with `->middleware('permission:<key>')`.
3. **Menu:** add the screens to `AdminMenu::ITEMS`.
4. If one screen serves several record types, check the right per record in the controller, as `authorizeCategory()` does.
5. Document the module: add a row to the tables in this file and in `ADMIN-GUIDE.md`, and update `resources/views/admin/help.blade.php`.

Never rename a permission key that's already in use. It's stored in `users.permissions`. Add a new key, then migrate the data.

## 5. Deploying a change to the test server

The server has no SSH or Terminal. PHP CLI there has `proc_open` disabled, so Composer scripts are skipped (the installer uses `--no-scripts`).

1. Upload changed files to `/home/aadritif/public_html/mdproject/…`, using the same relative paths.
2. If there are new migrations, or after changing `config/`, `routes/` or `.env`: run `mdproject-kit/update.sh` once via cPanel → Cron Jobs, then delete the cron job.
   - `update.sh` runs: migrate, then `optimize:clear`, then cache config/routes/views.
3. For Blade or CSS/JS-only changes, no command is needed. For CSS/JS, bump `PORTAL_ASSET_VERSION` in `.env` and re-run `update.sh` so browsers fetch the new files.
4. Errors are logged in `storage/logs/laravel.log`. `APP_DEBUG` stays `false`.

**Seeders:**
- `PortalContentSeeder` is safe to re-run; it skips lists that already have rows.
- `FeeStructureSeeder` **wipes the year's fees**, so use it on a fresh install only.
- `AdminUserSeeder` resets the Super Admin's password from `.env`.

## 6. Security (December 2026)

| What | Where |
|---|---|
| https redirect + security headers (HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy, no-store on admin pages) | `app/Http/Middleware/SecurityHeaders.php`, registered in `bootstrap/app.php` |
| Session: 30 minutes idle, ends when the browser closes, secure cookie | `.env`: `SESSION_LIFETIME=30`, `SESSION_EXPIRE_ON_CLOSE=true`, `SESSION_SECURE_COOKIE=true` |
| Login lock: 5 wrong passwords → 15 minutes per e-mail + IP; no "Remember me" | `AdminLoginController` (`RateLimiter`, cache store = database) |
| Password rule: 8–20 characters, capital + small letter + number + special character, no spaces | `app/Support/PasswordPolicy.php` is the only place, used by `UserController`, `AccountController` and `FirstPasswordController`. The live checklist and "Suggest" in `public/js/admin.js` (section 4) must match it |
| First-login password change | `users.must_change_password` is set when an Admin creates or resets a password. The `EnsurePasswordChanged` middleware (alias `password.changed`, on the whole `/admin` group) redirects to `/admin/set-password` until the user chooses their own |
| Show / Hide on password boxes | `public/js/admin.js` (section 4) and the inline script in `resources/views/auth/login.blade.php` |
| Activity log | Table `activity_logs`. Content changes are logged automatically by the `App\Models\Concerns\LogsActivity` trait (add it to any new model). Logins are logged by `ActivityLog::record()`. Screen: `/admin/activity` (`manage_users`) |
| Cookie notice | `resources/views/portal/partials/cookie-notice.blade.php`, `public/js/cookie-notice.js`. Only essential storage is used today; if analytics or ads are ever added, change it into a real accept/reject choice |

**Time zone:** Laravel 12 hard-codes `'timezone' => 'UTC'` in `config/app.php`. On this project it's changed to `env('APP_TIMEZONE', 'Asia/Kolkata')` (`install.sh` does this), so "today", notice dates, admission open/close dates and log times are in India time.

Not done yet: a Content-Security-Policy header. The pages use inline scripts and Google Fonts; move those into files first.

## 7. Coding rules for this project

- One responsibility per file. Every class, route file and view starts with a comment saying what it is, who uses it, and its URL and permission.
- Text shown to visitors is always available in `en`, `mr` and `hi`, falling back to `en`.
- Don't put college data in `portal.js`. Data comes from the database or config; wording comes from `portal-lang.js`.
- Validation happens in the controller (`$request->validate`) or a `FormRequest`. Never trust hidden fields.
- Hide rather than delete for content. Disable rather than delete for users.
- Update this guide and `ADMIN-GUIDE.md` in the same change.


## Login with e-mail or mobile number

- `users.phone` (migration `2026_12_03_000002`): optional, unique, stored as 10 digits (`9876543210`).
- `App\Support\Phone` is the only place for the rule: `normalize()` turns `+91 98765 43210` / `098765-43210` into `9876543210`; `PATTERN` validates it.
- The login form has one box named `login`. `AdminLoginController::login()` treats it as an e-mail when it contains `@`, otherwise as a mobile number. Lock-out (5 tries / 15 min) counts per login value + IP.
- The mobile number is set on the Users screen (`UserController`) or by the user himself on My account (`AccountController`, current password required). The Owner sets his own there, because nobody can edit the Owner on the Users screen.

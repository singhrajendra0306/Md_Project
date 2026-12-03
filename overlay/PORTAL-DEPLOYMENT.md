# Deployment – customer hosting

Step-by-step for uploading the admission portal to the customer's server.
Written for cPanel shared hosting; a VPS follows the same steps.

---

## 1. Requirements

| Item | Version |
|---|---|
| PHP | 8.2 or newer (8.3 recommended) |
| PHP extensions | ctype, curl, dom, fileinfo, filter, mbstring, openssl, pdo_mysql, tokenizer, xml |
| Database | MySQL 5.7+ / MariaDB 10.3+ |
| Composer | 2.x (on the server or run locally and upload `vendor/`) |
| SSH | Recommended. Without SSH, run Artisan commands through cPanel "Terminal". |

---

## 2. Prepare the project locally

```bash
composer create-project laravel/laravel admission-portal "11.*"
cd admission-portal
```

Copy the module folders into the project (see README, section 5), then:

```bash
# routes/web.php – remove the default welcome route and add:
#   require __DIR__ . '/portal.php';

cp .env.example .env
php artisan key:generate
```

Test locally:

```bash
php artisan migrate
php artisan db:seed --class=FeeStructureSeeder
php artisan db:seed --class=PortalDemoSeeder   # local test only
php artisan storage:link
php artisan serve
```

Open http://127.0.0.1:8000 and http://127.0.0.1:8000/admin/events
(log in first – admin routes require authentication).

---

## 3. Create the database on the hosting

cPanel → **MySQL® Databases**

1. Create a database, e.g. `mdcportal_db`.
2. Create a user with a strong password.
3. Add the user to the database with **All Privileges**.

---

## 4. Upload the files

Recommended layout (application code outside the public web folder):

```
/home/<account>/
    admission-portal/          ← whole Laravel project (app, config, vendor, …)
    public_html/               ← contents of admission-portal/public/
```

1. Zip the project **without** `node_modules/` and without the local `.env`.
2. Upload and extract into `/home/<account>/admission-portal/`.
3. Move the **contents** of `admission-portal/public/` into `public_html/`.
4. Edit `public_html/index.php` and correct the two paths:

   ```php
   require __DIR__.'/../admission-portal/vendor/autoload.php';
   $app = require_once __DIR__.'/../admission-portal/bootstrap/app.php';
   ```

   *(If the hosting lets you point the domain's document root to
   `admission-portal/public`, do that instead and skip steps 3–4.)*

---

## 5. Configure `.env` on the server

Create `admission-portal/.env`:

```dotenv
APP_NAME="MD College Admission Portal"
APP_ENV=production
APP_KEY=            # php artisan key:generate
APP_DEBUG=false
APP_URL=https://www.mdcollegeonline.in

DB_CONNECTION=mysql
DB_HOST=localhost
DB_PORT=3306
DB_DATABASE=mdcportal_db
DB_USERNAME=mdcportal_user
DB_PASSWORD=********

SESSION_DRIVER=database
CACHE_STORE=database
QUEUE_CONNECTION=sync

# Admission portal keys – see README section 6
PORTAL_ACADEMIC_YEAR=2026-27
PORTAL_ASSET_VERSION=1
PORTAL_STUDENT_LOGIN_ACTION=/student/login
PORTAL_STAFF_LOGIN_URL=/staff/login
```

`APP_DEBUG` must stay `false` on the live server.

---

## 6. Run the setup commands

```bash
cd ~/admission-portal
composer install --no-dev --optimize-autoloader     # skip if vendor/ was uploaded
php artisan key:generate                            # only if APP_KEY is empty
php artisan migrate --force
php artisan db:seed --class=FeeStructureSeeder --force
php artisan storage:link
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

**storage:link with the split layout (step 4):** the link must point from
`public_html/storage` to `admission-portal/storage/app/public`:

```bash
ln -s ~/admission-portal/storage/app/public ~/public_html/storage
```

---

## 7. Permissions

```bash
chmod -R 775 ~/admission-portal/storage ~/admission-portal/bootstrap/cache
```

---

## 8. Check after upload

- [ ] Home page opens over **https** without errors.
- [ ] Language switch (English / मराठी / हिंदी) works.
- [ ] `/admin/events` and `/admin/notices` ask for login.
- [ ] Add a test admission announcement ticked for all three places → it shows
      in Online Admission, Notice Board and Important Dates; menu badge = OPEN.
- [ ] Hide it → box shows "Online admission is currently closed…", badge = CLOSED.
- [ ] Upload a PDF notice → the link opens.
- [ ] Notice Board **Archive** date picker loads an older date.
- [ ] Student Login form posts to the real login route.
- [ ] Delete the test items.

---

## 9. Updating later

```bash
# upload changed files, then:
php artisan migrate --force          # only if there are new migrations
php artisan optimize:clear
php artisan config:cache && php artisan route:cache && php artisan view:cache
```

After changing CSS/JS, increase `PORTAL_ASSET_VERSION` in `.env` and run
`php artisan config:cache` so visitors get the new files.

---

## 10. Backups

* cPanel → **Backup**: schedule daily database backups.
* Keep a copy of `.env` and `storage/app/public/` (uploaded PDFs) off the server.

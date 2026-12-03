# mdproject.aadritifk.co.in – Laravel test site setup

Test copy of the MD College admission portal. Nothing here touches mdcollegeonline.in.

Final layout on the server:

```
/home/<cpanel-user>/
    public_html/mdproject/   <- Laravel project (app, config, vendor, .env ...)  [host forces subdomains inside public_html]
        public/           <- subdomain document root points HERE
    mdproject-kit/        <- this kit (install.sh, update.sh, overlay/)
```

---

## Step 1 – Point the subdomain to Laravel's public folder
cPanel > **Domains** > `mdproject.aadritifk.co.in` > **Manage**
Document Root: `public_html/mdproject/public`  > **Update**

(If your cPanel has no "Domains" page: **Subdomains** > edit Document Root.)

## Step 2 – PHP version
cPanel > **MultiPHP Manager** (or **Select PHP Version**) > tick `mdproject.aadritifk.co.in` > **PHP 8.2 or 8.3**.

## Step 3 – Database
cPanel > **MySQL Databases**
1. New database: `mdproject`  (cPanel makes it `<user>_mdproject`)
2. New user: `mdproject` + strong password  (`<user>_mdproject`)
3. Add user to database > **ALL PRIVILEGES**

## Step 4 – Upload the kit
cPanel > **File Manager** > home folder (`/home/<user>`) > **Upload** `mdproject-kit.zip` > **Extract**.
You should now see `/home/<user>/mdproject-kit/`.

## Step 5 – Run the installer
cPanel > **Terminal**:

```bash
bash ~/mdproject-kit/install.sh
```

The first run stops and asks you to edit `~/public_html/mdproject/.env`.
Open it in File Manager > Edit, fill:

- `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD` (from Step 3)
- `ADMIN_EMAIL`, `ADMIN_PASSWORD` (your login for the admin pages)

Save, run the same command again. It finishes with **DONE**.

If it says PHP is too old in Terminal:
```bash
PHP_BIN=/opt/cpanel/ea-php83/root/usr/bin/php bash ~/mdproject-kit/install.sh
```

## Step 6 – SSL
cPanel > **SSL/TLS Status** > tick `mdproject.aadritifk.co.in` > **Run AutoSSL**.
AutoSSL only works if the subdomain's DNS points to this server (the md.saturninfo.co.in error
"does not resolve to any IP addresses" was exactly this problem).

## Step 7 – Check
- https://mdproject.aadritifk.co.in – portal home page
- https://mdproject.aadritifk.co.in/login – admin login
- /admin/events and /admin/notices – add, hide, delete a test item
- Language switch English / मराठी / हिंदी

---

## Making changes later (keeps the test site in step with your PC)

1. Change files on your PC in `D:\Project - Saturninfo & Saag\MD College Online - Laravel`.
2. Upload only the changed files into the same place under `~/public_html/mdproject/`
   (e.g. `resources/views/portal/partials/footer.blade.php`).
3. Terminal: `bash ~/mdproject-kit/update.sh`

Never upload `.env` from your PC over the server's `.env`.

Better later: push the project to a private GitHub repo and use cPanel > **Git Version Control** to pull it – then step 2 becomes one click.

---

## Moving to the real server later
Same kit and steps on the live hosting, with these `.env` changes:
`APP_ENV=production`, `APP_URL=https://www.mdcollegeonline.in`, live DB details, `SITE_NOINDEX=false`,
and delete `public/robots.txt` "Disallow: /". `SEED_DEMO=false` (no demo notices on live).

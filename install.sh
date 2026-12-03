#!/bin/bash
# First-time setup of mdproject.aadritifk.co.in (Laravel 12 + MD College admission portal)
# Run in cPanel > Terminal:   bash ~/mdproject-kit/install.sh
set -e
APP_DIR="${APP_DIR:-$HOME/public_html/mdproject}"
KIT_DIR="$(cd "$(dirname "$0")" && pwd)"
PHP_BIN="${PHP_BIN:-php}"
export COMPOSER_MEMORY_LIMIT=-1
export COMPOSER_HOME="${COMPOSER_HOME:-$HOME/.composer}"
LOCK="$KIT_DIR/.running"
if [ -f "$LOCK" ]; then echo "Already ran/running (delete $LOCK to run again)"; exit 0; fi
touch "$LOCK"
echo "Started: $(date)"

echo "== 1. Checking PHP =="
$PHP_BIN -r 'exit(version_compare(PHP_VERSION,"8.2.0",">=")?0:1);' || {
  echo "PHP $($PHP_BIN -r 'echo PHP_VERSION;') is too old. Need 8.2+."
  echo "Try:  PHP_BIN=/opt/cpanel/ea-php83/root/usr/bin/php bash $0"; exit 1; }
echo "PHP $($PHP_BIN -r 'echo PHP_VERSION;') OK"
for ext in ctype curl dom fileinfo filter mbstring openssl pdo_mysql tokenizer xml; do
  $PHP_BIN -m | grep -qi "^$ext$" || echo "  WARNING: PHP extension '$ext' missing (enable in cPanel > Select PHP Version / extensions)"
done

echo "== 2. Composer =="
if [ ! -f "$HOME/composer.phar" ]; then
  cd "$HOME"
  $PHP_BIN -r "copy('https://getcomposer.org/installer', 'composer-setup.php');" \
    || curl -sS -o composer-setup.php https://getcomposer.org/installer
  $PHP_BIN composer-setup.php --quiet && rm -f composer-setup.php
fi
COMPOSER="$PHP_BIN $HOME/composer.phar"
$COMPOSER --version

echo "== 3. Laravel 12 =="
if [ ! -f "$APP_DIR/artisan" ]; then
  BUILD="$HOME/mdproject_build_$$"
  # --no-scripts: this hosting disables proc_open, which composer scripts need
  $COMPOSER create-project laravel/laravel "$BUILD" "12.*" --no-interaction --prefer-dist --no-dev --no-scripts
  rm -f "$BUILD/.env" "$BUILD/database/database.sqlite"
  mkdir -p "$APP_DIR"
  cp -a "$BUILD"/. "$APP_DIR"/
  rm -rf "$BUILD"
else
  echo "Laravel already in $APP_DIR - keeping it"
fi

# Laravel 12 hard-codes UTC in config/app.php; use APP_TIMEZONE from .env (India time)
sed -i "s/'timezone' => 'UTC',/'timezone' => env('APP_TIMEZONE', 'Asia\\/Kolkata'),/" "$APP_DIR/config/app.php"

echo "== 4. Copying MD College portal files =="
if [ ! -f "$APP_DIR/storage/app/.portal_copied" ]; then
  cp -a "$KIT_DIR/overlay"/. "$APP_DIR"/
  mkdir -p "$APP_DIR/storage/app" && touch "$APP_DIR/storage/app/.portal_copied"
else
  echo "Portal files already copied earlier - not overwriting your changes"
fi

echo "== 5. .env =="
if [ ! -f "$APP_DIR/.env" ]; then
  cp "$KIT_DIR/env.mdproject" "$APP_DIR/.env"
fi
if grep -q "CHANGE_ME\|CPANELUSER" "$APP_DIR/.env"; then
  echo ""
  echo ">>> STOP: edit $APP_DIR/.env  (DB_DATABASE, DB_USERNAME, DB_PASSWORD, ADMIN_PASSWORD)"
  echo ">>> then run this script again."
  rm -f "$LOCK"
  exit 1
fi
cd "$APP_DIR"
$PHP_BIN artisan package:discover --ansi
grep -q "^APP_KEY=base64" .env || $PHP_BIN artisan key:generate --force

echo "== 6. Database =="
$PHP_BIN artisan config:clear
$PHP_BIN artisan migrate --force
$PHP_BIN artisan db:seed --class=FeeStructureSeeder --force
$PHP_BIN artisan db:seed --class=AdminUserSeeder --force
if grep -q "^SEED_DEMO=true" .env && [ ! -f storage/app/.demo_seeded ]; then
  $PHP_BIN artisan db:seed --class=PortalDemoSeeder --force && touch storage/app/.demo_seeded
fi

echo "== 7. Storage link, robots, permissions =="
[ -e public/storage ] || $PHP_BIN artisan storage:link || ln -s "$APP_DIR/storage/app/public" "$APP_DIR/public/storage"
if grep -q "^SITE_NOINDEX=true" .env; then printf "User-agent: *\nDisallow: /\n" > public/robots.txt; fi
chmod -R 775 storage bootstrap/cache

echo "== 8. Cache =="
$PHP_BIN artisan optimize:clear
$PHP_BIN artisan config:cache
$PHP_BIN artisan route:cache
$PHP_BIN artisan view:cache

echo ""
echo "Finished: $(date)"
echo "DONE. Document root of mdproject.aadritifk.co.in must be:  $APP_DIR/public"
echo "Open https://mdproject.aadritifk.co.in   and   https://mdproject.aadritifk.co.in/login"

#!/bin/bash
# After uploading changed files into ~/mdproject, run:  bash ~/mdproject-kit/update.sh
set -e
PHP_BIN="${PHP_BIN:-php}"
cd "${APP_DIR:-$HOME/public_html/mdproject}"
$PHP_BIN artisan down --retry=15 || true
trap '$PHP_BIN artisan up' EXIT           # bring the site back up even if a step fails
$PHP_BIN artisan migrate --force          # only runs new migrations
$PHP_BIN artisan db:seed --class=PortalContentSeeder --force   # safe: skips lists that already have data
$PHP_BIN artisan optimize:clear
$PHP_BIN artisan config:cache
$PHP_BIN artisan route:cache
$PHP_BIN artisan view:cache
chmod -R 775 storage bootstrap/cache
echo "Updated. If you changed CSS/JS, raise PORTAL_ASSET_VERSION in .env and run this again."

#!/usr/bin/env bash
# Creates a fresh Laravel project here and copies our files into it. Needs: PHP 8.2+, Composer, MySQL.
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"
composer create-project laravel/laravel "$HERE/app-tmp"
cp -r "$HERE/overlay/." "$HERE/app-tmp/"
cd "$HERE/app-tmp"
php artisan install:api --no-interaction || true          # enables routes/api.php in Laravel 11+
cp "$HERE/overlay/routes/api.php" routes/api.php           # re-apply our routes
sed -i 's/^DB_CONNECTION=.*/DB_CONNECTION=mysql/; s/^# DB_DATABASE=.*/DB_DATABASE=facility_db/; s/^DB_DATABASE=.*/DB_DATABASE=facility_db/' .env
echo "Edit DB_USERNAME / DB_PASSWORD in app-tmp/.env, create DB 'facility_db', then:  php artisan migrate && php artisan serve"

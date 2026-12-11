# SQL + Laravel

## Project Overview
Relational schema, SQL queries and a Laravel CRUD API for Facilities, Inspections, Complaints.

## Problem Statement
Relational schema, SQL queries and a Laravel CRUD API for Facilities, Inspections, Complaints.

## Features
- MySQL schema (users, departments, employees, facilities, inspections, complaints) with keys, indexes
- Queries: dept employees, avg/highest salary, poor facilities, complaint counts, inspection history
- Laravel API: migrations, Eloquent models + relationships, validation, resource routes

## Technology Stack
MySQL, PHP 8.2+, Laravel 11

## Architecture
See folder structure; code is split into small functions/components (UI -> logic/service -> data) with minimal duplication.

## Database Design
See `sql/` and `database/` folders.

## API Documentation
`apiResource` routes: /api/facilities, /api/inspections, /api/complaints

## Installation
Install the prerequisites for the stack above (Node 18+/Python 3.10+ as needed).

## Environment Variables
See `.env.example` in the relevant folder (if present). No secrets are committed.

## How to Run
SQL: `mysql -u root -p < sql/schema.sql && mysql -u root -p < sql/seed.sql`
Laravel: `cd laravel-api && ./setup.sh` then edit `.env`, `php artisan migrate && php artisan serve`

## Screenshots
_Add screenshots here (run the app and save images into a `screenshots/` folder)._

## Challenges Faced
Foreign key constraint errors when deleting parents.

## Solutions
Used cascadeOnDelete / ON DELETE rules.

## Future Improvements
Sanctum authentication, pagination.

# Modern JavaScript + Employee Dashboard

## Project Overview
Vanilla JS dashboard consuming JSON via fetch().

## Problem Statement
Vanilla JS dashboard consuming JSON via fetch().

## Features
- List, search, filter, sort, details, add, edit, delete
- Data fetched from employees.json and persisted in localStorage
- Concepts demo: closures, promises, async/await, destructuring, array methods

## Technology Stack
HTML, CSS, JavaScript (ES modules)

## Architecture
See folder structure; code is split into small functions/components (UI -> logic/service -> data) with minimal duplication.

## Database Design
Not applicable (JSON/CSV/file storage).

## API Documentation
Not applicable.

## Installation
Install the prerequisites for the stack above (Node 18+/Python 3.10+ as needed).

## Environment Variables
See `.env.example` in the relevant folder (if present). No secrets are committed.

## How to Run
`cd employee-dashboard && npx serve .` (or `python -m http.server`) then open the shown URL
`node javascript/concepts.js`

## Screenshots
_Add screenshots here (run the app and save images into a `screenshots/` folder)._

## Challenges Faced
fetch() fails when opening index.html directly (file://).

## Solutions
Serve over a local HTTP server.

## Future Improvements
Pagination, real REST API.

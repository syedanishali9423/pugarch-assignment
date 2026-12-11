# Angular + API integration

## Project Overview
Facility Inspection Dashboard.

## Problem Statement
Facility Inspection Dashboard.

## Features
- Dashboard metrics, facility list with search/filter/sort, details page
- Reactive-form inspection entry with validation, inspection history
- Typed models, service with HttpClient + RxJS, routing with params and guard

## Technology Stack
Angular 17, TypeScript, RxJS, json-server

## Architecture
See folder structure; code is split into small functions/components (UI -> logic/service -> data) with minimal duplication.

## Database Design
Not applicable (JSON/CSV/file storage).

## API Documentation
json-server REST endpoints /facilities and /inspections

## Installation
Install the prerequisites for the stack above (Node 18+/Python 3.10+ as needed).

## Environment Variables
See `.env.example` in the relevant folder (if present). No secrets are committed.

## How to Run
`cd angular-app && ./setup.sh`
Terminal 1: `cd api-integration && npx json-server@0.17.4 db.json --port 3000`
Terminal 2: `cd angular-app/facility-inspection && npx ng serve --open`

## Screenshots
_Add screenshots here (run the app and save images into a `screenshots/` folder)._

## Challenges Faced
CORS and API errors surfacing in the UI.

## Solutions
catchError in service and error signal in components.

## Future Improvements
Ionic mobile build, auth guard with real login.

# Next.js + Node/Express

## Project Overview
Next.js App Router frontend and layered Express REST API.

## Problem Statement
Next.js App Router frontend and layered Express REST API.

## Features
- Routes /employees, /employees/[id], /employees/create
- Express API with routes, controllers, services, models, middleware, utils
- Validation, API-key auth for writes, central error handling

## Technology Stack
Next.js 14, React, Express, Node.js

## Architecture
See folder structure; code is split into small functions/components (UI -> logic/service -> data) with minimal duplication.

## Database Design
Not applicable (JSON/CSV/file storage).

## API Documentation
`GET/POST /api/employees`, `GET/PUT/DELETE /api/employees/:id`

## Installation
Install the prerequisites for the stack above (Node 18+/Python 3.10+ as needed).

## Environment Variables
See `.env.example` in the relevant folder (if present). No secrets are committed.

## How to Run
`cd node-api && cp .env.example .env && npm i && npm start`
`cd nextjs-app && cp .env.example .env.local && npm i && npm run dev`

## Screenshots
_Add screenshots here (run the app and save images into a `screenshots/` folder)._

## Challenges Faced
Server vs client components (forms need `use client`).

## Solutions
Server components fetch data; the create form is a client component.

## Future Improvements
Edit/delete pages, real database, JWT auth.

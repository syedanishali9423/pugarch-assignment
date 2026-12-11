# TypeScript + React

## Project Overview
Employee Management Dashboard in React + TypeScript connected to the Day 7 API.

## Problem Statement
Employee Management Dashboard in React + TypeScript connected to the Day 7 API.

## Features
- Dashboard: total employees, average salary, departments
- List, search, filter, sort, details, add, edit, delete with validation
- Reusable components, custom hook `useEmployees`, API error handling

## Technology Stack
TypeScript, React 18, Vite

## Architecture
See folder structure; code is split into small functions/components (UI -> logic/service -> data) with minimal duplication.

## Database Design
Not applicable (JSON/CSV/file storage).

## API Documentation
Consumes Day 7 API

## Installation
Install the prerequisites for the stack above (Node 18+/Python 3.10+ as needed).

## Environment Variables
See `.env.example` in the relevant folder (if present). No secrets are committed.

## How to Run
1. Start API: `cd ../day-07/node-api && npm i && npm start`
2. `cd react-app && npm i && npm run dev`
TS demo: `npx tsx typescript/employee.ts`

## Screenshots
_Add screenshots here (run the app and save images into a `screenshots/` folder)._

## Challenges Faced
Typing generic form handlers.

## Solutions
Used `<K extends keyof EmployeeInput>` generic setter.

## Future Improvements
React Query, routing, tests with Vitest.

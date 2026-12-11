# Programming fundamentals & problem solving

## Project Overview
Build strong fundamentals and an Employee Management CLI.

## Problem Statement
Build strong fundamentals and an Employee Management CLI.

## Features
- 19 solved problems (strings, arrays, stack, queue, Kadane, recursion, binary search)
- Employee CLI: Add, Update, Delete, Search, List, Highest/Average salary, Department filter

## Technology Stack
JavaScript (Node.js), Git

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
Run tests: `cd exercises && node exercises.js`
Run CLI: `cd employee-management && node app.js`

## Screenshots
_Add screenshots here (run the app and save images into a `screenshots/` folder)._

## Challenges Faced
Reading user input asynchronously with readline.

## Solutions
Wrapped readline in promises (`ask()`) and used async/await.

## Future Improvements
Add unit tests for CLI, input validation library.

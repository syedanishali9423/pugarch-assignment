# Python development

## Project Overview
Learn Python and build a JSON-backed student management system plus a CSV analyzer.

## Problem Statement
Learn Python and build a JSON-backed student management system plus a CSV analyzer.

## Features
- Exercises on OOP, lambdas, comprehensions, file I/O, exceptions
- Management system: Add/Update/Delete/Search/Filter/Sort/Statistics with JSON storage
- CSV analyzer: counts, missing values, duplicates, averages, min/max, category stats

## Technology Stack
Python 3 (stdlib only)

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
`python python-exercises/exercises.py`
`python management-system/main.py`
`python csv-analysis/analyze.py sample.csv department`

## Screenshots
_Add screenshots here (run the app and save images into a `screenshots/` folder)._

## Challenges Faced
Handling corrupted/missing JSON file.

## Solutions
try/except around load; default to empty list.

## Future Improvements
Switch to SQLite, add pytest tests.

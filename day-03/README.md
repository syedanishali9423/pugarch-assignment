# Data analysis with NumPy/Pandas/Matplotlib

## Project Overview
Clean and analyze a facility hygiene dataset.

## Problem Statement
Clean and analyze a facility hygiene dataset.

## Features
- Synthetic raw dataset with missing, duplicate, invalid values and outliers
- Cleaning: drop duplicates, median imputation, IQR outlier capping
- 3 insights + 5 charts (2 bar, histogram, scatter, line)

## Technology Stack
Python, NumPy, Pandas, Matplotlib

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
`pip install pandas numpy matplotlib`
`cd dataset && python generate_dataset.py`
`cd ../data-cleaning && python clean.py`
`cd ../analysis && python analysis.py`

## Screenshots
_Add screenshots here (run the app and save images into a `screenshots/` folder)._

## Challenges Faced
Invalid values (score 55, waste -20) hidden among valid numbers.

## Solutions
Used range checks (`between`) and converted invalid values to NaN before imputing.

## Future Improvements
Interactive dashboard with Plotly.

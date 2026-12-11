# Final project - Smart Hygiene Risk Prediction System (AI/ML)

## Project Overview
Predict facility hygiene risk from inspection data and expose predictions through an API.

## Problem Statement
Predict facility hygiene risk from inspection data and expose predictions through an API.

## Features
- Preprocessing, EDA (correlation heatmap, class distribution), feature selection (ANOVA)
- Compared Logistic Regression, Decision Tree, Random Forest with 5-fold CV
- Visualizations: confusion matrix, feature importance
- Bonus: Flask `/predict` API + HTML frontend

## Technology Stack
Python, scikit-learn, Pandas, Matplotlib, Flask, HTML/JS

## Architecture
See folder structure; code is split into small functions/components (UI -> logic/service -> data) with minimal duplication.

## Database Design
Not applicable (JSON/CSV/file storage).

## API Documentation
`POST /predict` with the 6 feature values -> `{risk, probability}`

## Installation
Install the prerequisites for the stack above (Node 18+/Python 3.10+ as needed).

## Environment Variables
See `.env.example` in the relevant folder (if present). No secrets are committed.

## How to Run
`pip install -r requirements.txt`
`cd ml && python pipeline.py`
`cd ../backend && python app.py`
Open `frontend/index.html` in a browser

## Screenshots
_Add screenshots here (run the app and save images into a `screenshots/` folder)._

## Challenges Faced
Imbalanced/invalid data and avoiding leakage.

## Solutions
Median imputation, IQR capping, stratified split, scaler inside Pipeline.

## Future Improvements
Real inspection data, model monitoring, Docker, database storage.

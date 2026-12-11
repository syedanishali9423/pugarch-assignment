# Machine learning: hygiene risk prediction

## Project Overview
Predict whether a facility is high hygiene risk.

## Problem Statement
Predict whether a facility is high hygiene risk.

## Features
- Pipeline: cleaning, feature engineering, split, train, predict, evaluate
- Compared Logistic Regression vs Random Forest (accuracy, precision, recall, F1, confusion matrix)

## Technology Stack
Python, scikit-learn, Pandas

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
`pip install scikit-learn pandas matplotlib joblib`
`cd preprocessing && python preprocess.py`
`cd ../models && python train.py`

## Screenshots
_Add screenshots here (run the app and save images into a `screenshots/` folder)._

## Challenges Faced
Avoiding data leakage: the label is not a direct column of the features and the split is stratified.

## Solutions
Fit scaler inside a Pipeline so it only sees training data.

## Future Improvements
Hyperparameter tuning, real inspection data, cross-validation.

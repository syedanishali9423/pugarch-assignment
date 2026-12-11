"""Cleaning + feature engineering -> ../dataset/hygiene_data.csv
Target `risk` (1 = high risk) is derived from an inspector-style weighted score plus noise,
so the model must learn the pattern rather than read the label directly."""
import numpy as np, pandas as pd
rng = np.random.default_rng(7)
df = pd.read_csv("../dataset/facility_clean.csv")
df = df.drop_duplicates().dropna()
df["complaints_per_100_visitors"] = df["complaints"] / df["footfall"] * 100          # engineered feature
score = (10 - df["cleanliness_score"]) * 1.2 + df["odor_score"] * 0.8 + df["waste_level"] / 12 \
        + df["complaints"] * 0.6 + df["hours_since_cleaning"] * 0.3 + rng.normal(0, 1.5, len(df))
df["risk"] = (score > score.median()).astype(int)
df.to_csv("../dataset/hygiene_data.csv", index=False)
print(df["risk"].value_counts())

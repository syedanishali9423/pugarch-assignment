"""Generates a realistic raw facility dataset (with injected missing, duplicate, invalid values and outliers)."""
import numpy as np, pandas as pd
rng = np.random.default_rng(42)
n = 300
locations = ["Pune", "Nagpur", "Mumbai", "Amravati", "Nashik"]
clean = rng.integers(2, 11, n)
df = pd.DataFrame({
    "facility_id": np.arange(1, n + 1),
    "location": rng.choice(locations, n),
    "cleanliness_score": clean,
    "odor_score": np.clip(10 - clean + rng.integers(-2, 3, n), 0, 10),
    "waste_level": np.clip((10 - clean) * 8 + rng.integers(0, 25, n), 0, 100),
    "water_availability": rng.choice(["Yes", "No"], n, p=[0.8, 0.2]),
    "footfall": rng.integers(50, 1500, n),
    "complaints": np.clip(((10 - clean) + rng.integers(-1, 4, n)), 0, None),
    "inspection_date": pd.to_datetime("2026-01-01") + pd.to_timedelta(rng.integers(0, 300, n), unit="D"),
})
df["hours_since_cleaning"] = np.clip(rng.integers(1, 12, n) + (10 - clean), 1, 24)
df.loc[rng.choice(n, 12, replace=False), "cleanliness_score"] = np.nan       # missing
df.loc[rng.choice(n, 8, replace=False), "waste_level"] = np.nan
df.loc[5, "cleanliness_score"] = 55                                            # invalid (>10)
df.loc[17, "waste_level"] = -20                                                # invalid (<0)
df.loc[30, "footfall"] = 90000                                                 # outlier
df = pd.concat([df, df.sample(10, random_state=1)])                            # duplicates
df.to_csv("facility_raw.csv", index=False)
print("saved", df.shape)

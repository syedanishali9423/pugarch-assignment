"""Clean raw facility data -> ../dataset/facility_clean.csv"""
import pandas as pd
df = pd.read_csv("../dataset/facility_raw.csv", parse_dates=["inspection_date"])
print("Raw shape:", df.shape)
print("Missing:\n", df.isna().sum()[df.isna().sum() > 0])
print("Duplicates:", df.duplicated().sum())
df = df.drop_duplicates()
# invalid values -> NaN, then impute with median
df.loc[~df["cleanliness_score"].between(0, 10), "cleanliness_score"] = pd.NA
df.loc[~df["waste_level"].between(0, 100), "waste_level"] = pd.NA
for c in ["cleanliness_score", "waste_level"]:
    df[c] = df[c].astype(float); df[c] = df[c].fillna(df[c].median())
# outliers: IQR rule on footfall (cap values)
q1, q3 = df["footfall"].quantile([0.25, 0.75]); iqr = q3 - q1
upper = q3 + 1.5 * iqr
print("Footfall outliers:", (df["footfall"] > upper).sum())
df["footfall"] = df["footfall"].clip(upper=upper)
df.to_csv("../dataset/facility_clean.csv", index=False)
print("Clean shape:", df.shape)

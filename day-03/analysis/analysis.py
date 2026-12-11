"""Statistics + insights + 5 visualizations (saved to ../visualizations)."""
import pandas as pd, matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
df = pd.read_csv("../dataset/facility_clean.csv", parse_dates=["inspection_date"])
print(df.describe().round(2))

# ---- Insights ----
corr = df[["cleanliness_score", "odor_score", "waste_level", "complaints", "footfall"]].corr()
print("\nInsight 1: corr(cleanliness, complaints) =", round(corr.loc["cleanliness_score", "complaints"], 2))
worst = df.groupby("location")["cleanliness_score"].mean().sort_values()
print("Insight 2: lowest avg cleanliness location =", worst.index[0], round(worst.iloc[0], 2))
print("Insight 3: avg complaints by water availability:\n", df.groupby("water_availability")["complaints"].mean().round(2))

out = "../visualizations/"
df.groupby("location")["cleanliness_score"].mean().plot(kind="bar", title="Avg cleanliness by location", color="teal")
plt.ylabel("score"); plt.tight_layout(); plt.savefig(out + "bar_cleanliness_by_location.png"); plt.clf()
df.groupby("location")["complaints"].sum().plot(kind="bar", title="Total complaints by location", color="tomato")
plt.tight_layout(); plt.savefig(out + "bar_complaints_by_location.png"); plt.clf()
df["waste_level"].plot(kind="hist", bins=20, title="Waste level distribution"); plt.xlabel("waste level")
plt.tight_layout(); plt.savefig(out + "hist_waste_level.png"); plt.clf()
plt.scatter(df["cleanliness_score"], df["complaints"], alpha=0.5); plt.xlabel("cleanliness"); plt.ylabel("complaints")
plt.title("Cleanliness vs complaints"); plt.tight_layout(); plt.savefig(out + "scatter_cleanliness_complaints.png"); plt.clf()
df.set_index("inspection_date").resample("ME")["cleanliness_score"].mean().plot(title="Monthly avg cleanliness (line)", marker="o")
plt.tight_layout(); plt.savefig(out + "line_monthly_cleanliness.png")
print("Saved 5 charts")

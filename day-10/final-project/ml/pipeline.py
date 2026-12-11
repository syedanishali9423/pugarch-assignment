"""Smart Hygiene Risk Prediction - full pipeline: preprocessing -> EDA -> feature selection -> training -> evaluation -> visualization.
Run: python pipeline.py"""
import joblib, numpy as np, pandas as pd, matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.feature_selection import SelectKBest, f_classif
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import classification_report, confusion_matrix, ConfusionMatrixDisplay, f1_score

OUT = "outputs/"
FEATURES = ["cleanliness_score", "odor_score", "waste_level", "complaints", "footfall", "hours_since_cleaning"]

# 1. Preprocessing -------------------------------------------------------------
df = pd.read_csv("../database/facility_raw.csv", parse_dates=["inspection_date"]).drop_duplicates()
df.loc[~df["cleanliness_score"].between(0, 10), "cleanliness_score"] = np.nan
df.loc[~df["waste_level"].between(0, 100), "waste_level"] = np.nan
for c in ["cleanliness_score", "waste_level"]: df[c] = df[c].fillna(df[c].median())
df["footfall"] = df["footfall"].clip(upper=df["footfall"].quantile(0.75) + 1.5 * (df["footfall"].quantile(0.75) - df["footfall"].quantile(0.25)))
rng = np.random.default_rng(7)
score = (10 - df["cleanliness_score"]) * 1.2 + df["odor_score"] * 0.8 + df["waste_level"] / 12 + df["complaints"] * 0.6 + df["hours_since_cleaning"] * 0.3 + rng.normal(0, 1.5, len(df))
df["risk"] = (score > score.median()).astype(int)       # 1 = high hygiene risk
df.to_csv(OUT + "clean_dataset.csv", index=False)

# 2. EDA ------------------------------------------------------------------------
corr = df[FEATURES + ["risk"]].corr()
plt.figure(figsize=(7, 5)); plt.imshow(corr, cmap="coolwarm"); plt.colorbar()
plt.xticks(range(len(corr)), corr.columns, rotation=60, ha="right"); plt.yticks(range(len(corr)), corr.columns); plt.title("Correlation heatmap")
plt.tight_layout(); plt.savefig(OUT + "eda_correlation.png"); plt.close()
df["risk"].value_counts().rename({0: "Low", 1: "High"}).plot(kind="bar", title="Risk class distribution"); plt.tight_layout(); plt.savefig(OUT + "eda_risk_distribution.png"); plt.close()

# 3. Feature selection ----------------------------------------------------------
X, y = df[FEATURES], df["risk"]
skb = SelectKBest(f_classif, k=5).fit(X, y)
print("Top-5 features (ANOVA F):", list(X.columns[skb.get_support()]))

# 4. Training + comparison (5-fold CV, then held-out test) ------------------------
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
models = {"LogisticRegression": make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000)),
          "DecisionTree": DecisionTreeClassifier(max_depth=5, random_state=42),
          "RandomForest": RandomForestClassifier(n_estimators=200, random_state=42)}
best, best_f1, lines = None, -1, []
for n, m in models.items():
    cv = cross_val_score(m, X_tr, y_tr, cv=5, scoring="f1").mean()
    m.fit(X_tr, y_tr); f1 = f1_score(y_te, m.predict(X_te)); lines.append(f"{n}: cv_f1={cv:.3f} test_f1={f1:.3f}")
    if f1 > best_f1: best, best_f1, best_name = m, f1, n
pred = best.predict(X_te)
lines += [f"\nBEST: {best_name}\n", classification_report(y_te, pred, target_names=["Low", "High"])]
open(OUT + "evaluation.txt", "w").write("\n".join(lines)); print("\n".join(lines))

# 5. Visualization ----------------------------------------------------------------
ConfusionMatrixDisplay(confusion_matrix(y_te, pred), display_labels=["Low", "High"]).plot(); plt.title(best_name); plt.savefig(OUT + "confusion_matrix.png"); plt.close()
if best_name == "RandomForest":
    pd.Series(best.feature_importances_, FEATURES).sort_values().plot(kind="barh", title="Feature importance"); plt.tight_layout(); plt.savefig(OUT + "feature_importance.png"); plt.close()
joblib.dump({"model": best, "features": FEATURES}, OUT + "model.pkl")
res = X_te.copy(); res["actual"] = y_te; res["predicted"] = pred; res.to_csv(OUT + "predictions.csv", index=False)

"""Train + compare Logistic Regression and Random Forest, evaluate, predict.
Workflow: dataset -> cleaning -> EDA -> feature engineering -> split -> train -> predict -> evaluate"""
import joblib, pandas as pd, matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix, ConfusionMatrixDisplay

FEATURES = ["cleanliness_score", "odor_score", "waste_level", "complaints", "footfall", "hours_since_cleaning"]
df = pd.read_csv("../dataset/hygiene_data.csv")
X, y = df[FEATURES], df["risk"]
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)

models = {
    "LogisticRegression": make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000)),
    "RandomForest": RandomForestClassifier(n_estimators=200, random_state=42),
}
report, best, best_f1 = [], None, -1
for name, m in models.items():
    m.fit(X_tr, y_tr); p = m.predict(X_te)
    acc, pre, rec, f1 = accuracy_score(y_te, p), precision_score(y_te, p), recall_score(y_te, p), f1_score(y_te, p)
    report.append(f"{name}: accuracy={acc:.3f} precision={pre:.3f} recall={rec:.3f} f1={f1:.3f}")
    ConfusionMatrixDisplay(confusion_matrix(y_te, p)).plot(); plt.title(name)
    plt.savefig(f"../evaluation/confusion_{name}.png"); plt.close()
    if f1 > best_f1: best, best_f1, best_name = m, f1, name
report.append(f"BEST MODEL: {best_name}")
open("../evaluation/metrics.txt", "w").write("\n".join(report)); print("\n".join(report))

joblib.dump(best, "best_model.pkl")
out = X_te.copy(); out["actual"] = y_te; out["predicted"] = best.predict(X_te)
out["risk_probability"] = best.predict_proba(X_te)[:, 1].round(3)
out.to_csv("../predictions/predictions.csv", index=False)

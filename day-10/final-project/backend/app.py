"""Prediction API (bonus). Run: python app.py  -> http://localhost:5000
POST /predict  {"cleanliness_score":4,"odor_score":7,"waste_level":70,"complaints":8,"footfall":900,"hours_since_cleaning":14}"""
import joblib, os, pandas as pd
from flask import Flask, jsonify, request
app = Flask(__name__)
bundle = joblib.load(os.path.join(os.path.dirname(__file__), "../ml/outputs/model.pkl"))
MODEL, FEATURES = bundle["model"], bundle["features"]

@app.after_request
def cors(r): r.headers["Access-Control-Allow-Origin"] = "*"; r.headers["Access-Control-Allow-Headers"] = "Content-Type"; return r

@app.get("/health")
def health(): return jsonify(status="ok")

@app.route("/predict", methods=["POST", "OPTIONS"])
def predict():
    if request.method == "OPTIONS": return "", 204
    data = request.get_json(silent=True) or {}
    missing = [f for f in FEATURES if f not in data]
    if missing: return jsonify(error=f"Missing fields: {missing}"), 400
    try: row = pd.DataFrame([{f: float(data[f]) for f in FEATURES}])
    except (TypeError, ValueError): return jsonify(error="All values must be numbers"), 400
    p = float(MODEL.predict_proba(row)[0][1])
    return jsonify(risk="High" if p >= 0.5 else "Low", probability=round(p, 3))

if __name__ == "__main__": app.run(port=5000, debug=True)

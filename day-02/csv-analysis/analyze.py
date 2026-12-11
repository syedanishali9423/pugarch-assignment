"""CSV analyzer: record count, missing values, duplicates, averages, min/max, category stats.
Usage: python analyze.py sample.csv category_column"""
import csv, sys, statistics
from collections import defaultdict

def analyze(path, cat_col):
    with open(path, newline="") as f: rows = list(csv.DictReader(f))
    print("Records:", len(rows))
    cols = rows[0].keys()
    print("Missing:", {c: sum(1 for r in rows if not (r[c] or "").strip()) for c in cols})
    seen, dups = set(), 0
    for r in rows:
        t = tuple(r.values()); dups += t in seen; seen.add(t)
    print("Duplicates:", dups)
    numeric = {}
    for c in cols:
        try: numeric[c] = [float(r[c]) for r in rows if (r[c] or "").strip()]
        except ValueError: pass
    for c, v in numeric.items(): print(f"{c}: avg={statistics.mean(v):.2f} min={min(v)} max={max(v)}")
    groups = defaultdict(list)
    for r in rows:
        for c, v in numeric.items():
            if (r[c] or "").strip(): groups[(r[cat_col], c)].append(float(r[c]))
    print("Category-wise averages:")
    for (cat, c), v in sorted(groups.items()): print(f"  {cat} / {c}: {statistics.mean(v):.2f}")

if __name__ == "__main__":
    analyze(sys.argv[1] if len(sys.argv) > 1 else "sample.csv", sys.argv[2] if len(sys.argv) > 2 else "department")

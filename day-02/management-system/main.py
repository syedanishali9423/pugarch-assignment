"""Student management system. Run: python main.py  (stores data in students.json)"""
import json, os, statistics
FILE = os.path.join(os.path.dirname(__file__), "students.json")

class StudentStore:
    def __init__(self, path=FILE):
        self.path = path
        self.data = self._load()
    def _load(self):
        try:
            with open(self.path) as f: return json.load(f)
        except (FileNotFoundError, json.JSONDecodeError): return []
    def _save(self):
        with open(self.path, "w") as f: json.dump(self.data, f, indent=2)
    def add(self, name, branch, marks):
        if not name or marks < 0 or marks > 100: raise ValueError("Invalid name or marks (0-100)")
        sid = max((s["id"] for s in self.data), default=0) + 1
        self.data.append({"id": sid, "name": name, "branch": branch, "marks": marks}); self._save(); return sid
    def update(self, sid, **fields):
        s = self.get(sid)
        s.update({k: v for k, v in fields.items() if v not in (None, "")}); self._save()
    def delete(self, sid):
        s = self.get(sid); self.data.remove(s); self._save()
    def get(self, sid):
        for s in self.data:
            if s["id"] == sid: return s
        raise KeyError(f"Student {sid} not found")
    def search(self, text): return [s for s in self.data if text.lower() in s["name"].lower()]
    def filter_branch(self, branch): return [s for s in self.data if s["branch"].lower() == branch.lower()]
    def sort_by(self, key="marks", reverse=True): return sorted(self.data, key=lambda s: s[key], reverse=reverse)
    def stats(self):
        m = [s["marks"] for s in self.data]
        if not m: return {}
        return {"count": len(m), "average": round(statistics.mean(m), 2), "min": min(m), "max": max(m)}

def show(rows):
    for s in rows: print(f'{s["id"]:>3} {s["name"]:<18}{s["branch"]:<8}{s["marks"]}')
    if not rows: print("No records.")

def main():
    st = StudentStore()
    menu = "\n1 Add 2 Update 3 Delete 4 Search 5 Filter 6 Sort 7 Statistics 8 List 0 Exit"
    while True:
        print(menu)
        c = input("Choice: ").strip()
        try:
            if c == "1": print("Added id", st.add(input("Name: "), input("Branch: "), float(input("Marks: "))))
            elif c == "2":
                sid = int(input("Id: ")); m = input("New marks (blank=skip): ")
                st.update(sid, name=input("New name (blank=skip): "), marks=float(m) if m else None)
            elif c == "3": st.delete(int(input("Id: ")))
            elif c == "4": show(st.search(input("Name: ")))
            elif c == "5": show(st.filter_branch(input("Branch: ")))
            elif c == "6": show(st.sort_by(input("Sort by (name/marks/branch): ") or "marks"))
            elif c == "7": print(st.stats())
            elif c == "8": show(st.data)
            elif c == "0": break
        except (ValueError, KeyError) as e: print("Error:", e)

if __name__ == "__main__": main()

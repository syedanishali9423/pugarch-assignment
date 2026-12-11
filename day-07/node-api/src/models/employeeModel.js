// Data-access layer: JSON file acts as the database.
const fs = require("fs"); const path = require("path");
const FILE = path.join(__dirname, "../data/employees.json");
const read = () => JSON.parse(fs.readFileSync(FILE, "utf8"));
const write = (d) => fs.writeFileSync(FILE, JSON.stringify(d, null, 2));
module.exports = {
  findAll: () => read(),
  findById: (id) => read().find((e) => e.id === id),
  create(data) { const all = read(); const e = { id: Math.max(0, ...all.map((x) => x.id)) + 1, ...data }; all.push(e); write(all); return e; },
  update(id, data) { const all = read(); const i = all.findIndex((e) => e.id === id); if (i < 0) return null; all[i] = { ...all[i], ...data, id }; write(all); return all[i]; },
  remove(id) { const all = read(); const n = all.filter((e) => e.id !== id); if (n.length === all.length) return false; write(n); return true; },
};

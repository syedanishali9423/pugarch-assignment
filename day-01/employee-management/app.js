// Employee Management CLI. Run: node app.js   (data stored in employees.json)
const fs = require("fs");
const readline = require("readline");
const FILE = __dirname + "/employees.json";

const load = () => { try { return JSON.parse(fs.readFileSync(FILE, "utf8")); } catch { return []; } };
const save = (d) => fs.writeFileSync(FILE, JSON.stringify(d, null, 2));
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise((r) => rl.question(q, r));
const show = (list) => (list.length ? console.table(list) : console.log("No records."));

async function add() {
  const data = load();
  const id = data.length ? Math.max(...data.map((e) => e.id)) + 1 : 1;
  const name = (await ask("Name: ")).trim();
  const department = (await ask("Department: ")).trim();
  const salary = Number(await ask("Salary: "));
  if (!name || !department || Number.isNaN(salary) || salary < 0) return console.log("Invalid input.");
  data.push({ id, name, department, salary });
  save(data); console.log("Added with id", id);
}
async function update() {
  const data = load(); const e = data.find((x) => x.id === Number(await ask("Employee id: ")));
  if (!e) return console.log("Not found.");
  const name = await ask(`Name (${e.name}): `), dep = await ask(`Department (${e.department}): `), sal = await ask(`Salary (${e.salary}): `);
  if (name) e.name = name; if (dep) e.department = dep; if (sal && !Number.isNaN(Number(sal))) e.salary = Number(sal);
  save(data); console.log("Updated.");
}
async function remove() {
  const id = Number(await ask("Employee id: ")); const data = load(); const n = data.filter((x) => x.id !== id);
  if (n.length === data.length) return console.log("Not found.");
  save(n); console.log("Deleted.");
}
async function search() { const t = (await ask("Search name: ")).toLowerCase(); show(load().filter((e) => e.name.toLowerCase().includes(t))); }
function highest() { const d = load(); if (!d.length) return console.log("No records."); show([d.reduce((a, b) => (b.salary > a.salary ? b : a))]); }
function average() { const d = load(); console.log(d.length ? "Average salary: " + (d.reduce((s, e) => s + e.salary, 0) / d.length).toFixed(2) : "No records."); }
async function byDept() { const t = (await ask("Department: ")).toLowerCase(); show(load().filter((e) => e.department.toLowerCase() === t)); }

const menu = `
1 Add  2 Update  3 Delete  4 Search  5 List  6 Highest Salary  7 Average Salary  8 Department Filter  0 Exit`;
(async function main() {
  while (true) {
    console.log(menu);
    const c = (await ask("Choice: ")).trim();
    if (c === "1") await add(); else if (c === "2") await update(); else if (c === "3") await remove();
    else if (c === "4") await search(); else if (c === "5") show(load()); else if (c === "6") highest();
    else if (c === "7") average(); else if (c === "8") await byDept();
    else if (c === "0") { rl.close(); break; } else console.log("Invalid choice.");
  }
})();

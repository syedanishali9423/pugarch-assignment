import type { Employee } from "../types";
export default function Stats({ employees }: { employees: Employee[] }) {
  const avg = employees.length ? employees.reduce((s, e) => s + e.salary, 0) / employees.length : 0;
  const deps = new Set(employees.map((e) => e.department)).size;
  return <div className="cards"><div className="card">Total employees<b>{employees.length}</b></div>
    <div className="card">Average salary<b>₹{Math.round(avg).toLocaleString("en-IN")}</b></div><div className="card">Departments<b>{deps}</b></div></div>;
}

import { useMemo, useState } from "react";
import { useEmployees } from "./useEmployees"; import Stats from "./components/Stats"; import EmployeeForm from "./components/EmployeeForm"; import EmployeeTable from "./components/EmployeeTable";
import type { Employee, SortKey } from "./types";
export default function App() {
  const { employees, loading, error, add, edit, remove } = useEmployees();
  const [search, setSearch] = useState(""); const [dept, setDept] = useState(""); const [sort, setSort] = useState<SortKey>("name");
  const [editing, setEditing] = useState<Employee | null>(null); const [selected, setSelected] = useState<Employee | null>(null);
  const departments = useMemo(() => [...new Set(employees.map((e) => e.department))], [employees]);
  const shown = useMemo(() => employees.filter((e) => e.name.toLowerCase().includes(search.toLowerCase()) && (!dept || e.department === dept))
    .sort((a, b) => (sort === "salary" ? b.salary - a.salary : a.name.localeCompare(b.name))), [employees, search, dept, sort]);
  return <div className="container"><h1>Employee Management Dashboard</h1>
    <Stats employees={employees} />
    <EmployeeForm editing={editing} onCancel={() => setEditing(null)} onSubmit={(d) => { editing ? edit(editing.id, d) : add(d); setEditing(null); }} />
    <div className="bar"><input placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
      <select value={dept} onChange={(e) => setDept(e.target.value)}><option value="">All departments</option>{departments.map((d) => <option key={d}>{d}</option>)}</select>
      <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)}><option value="name">Sort by name</option><option value="salary">Sort by salary</option></select></div>
    {error && <p className="error">{error} (is the API running on port 4000?)</p>}
    {loading ? <p>Loading…</p> : <EmployeeTable employees={shown} onView={setSelected} onEdit={setEditing} onDelete={(e) => confirm(`Delete ${e.name}?`) && remove(e.id)} />}
    {selected && <div className="card" style={{ marginTop: 12 }}><h3>{selected.name}</h3><p>ID {selected.id} · {selected.department} · ₹{selected.salary.toLocaleString("en-IN")} · {selected.email}</p><button className="alt" onClick={() => setSelected(null)}>Close</button></div>}
  </div>;
}

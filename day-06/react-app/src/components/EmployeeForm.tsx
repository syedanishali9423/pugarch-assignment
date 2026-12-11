import { useEffect, useState } from "react"; import type { Employee, EmployeeInput } from "../types";
const empty: EmployeeInput = { name: "", department: "", salary: 0, email: "" };
interface Props { editing: Employee | null; onSubmit: (d: EmployeeInput) => void; onCancel: () => void; }
export default function EmployeeForm({ editing, onSubmit, onCancel }: Props) {
  const [form, setForm] = useState<EmployeeInput>(empty); const [error, setError] = useState("");
  useEffect(() => setForm(editing ?? empty), [editing]);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name.trim().length < 2) return setError("Name must be at least 2 characters");
    if (!form.department.trim()) return setError("Department is required");
    if (form.salary < 0 || Number.isNaN(form.salary)) return setError("Salary must be positive");
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setError("Email is invalid");
    setError(""); onSubmit({ ...form, name: form.name.trim() }); setForm(empty);
  };
  const set = <K extends keyof EmployeeInput>(k: K, v: EmployeeInput[K]) => setForm({ ...form, [k]: v });
  return <form className="form" onSubmit={submit}>
    <input placeholder="Name" value={form.name} onChange={(e) => set("name", e.target.value)} />
    <input placeholder="Department" value={form.department} onChange={(e) => set("department", e.target.value)} />
    <input type="number" placeholder="Salary" value={form.salary || ""} onChange={(e) => set("salary", Number(e.target.value))} />
    <input placeholder="Email" value={form.email} onChange={(e) => set("email", e.target.value)} />
    <button type="submit">{editing ? "Update" : "Add"}</button>{editing && <button type="button" className="alt" onClick={onCancel}>Cancel</button>}
    {error && <span className="error">{error}</span>}</form>;
}

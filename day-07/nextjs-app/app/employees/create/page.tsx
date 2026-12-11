"use client";   // client component: uses state + events
import { useState } from "react"; import { useRouter } from "next/navigation"; import { createEmployee } from "@/lib/api";
export default function CreateEmployee() {
  const router = useRouter(); const [error, setError] = useState("");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const f = new FormData(e.currentTarget);
    try { await createEmployee({ name: String(f.get("name")), department: String(f.get("department")), salary: Number(f.get("salary")), email: String(f.get("email")) }); router.push("/employees"); router.refresh(); }
    catch (err) { setError((err as Error).message); }
  }
  return <form onSubmit={onSubmit} style={{ display: "grid", gap: 8, maxWidth: 360 }}><h1>Add employee</h1>
    <input name="name" placeholder="Name" required minLength={2} /><input name="department" placeholder="Department" required />
    <input name="salary" type="number" placeholder="Salary" required min={0} /><input name="email" type="email" placeholder="Email" required />
    <button type="submit">Create</button>{error && <p style={{ color: "crimson" }}>{error}</p>}</form>;
}

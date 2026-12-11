export interface Employee { id: number; name: string; department: string; salary: number; email: string; }
const BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";
export async function getEmployees(): Promise<Employee[]> {
  const res = await fetch(`${BASE}/employees`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to load employees. Is the Node API running?");
  return res.json();
}
export async function getEmployee(id: string): Promise<Employee | null> {
  const res = await fetch(`${BASE}/employees/${id}`, { cache: "no-store" });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Failed to load employee");
  return res.json();
}
export async function createEmployee(d: Omit<Employee, "id">): Promise<Employee> {   // used from a client component
  const res = await fetch(`${BASE}/employees`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) });
  if (!res.ok) throw new Error((await res.json()).error ?? "Create failed");
  return res.json();
}
export { BASE };

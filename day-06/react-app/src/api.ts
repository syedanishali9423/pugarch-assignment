import type { Employee, EmployeeInput } from "./types";
const BASE = import.meta.env.VITE_API_URL ?? "http://localhost:4000/api";
async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, { headers: { "Content-Type": "application/json" }, ...init });
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error ?? `HTTP ${res.status}`);
  return res.status === 204 ? (undefined as T) : res.json();
}
export const api = {
  list: () => request<Employee[]>("/employees"),
  create: (d: EmployeeInput) => request<Employee>("/employees", { method: "POST", body: JSON.stringify(d) }),
  update: (id: number, d: EmployeeInput) => request<Employee>(`/employees/${id}`, { method: "PUT", body: JSON.stringify(d) }),
  remove: (id: number) => request<void>(`/employees/${id}`, { method: "DELETE" }),
};

import { useCallback, useEffect, useState } from "react"; import { api } from "./api"; import type { Employee, EmployeeInput } from "./types";
export function useEmployees() {                       // custom hook
  const [employees, setEmployees] = useState<Employee[]>([]); const [loading, setLoading] = useState(true); const [error, setError] = useState("");
  const run = useCallback(async (fn: () => Promise<unknown>) => { try { setError(""); await fn(); setEmployees(await api.list()); } catch (e) { setError((e as Error).message); } finally { setLoading(false); } }, []);
  useEffect(() => { run(async () => {}); }, [run]);
  return { employees, loading, error,
    add: (d: EmployeeInput) => run(() => api.create(d)), edit: (id: number, d: EmployeeInput) => run(() => api.update(id, d)), remove: (id: number) => run(() => api.remove(id)) };
}

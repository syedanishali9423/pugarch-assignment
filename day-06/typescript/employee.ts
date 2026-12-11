// Day 5 employee logic converted to TypeScript. Run: npx tsx employee.ts
export type Department = "Engineering" | "HR" | "Finance";        // union type
export enum Role { Junior, Senior, Lead }                          // enum
export interface Employee { id: number; name: string; department: Department; salary: number; email: string; role?: Role; } // optional prop
export type EmployeeInput = Omit<Employee, "id">;                  // type alias

export function isEmployee(x: unknown): x is Employee {            // type guard
  const e = x as Employee;
  return typeof e === "object" && e !== null && typeof e.id === "number" && typeof e.name === "string";
}
export class Repository<T extends { id: number }> {                // generics + class
  private items: T[] = [];
  add(item: Omit<T, "id">): T { const n = { ...item, id: this.items.length + 1 } as T; this.items.push(n); return n; }
  all(): T[] { return [...this.items]; }
  find(id: number): T | undefined { return this.items.find((i) => i.id === id); }
}
export const averageSalary = (list: Employee[]): number => (list.length ? list.reduce((s, e) => s + e.salary, 0) / list.length : 0);
export function describe(v: string | number): string { return typeof v === "string" ? v.toUpperCase() : v.toFixed(2); } // narrowing

const repo = new Repository<Employee>();
repo.add({ name: "Asha", department: "Engineering", salary: 60000, email: "a@x.com" });
repo.add({ name: "Ravi", department: "HR", salary: 45000, email: "r@x.com" });
console.log(repo.all(), averageSalary(repo.all()), describe("ts"), describe(3));

export interface Employee { id: number; name: string; department: string; salary: number; email: string; }
export type EmployeeInput = Omit<Employee, "id">;
export type SortKey = "name" | "salary";

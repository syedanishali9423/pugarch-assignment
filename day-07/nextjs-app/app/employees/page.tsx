import Link from "next/link"; import { getEmployees } from "@/lib/api";   // server component: fetches on the server
export default async function EmployeesPage() {
  const employees = await getEmployees();
  const avg = employees.length ? Math.round(employees.reduce((s, e) => s + e.salary, 0) / employees.length) : 0;
  return <div><h1>Employees</h1><p>Total: {employees.length} · Average salary: ₹{avg.toLocaleString("en-IN")}</p>
    <table width="100%" cellPadding={8}><thead><tr align="left"><th>Name</th><th>Department</th><th>Salary</th></tr></thead><tbody>
      {employees.map((e) => <tr key={e.id}><td><Link href={`/employees/${e.id}`}>{e.name}</Link></td><td>{e.department}</td><td>₹{e.salary.toLocaleString("en-IN")}</td></tr>)}
    </tbody></table></div>;
}

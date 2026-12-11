import type { Employee } from "../types";
interface Props { employees: Employee[]; onView: (e: Employee) => void; onEdit: (e: Employee) => void; onDelete: (e: Employee) => void; }
export default function EmployeeTable({ employees, onView, onEdit, onDelete }: Props) {
  if (!employees.length) return <p>No employees found.</p>;
  return <table><thead><tr><th>Name</th><th>Department</th><th>Salary</th><th>Actions</th></tr></thead><tbody>
    {employees.map((e) => <tr key={e.id}><td>{e.name}</td><td>{e.department}</td><td>₹{e.salary.toLocaleString("en-IN")}</td>
      <td><button onClick={() => onView(e)}>Details</button> <button className="alt" onClick={() => onEdit(e)}>Edit</button> <button className="danger" onClick={() => onDelete(e)}>Delete</button></td></tr>)}
  </tbody></table>;
}

import { notFound } from "next/navigation"; import Link from "next/link"; import { getEmployee } from "@/lib/api";
export default async function EmployeeDetail({ params }: { params: { id: string } }) {   // dynamic route
  const e = await getEmployee(params.id); if (!e) notFound();
  return <div><h1>{e.name}</h1><p>ID: {e.id}<br />Department: {e.department}<br />Salary: ₹{e.salary.toLocaleString("en-IN")}<br />Email: {e.email}</p><Link href="/employees">← Back</Link></div>;
}

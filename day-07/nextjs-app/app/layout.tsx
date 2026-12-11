import Link from "next/link";
export const metadata = { title: "Employee Dashboard" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body style={{ fontFamily: "system-ui", maxWidth: 900, margin: "auto", padding: 16 }}>
    <nav style={{ display: "flex", gap: 16, marginBottom: 16 }}><Link href="/employees">Employees</Link><Link href="/employees/create">Add employee</Link></nav>{children}</body></html>;
}

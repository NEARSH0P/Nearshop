import { exigirRol } from "@/lib/sesion";

export default async function AdminPage() {
  await exigirRol("admin");
  return <h1 className="text-2xl font-semibold">Dashboard Admin</h1>;
}
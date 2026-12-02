import { exigirRol } from "@/lib/sesion";

export default async function EmpresaPage() {
  await exigirRol("empresa");
  return <h1 className="text-2xl font-semibold">Dashboard Empresa</h1>;
}
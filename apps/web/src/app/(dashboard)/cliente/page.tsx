import { exigirRol } from "@/lib/sesion";

export default async function ClientePage() {
  await exigirRol("cliente");
  return <h1 className="text-2xl font-semibold">Dashboard Cliente</h1>;
}
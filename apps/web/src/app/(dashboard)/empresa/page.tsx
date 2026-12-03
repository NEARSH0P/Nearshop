
import type { Metadata } from "next";
import { exigirRol } from "@/lib/sesion";

export const metadata: Metadata = {
  title: "Panel de empresa",
  description:
    "Panel de empresa de Nearshop para gestionar la presencia del comercio en la plataforma.",
};

export default async function EmpresaPage() {
  await exigirRol("empresa");

  return <h1 className="text-2xl font-semibold">Dashboard Empresa</h1>;
}

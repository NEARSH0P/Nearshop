
import type { Metadata } from "next";
import { exigirRol } from "@/lib/sesion";

export const metadata: Metadata = {
  title: "Panel de administrador",
  description:
    "Panel de administración de Nearshop para gestionar y supervisar la plataforma.",
};

export default async function AdminPage() {
  await exigirRol("admin");

  return <h1 className="text-2xl font-semibold">Dashboard Admin</h1>;
}

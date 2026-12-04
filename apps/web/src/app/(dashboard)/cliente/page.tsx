
import type { Metadata } from "next";
import { exigirRol } from "@/lib/sesion";

export const metadata: Metadata = {
  title: "Panel de cliente",
  description:
    "Panel de cliente de Nearshop para descubrir comercios y productos cercanos.",
};

export default async function ClientePage() {
  await exigirRol("cliente");

  return <h1 className="text-2xl font-semibold">Dashboard Cliente</h1>;
}

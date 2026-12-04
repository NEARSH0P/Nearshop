
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { MenuEscritorio, MenuMovil } from "@/components/dashboard/MenuLateral";
import { cerrarSesion, obtenerUsuario } from "@/lib/sesion";
import Link from "next/link";
import { IconoTienda } from "@/components/icons";

export const metadata: Metadata = {
  title: {
    default: "Panel",
    template: "%s | Nearshop",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export const instant = false;

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const usuario = await obtenerUsuario();
  if (!usuario) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <header className="border-borde bg-superficie flex items-center justify-between gap-4 border-b px-4 py-3">
        <div className="flex items-center gap-3">
          <MenuMovil rol={usuario.rol} />
          <Link
            href={`/${usuario.rol}`}
            className="focus-visible:outline-primario flex items-center gap-2 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <IconoTienda className="text-primario size-6" />
            <span className="text-lg font-semibold">NearShop</span>
          </Link>
        </div>

        <div className="flex min-w-0 items-center gap-4">
          <div className="hidden min-w-0 flex-col text-right sm:flex">
            <span className="truncate text-sm font-semibold">{usuario.nombre}</span>
            <span className="text-texto-suave text-sm capitalize">{usuario.rol}</span>
          </div>
          <form action={cerrarSesion}>
            <button
              type="submit"
              className="border-borde hover:bg-superficie-alta focus-visible:outline-primario rounded-md border px-3 py-2 text-sm whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Cerrar sesión
            </button>
          </form>
        </div>
      </header>

      <div className="flex flex-1">
        <MenuEscritorio rol={usuario.rol} />
        <main className="min-w-0 flex-1 p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

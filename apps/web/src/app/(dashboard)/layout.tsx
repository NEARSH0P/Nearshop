import { ReactNode } from "react";
import { redirect } from "next/navigation";
import { cerrarSesion, obtenerUsuario } from "@/lib/sesion";

export const instant = false;

export default async function DashboardLayout({ children }: { children: ReactNode }) {
    const usuario = await obtenerUsuario();
    if (!usuario) {
        redirect('/login');
    }

    return (
        <div className="flex min-h-full flex-1 flex-col">
      <header className="border-borde bg-superficie flex items-center justify-between gap-4 border-b px-4 py-3">
        <span className="text-lg font-bold">Nearshop</span>

        <div className="flex items-center gap-4">
          <div className="flex flex-col text-right">
            <span className="text-sm font-semibold">{usuario.nombre}</span>
            <span className="text-texto-suave text-xs capitalize">{usuario.rol}</span>
          </div>
          <form action={cerrarSesion}>
            <button
              type="submit"
              className="border-borde hover:bg-superficie-alta rounded-md border px-3 py-2 text-sm"
            >
              Cerrar sesión
            </button>
          </form>
        </div>
      </header>

      <main className="flex-1 p-4 lg:p-8">{children}</main>
    </div>
    );
}